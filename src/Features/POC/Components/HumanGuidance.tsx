import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { CardElement, Elements, useElements, useStripe } from "@stripe/react-stripe-js";
import { Check } from "lucide-react";
import dayjs from "dayjs";
import timezoneMap from "../../Tools/Pages/RetirementCalculator/timezone.json"; // IANA ↔ Windows mapping
import { baseUrl } from "../../../api/apiConstant";
import { useRecaptchaToken } from "../../../hooks/useRecaptchaToken";
import { useBookConsultationSessoinMutation } from "../../../redux/features/APIEndpoints/consultationSessionApi/consultationSessionApi";
import { useGetSingleConsultationSubscriptionQuery } from "../../../redux/features/APIEndpoints/consultationSubscriptionApi/consultationSubscription";
import { useGetScheduleConfigSlotsQuery } from "../../../redux/features/APIEndpoints/ScheduleConfigApi/ShceduleConfigApi";
import { countryOptions } from "../../../utils/countryOptions";
import { CONTACT_PHONE, CONTACT_PHONE_HREF, SESSION_PRICE } from "../../../site/config";

const STRIPE_LIVE_SECRET_KEY =
  "pk_live_51RplAhBYC7YMMAFC7uODsfkBdTVL0v5Qhq5EOZ0MryrKf9P74f2l2zXjTS9i6kQXMGpPFvGMJD4ttj20WMHZH9CX004Xd966hu";

const stripePromise = loadStripe(STRIPE_LIVE_SECRET_KEY).catch(() => null);

type Contact = { name: string; email: string; phone: string; country: string; region: string };
type Slot = { utc: string; available: boolean; providerTime: string };
type Step = "time" | "details" | "pay" | "done";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEPS: [Step, string][] = [["time", "Choose a time"], ["details", "Your details"], ["pay", "Pay"], ["done", "Booked"]];
const ZONES = timezoneMap.filter((z, i, all) => all.findIndex((o) => o.tz_windows === z.tz_windows) === i);

const guessZone = () => {
  const mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
  // The list has one city per zone. For any other city, use one with the same clock in winter and summer.
  const year = new Date().getFullYear();
  const clock = (zone: string) => [0, 6].map((m) => new Date(Date.UTC(year, m, 15, 12)).toLocaleString("en-CA", { timeZone: zone })).join();
  const same = (zone: string) => { try { return clock(zone) === clock(mine); } catch { return false; } };
  return (timezoneMap.find((z) => z.tz_iana === mine) ?? timezoneMap.find((z) => same(z.tz_iana)) ?? timezoneMap[0]).tz_iana;
};

/** The server answers with JSON; show its message and never the raw text. */
const messageFrom = (text: string) => {
  try {
    return JSON.parse(text)?.message as string | undefined;
  } catch {
    return undefined;
  }
};

