import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useSendCustomEmailMutation } from "../../../redux/features/APIEndpoints/retirementEmailApi/retirementEmailApi";
import { useRecaptchaToken } from "../../../hooks/useRecaptchaToken";
import { showApiErrorToast } from "../../../utils/showApiErrorToast";
import PageHead from "../../../site/PageHead";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "../../../site/config";

const EMPTY = { name: "", email: "", subject: "", message: "" };
type Field = keyof typeof EMPTY;

const FIELDS: { id: Field; label: string; type?: string; autoComplete?: string; error: string }[] = [
  { id: "name", label: "Your name", autoComplete: "name", error: "Enter your name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email", error: "Enter an email address, such as name@example.com" },
  { id: "subject", label: "Subject", error: "Enter a subject" },
  { id: "message", label: "Message", error: "Enter your message" },
];

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [showError, setShowError] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const getToken = useRecaptchaToken();
  const [sendCustomEmail] = useSendCustomEmailMutation(undefined);

  const wrong = (id: Field) =>
    id === "email" ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) : !form[id].trim();

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const firstWrong = FIELDS.find((f) => wrong(f.id));
    if (firstWrong) {
      setShowError(true);
      document.getElementById(firstWrong.id)?.focus();
      return;
    }
    setSending(true);
    try {
      const recaptchaToken = await getToken("df_contact_form");
      const emailBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <p><strong>Name:</strong> ${escapeHtml(form.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(form.email)}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${escapeHtml(form.message)}</p>
          <p style="font-size: 12px; color: #5b6b7a;">Sent via Dollarfar.com Contact Form • ${new Date().toLocaleString()}</p>
        </div>`;
      const res = await sendCustomEmail({
        emailBody,
        emailSubject: form.subject,
        contactForm: { ...form, platform: "Dollarfar" },
        recaptchaToken,
      });
      if (res?.error) {
        showApiErrorToast(res.error);
        return;
      }
      setSent(true);
      setForm(EMPTY);
      setShowError(false);
    } catch {
      toast.error(`Your message was not sent. Please try again, or email ${CONTACT_EMAIL}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHead title="Contact us">Ask about a tool, your results or a guided session.</PageHead>
      <section className="s-sec">
        <div className="s-wrap s-two">
          <div>
            {sent ? (
              <div className="s-panel" role="status">
                <h2 className="s-h2">Message sent</h2>
                <p>Thank you. We’ll reply to the email address you gave.</p>
                <button type="button" className="s-btn s-btn-line" onClick={() => setSent(false)}>Send another message</button>
              </div>
            ) : (
              <form className="s-form" onSubmit={submit} noValidate>
                <h2 className="s-h2">Send a message</h2>
                {FIELDS.map((f) => {
                  const bad = showError && wrong(f.id);
                  const props = {
                    id: f.id, name: f.id, value: form[f.id], onChange: change,
                    "aria-required": true, "aria-invalid": bad,
                    "aria-describedby": bad ? `${f.id}-error` : undefined,
                  };
                  return (
                    <div key={f.id}>
                      <label htmlFor={f.id}>{f.label}</label>
                      {f.id === "message"
                        ? <textarea {...props} />
                        : <input {...props} type={f.type ?? "text"} autoComplete={f.autoComplete} />}
                      {bad && <p className="s-error" id={`${f.id}-error`}>{f.error}</p>}
                    </div>
                  );
                })}
                <p className="s-note" style={{ marginTop: 0 }}>
                  All fields are required. We use these details only to answer
                  you. Please don’t include account numbers.{" "}
                  <Link className="s-link" to="/privacy-policy">Privacy policy</Link>
                </p>
                <div>
                  <button type="submit" className="s-btn s-btn-main" style={{ marginTop: 0 }} disabled={sending}>
                    {sending ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
          <div className="s-prose">
            <h2>Email</h2>
            <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <h2>Phone</h2>
            <p><a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a></p>
            <h2>Office</h2>
            <p>RetireHow Inc.<br />Toronto, Ontario, Canada</p>
          </div>
        </div>
      </section>
    </>
  );
}