function PayForm({ contact, onPaid }: { contact: Contact; onPaid: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const getToken = useRecaptchaToken();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // An ad blocker or a poor connection can stop the card form from loading.
  useEffect(() => {
    void stripePromise.then((s) => { if (!s) setError(`The card form couldn’t load. Check your connection or ad blocker and refresh, or call ${CONTACT_PHONE}.`); });
  }, []);

  const pay = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const card = elements?.getElement(CardElement);
    if (!stripe || !card) {
      setError("The payment form is still loading. Please try again in a moment.");
      return;
    }
    setBusy(true);
    try {
      const recaptchaToken = await getToken("df_paid_subscription");
      const res = await fetch(`${baseUrl}/consultation-subscription/payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contact, platform: "Dollarfar", recaptchaToken }),
      });
      if (!res.ok) throw new Error(messageFrom(await res.text()) || "We couldn’t start the payment. You have not been charged.");
      const clientSecret = (await res.json())?.data?.clientSecret;
      if (!clientSecret) throw new Error("We couldn’t start the payment. You have not been charged.");
      const result = await stripe.confirmCardPayment(clientSecret, { payment_method: { card } });
      if (result.error) throw new Error(result.error.message || "The payment did not go through.");
      if (result.paymentIntent?.status !== "succeeded") throw new Error("The payment is not complete yet. Please try again.");
      onPaid();
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "The payment did not go through.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={pay}>
      <p className="b-label">Card details</p>
      <div className="b-card">
        <CardElement options={{ hidePostalCode: true, disableLink: true, style: { base: { fontSize: "18px", color: "#12304a", "::placeholder": { color: "#5b6b7a" } } } }} />
      </div>
      {error && <p className="s-error" role="alert">{error}</p>}
      <button type="submit" className="s-btn s-btn-main b-wide" disabled={busy || !stripe}>{busy ? "Paying…" : `Pay ${SESSION_PRICE}`}</button>
      <p className="b-note">Stripe handles the payment. We never see your card number.</p>
    </form>
  );
}

function Input({ id, label, error, ...rest }: { id: keyof Contact; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} aria-required="true" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...rest} />
      {error && <p id={`${id}-error`} className="s-error">{error}</p>}
    </div>
  );
}

/** Time, details, payment, confirmation. Someone who has already paid skips the payment. */
export default function HumanGuidance(): JSX.Element {
  const [step, setStep] = useState<Step>("time");
  const [zone, setZone] = useState(guessZone);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [contact, setContact] = useState<Contact>({ name: "", email: "", phone: "", country: "Canada", region: "" });
  const [errors, setErrors] = useState<Partial<Contact>>({});
  const [checkEmail, setCheckEmail] = useState("");
  const [paid, setPaid] = useState(false);
  const [slow, setSlow] = useState(false);
  const [problem, setProblem] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const booking = useRef(false);

  const { data: subscription, isFetching: checking, refetch } = useGetSingleConsultationSubscriptionQuery(checkEmail, { skip: !checkEmail, refetchOnMountOrArgChange: true });
  const active = subscription?.data?.status === "active" ? subscription.data : null;
  const left = active ? active.sessionsPurchased - (active.sessionsUsed || 0) : 0;

  const { data: slotData, isFetching: loadingSlots, isError: slotError } = useGetScheduleConfigSlotsQuery(date, { skip: !date, refetchOnMountOrArgChange: true });
  const slots: Slot[] = slotData?.data ?? [];
  const [book] = useBookConsultationSessoinMutation();

  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => dayjs().add(i, "day")), []);
  const zoneName = ZONES.find((z) => z.tz_iana === zone)?.tz_windows ?? timezoneMap.find((z) => z.tz_iana === zone)?.tz_windows ?? zone;
  const timeOf = (utc: string) => new Date(utc).toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: zone });
  const dayOf = (utc: string) => new Date(utc).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", timeZone: zone });

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  const confirm = async () => {
    if (booking.current || !active || !slot) return;
    booking.current = true;
    setProblem("");
    const res = await book({
      subscription: active._id,
      contact,
      slot,
      userTZ: zoneName,
      userTZ_IANA: zone,
      platform: "Dollarfar",
    });
    booking.current = false;
    if ("error" in res && res.error) {
      const detail = (res.error as { data?: { message?: string } }).data?.message;
      setProblem(`We couldn’t book that time${detail ? ` (${detail})` : ""}. Your payment is safe. Please choose another time.`);
      setSlot("");
      go("time");
      return;
    }
    setPaid(false);
    void refetch();
    go("done");
  };

  // After paying, wait for the server to record it, then book the chosen time.
  useEffect(() => {
    if (!paid || active) return;
    const poll = setInterval(() => void refetch(), 3000);
    const late = setTimeout(() => setSlow(true), 45000);
    return () => { clearInterval(poll); clearTimeout(late); };
  }, [paid, active, refetch]);

  useEffect(() => {
    if (!paid || !active || step !== "pay") return;
    if (slot) void confirm();
    else go("time");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paid, active, step]);

  const saveDetails = (e: FormEvent) => {
    e.preventDefault();
    const clean = Object.fromEntries(Object.entries(contact).map(([k, v]) => [k, v.trim()])) as Contact;
    const wrong: Partial<Contact> = {};
    if (clean.name.length < 2) wrong.name = "Enter your name";
    if (!EMAIL.test(clean.email)) wrong.email = "Enter a full email address";
    if (!clean.phone) wrong.phone = "Enter a phone number";
    if (!clean.country) wrong.country = "Choose a country";
    if (!clean.region) wrong.region = "Enter your province or state";
    setErrors(wrong);
    const first = Object.keys(wrong)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setContact(clean);
    setCheckEmail(clean.email);
    go("pay");
  };

  const set = (key: keyof Contact) => (e: { target: { value: string } }) => setContact({ ...contact, [key]: e.target.value });
  const now = STEPS.findIndex(([s]) => s === step);

  const summary: ReactNode = (
    <dl className="b-sum">
      <div><dt>Your time</dt><dd>{slot ? <>{dayOf(slot)}<br />{timeOf(slot)}, {zoneName}</> : "You’ll choose it after paying"}</dd></div>
      <div><dt>With</dt><dd>Rao Movva, online, 30 minutes</dd></div>
      {!active && <div><dt>Total</dt><dd><strong>{SESSION_PRICE}</strong> for this session and a second one</dd></div>}
    </dl>
  );

  return (
    <div className="b-book">
      <ol className="b-steps">
        {STEPS.map(([s, name], i) => (
          <li key={s} className={i < now || step === "done" ? "is-done" : i === now ? "is-now" : undefined} aria-current={i === now ? "step" : undefined}>
            <b>{i < now || step === "done" ? <Check size={18} aria-hidden="true" /> : i + 1}</b> {name}
          </li>
        ))}
      </ol>

      {step === "time" && (
        <div className="b-in">
          <h3 ref={heading} tabIndex={-1}>{active ? "Choose your next time" : "When would you like to meet Rao?"}</h3>
          {problem && <p className="s-error" role="alert">{problem}</p>}
          {active && !problem && <p>You’ve paid. {left} of {active.sessionsPurchased} sessions left to book.</p>}
          <label htmlFor="timezone">Show times in</label>
          <select id="timezone" value={zone} onChange={(e) => setZone(e.target.value)}>
            {!ZONES.some((z) => z.tz_iana === zone) && <option value={zone}>{zoneName}</option>}
            {ZONES.map((z) => <option key={z.tz_iana} value={z.tz_iana}>{z.tz_windows}</option>)}
          </select>
          <p className="b-label" id="day-label">Day</p>
          <div className="b-days" role="group" aria-labelledby="day-label">
            {days.map((d) => {
              const value = d.format("YYYY-MM-DD");
              return (
                <button key={value} type="button" aria-pressed={date === value} aria-label={d.format("dddd D MMMM")} onClick={() => { setDate(value); setSlot(""); }}>
                  <small>{d.format("ddd")}</small><strong>{d.format("D")}</strong><small>{d.format("MMM")}</small>
                </button>
              );
            })}
          </div>
          <label htmlFor="later-date" className="b-later">Or pick a later day</label>
          <input id="later-date" type="date" min={dayjs().format("YYYY-MM-DD")} value={date} onChange={(e) => { setDate(e.target.value); setSlot(""); }} />
          <div aria-live="polite">
            {date && (
              <>
                <p className="b-label">Open times</p>
                {loadingSlots ? <p>Looking for open times…</p>
                  : slotError ? <p>We can’t load the times right now. Please try again, or call <a className="s-link" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>.</p>
                  : slots.some((s) => s.available) ? (
                    <div className="b-slots">
                      {slots.map((s) => (
                        <button key={s.utc} type="button" disabled={!s.available} aria-pressed={slot === s.utc} onClick={() => setSlot(s.utc)}>
                          {timeOf(s.utc)}{!s.available && <small>Taken</small>}
                        </button>
                      ))}
                    </div>
                  ) : <p>No open times on this day. Please try another.</p>}
              </>
            )}
          </div>
          <button type="button" className="s-btn s-btn-main b-wide" disabled={!slot} onClick={() => (active ? go("pay") : go("details"))}>
            {slot ? `Continue with ${timeOf(slot)}` : "Choose a day and time"}
          </button>
          {!active && <button type="button" className="s-link b-skip" onClick={() => { setSlot(""); go("details"); }}>I’ll choose a time after paying</button>}
        </div>
      )}

      {step === "details" && (
        <form className="b-in" onSubmit={saveDetails} noValidate>
          <h3 ref={heading} tabIndex={-1}>Who is the meeting for?</h3>
          <p>Already paid for sessions? Use the same email address and you won’t be asked to pay again.</p>
          <div className="b-fields">
            <Input id="name" label="Name" autoComplete="name" maxLength={80} value={contact.name} onChange={set("name")} error={errors.name} />
            <Input id="email" label="Email" type="email" autoComplete="email" value={contact.email} onChange={set("email")} error={errors.email} />
            <Input id="phone" label="Phone" type="tel" autoComplete="tel" value={contact.phone} onChange={set("phone")} error={errors.phone} />
            <div>
              <label htmlFor="country">Country</label>
              <select id="country" autoComplete="country-name" value={contact.country} onChange={set("country")}>
                {countryOptions.map((c) => <option key={c.value} value={c.label}>{c.label}</option>)}
              </select>
            </div>
            <Input id="region" label="Province or state" autoComplete="address-level1" maxLength={60} value={contact.region} onChange={set("region")} error={errors.region} />
          </div>
          <div className="b-row">
            <button type="button" className="s-btn s-btn-line" onClick={() => go("time")}>Back</button>
            <button type="submit" className="s-btn s-btn-main">Continue</button>
          </div>
        </form>
      )}

      {step === "pay" && (
        <div className="b-in">
          <h3 ref={heading} tabIndex={-1}>{active ? "Confirm your meeting" : paid ? "Payment received" : "Check and pay"}</h3>
          {summary}
          {checking && !paid && !active ? <p role="status">Checking your email address…</p>
            : active ? (
              slot
                ? <button type="button" className="s-btn s-btn-main b-wide" onClick={() => void confirm()}>Confirm, nothing to pay</button>
                : <button type="button" className="s-btn s-btn-main b-wide" onClick={() => go("time")}>You’ve already paid. Choose a time</button>
            ) : paid ? (
              <p role="status">{slow
                ? <>Your payment went through, but our system is taking longer than usual to record it. Please don’t pay again. Call <a className="s-link" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a> and we’ll book your time.</>
                : "Booking your time. Please keep this page open."}</p>
            ) : (
              <>
                <Elements stripe={stripePromise}><PayForm contact={contact} onPaid={() => setPaid(true)} /></Elements>
                <p className="b-note">Please read the <Link className="s-link" to="/refund-policy">refund policy</Link> before you pay.</p>
              </>
            )}
          {!paid && <button type="button" className="s-link b-skip" onClick={() => go("details")}>Change my details</button>}
        </div>
      )}

      {step === "done" && (
        <div className="b-in">
          <h3 ref={heading} tabIndex={-1}>You’re booked with Rao</h3>
          {summary}
          <p>Our team will contact you at {contact.email} about joining the meeting.</p>
          <p className="b-label">Have these ready</p>
          <ul className="s-ticks">
            <li>Your DollarFar results, if you have any</li>
            <li>A rough idea of your savings, pensions and monthly spending</li>
            <li>The one question you most want answered</li>
          </ul>
          {left > 0 && <button type="button" className="s-btn s-btn-line b-wide" onClick={() => { setSlot(""); setDate(""); setProblem(""); go("time"); }}>Book my second session now</button>}
        </div>
      )}
    </div>
  );
}
