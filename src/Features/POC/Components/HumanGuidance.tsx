import { useGetSingleConsultationSubscriptionQuery } from "../../../redux/features/APIEndpoints/consultationSubscriptionApi/consultationSubscription";
import { useGetScheduleConfigSlotsQuery } from "../../../redux/features/APIEndpoints/ScheduleConfigApi/ShceduleConfigApi";
import { useBookConsultationSessoinMutation } from "../../../redux/features/APIEndpoints/consultationSessionApi/consultationSessionApi";
import { Tooltip } from "antd";
import { Clock } from "lucide-react";
import RedStar from "../../../components/UI/RedStar";
import { FormEvent, useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import timezoneMap from "../../Tools/Pages/RetirementCalculator/timezone.json"; // IANA ↔ Windows mapping
import swal from "sweetalert";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { baseUrl } from "../../../api/apiConstant";
import { toast } from "react-toastify";
import { Icon } from "@iconify/react/dist/iconify.js";
import moment from "moment";
import { showApiErrorToast } from "../../../utils/showApiErrorToast";
import { countryOptions } from "../../../utils/countryOptions";
import Select, { SingleValue } from "react-select";
import { reactSelectCustomStyles } from "../../../shared/customStyles";
import { useRecaptchaToken } from "../../../hooks/useRecaptchaToken";

const standardTimezoneMap = timezoneMap.map((tz) => ({
  label: tz.tz_windows,
  value: tz.tz_iana,
}));

export interface CountrySelect {
  label: string;
  value: string;
}

const STRIPE_LIVE_SECRET_KEY =
  "pk_live_51RplAhBYC7YMMAFC7uODsfkBdTVL0v5Qhq5EOZ0MryrKf9P74f2l2zXjTS9i6kQXMGpPFvGMJD4ttj20WMHZH9CX004Xd966hu";

// const STRIPE_TEST_SECRET_KEY =
//   "pk_test_51ToIKWPgVHySOnGtepwPANFClz8Zx8910hUXqwozhPoyKNEmibA8Xy54cniQNo8daTmUVaYKyKgCmBQY65tkJoTP007lpJUxkQ"

const stripePromise = loadStripe(STRIPE_LIVE_SECRET_KEY);

type ContactInfo = {
  name: string;
  phone: string;
  email: string;
  region: string;
  country: string;
};

/**
 * PaymentModal uses Stripe hooks - must be wrapped in Elements
 */
function PaymentModalComponent({
  open,
  onClose,
  onPaid,
  contactInfo,
}: {
  open: boolean;
  onClose: () => void;
  onPaid: (paymentIntentId: string) => void;
  contactInfo: ContactInfo;
}) {
  const stripe = useStripe();

  const getGooglRecaptchaToken = useRecaptchaToken();

  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError("Payment system is not ready. Please try again in a moment.");
      return;
    }

    setLoading(true);
    try {
      const recaptchaToken = await getGooglRecaptchaToken("df_paid_subscription");
      const res = await fetch(
        `${baseUrl}/consultation-subscription/payment-intent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...contactInfo, platform: "Dollarfar", recaptchaToken }),
        },
      );

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(
          errorText || `Payment failed with status: ${res.status}`,
        );
      }

      const data = await res.json();

      const clientSecret = data?.data?.clientSecret;

      if (!clientSecret) throw new Error("Missing client secret from server");

      const card = elements.getElement(CardElement);

      if (!card) throw new Error("Card element not available");

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });
      
      if (result.error) {
        setError(result.error.message || "Payment failed");
        setLoading(false);
        return;
      }

      if (result.paymentIntent?.status === "succeeded") {
        onPaid(result.paymentIntent.id); // call immediately
        setLoading(false);
      } else {
        setError("Payment not completed. Please try again.");
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Payment failed");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div role="dialog" aria-modal="true" aria-label="Pay for your two sessions" className="w-full max-w-lg rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl border border-gray-300 dark:border-gray-600">
        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
          Pay for your two sessions
        </h3>
        <p className="mb-4 text-md text-gray-700 dark:text-gray-300">
          C$199 in total for two 30-minute sessions, to use within 12 months. It does not renew.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 rounded-lg border border-gray-400 dark:border-gray-500 p-3 hover:border-gray-600 dark:hover:border-gray-400 transition-colors bg-white dark:bg-gray-700">
            <CardElement
              options={{
                hidePostalCode: true,
                disableLink: true,
                style: {
                  base: {
                    fontSize: "16px",
                    color: "#1a202c",
                    "::placeholder": {
                      color: "#718096",
                    },
                  },
                },
              }}
            />
          </div>

          {error && (
            <div role="alert" className="mb-3 text-center text-md text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 py-2 px-3 rounded-lg border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              className={`rounded-xl px-4 py-3 text-white font-semibold disabled:opacity-60 transition-colors shadow-md ${loading ? "cursor-not-allowed bg-gray-400" : "bg-brand-navy dark:bg-gray-700 hover:bg-brand-navyHover dark:hover:bg-gray-600"}`}
              type="submit"
              disabled={loading || !stripe}
            >
              {loading ? "Processing..." : "Pay C$199"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-gray-400 dark:border-gray-500 hover:border-gray-600 dark:hover:border-gray-400 px-4 py-3 font-semibold text-gray-800 dark:text-gray-200 disabled:opacity-60 transition-colors bg-white dark:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Wrap PaymentModal with Elements for Stripe hooks to work
const PaymentModal = (props: {
  open: boolean;
  onClose: () => void;
  onPaid: (paymentIntentId: string) => void;
  contactInfo: ContactInfo;
}) => (
  <Elements stripe={stripePromise}>
    <PaymentModalComponent {...props} />
  </Elements>
);

// Accepts addresses such as name+note@example.info, which the old rule refused.
const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function HumanGuidance(): JSX.Element {
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [showError, setShowError] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTZ, setSelectedTZ] = useState<{
    label: string;
    value: string;
  } | null>(null);

  // Contact Info
  const [emailInput, setEmailInput] = useState<string>(""); // for debouncing email input
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [country, setCountry] = useState<CountrySelect>({ label: "", value: "" });

  // Debounce email input
  useEffect(() => {
    const timer = setTimeout(() => {
      setEmail(emailInput.trim());
    }, 1000); // wait 1000ms/1 second after typing stops
    return () => clearTimeout(timer);
  }, [emailInput])

  const {
    data,
    refetch,
    isLoading: isLoadingSubscription,
  } = useGetSingleConsultationSubscriptionQuery(email, {
    skip: !email,
  });

  useEffect(() => {
    if (!email) return;
    const interval = setInterval(async () => {
      if (data?.data?.status === "active") {
        clearInterval(interval); // stop polling if subscription active
        return;
      }

      try {
        const result = await refetch(); // manual polling
        if (result.data?.data?.status === "active") {
          clearInterval(interval); // stop immediately if subscription becomes active
        }
      } catch (err) {
        console.error("Polling failed:", err);
      }
    }, 3000); // polling every 3 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, [email, data?.data?.status, refetch]);

  const { data: slotsData, isLoading: slotLoading } =
    useGetScheduleConfigSlotsQuery(selectedDate, {
      refetchOnMountOrArgChange: true,
    });

  const availableSlots = slotsData?.data;

  const [
    bookConsultationSession,
    {
      isLoading: isBookingSession,
      isError: isBookingError,
      error: bookingError,
    },
  ] = useBookConsultationSessoinMutation();

  useEffect(() => {
    if (!isBookingSession && isBookingError && bookingError) {
      showApiErrorToast(bookingError);
    }
  }, [isBookingSession, isBookingError, bookingError]);

  // When user clicks 'Start subscription' -> open payment modal
  const onStartSubscription = () => {
    const typedEmail = emailInput.trim();
    if (!name.trim() || !phone.trim() || !region.trim() || !country.value || !emailReg.test(typedEmail)) {
      setShowError(true);
      toast.error("Please complete the highlighted fields before paying.");
      return;
    }
    setEmail(typedEmail);
    setPaymentOpen(true);
  };

  // Called by PaymentModal when payment success
  const onPaymentSuccess = async () => {
    try {
      setPaymentOpen(false);
      swal({
        title: "Payment successful!",
        text: "You can now choose your session time on this page.",
        icon: "success",
      });
      // Clear form fields data
      // setName("");
      // setPhone("");
      // setCountry("");
      // setRegion("");
      // setEmail("");
      // setEmailInput("");
      setShowError(false);
    } catch (error) {
      console.error("❌ Failed to verify payment storage:", error);
      toast.error(
        "Payment processed but verification failed. Please contact support.",
      );
    }
  };


  const handleBookGuidance = async () => {
    if (
      !name ||
      !email ||
      !phone ||
      !country.value ||
      !region ||
      !selectedDate ||
      !selectedTZ ||
      !selectedSlot
    ) {
      toast.error(
        "Please complete the highlighted fields before booking.",
        { autoClose: 15000 },
      );
      return setShowError(true);
    }
    const subscription = data?.data?._id;
    const newSessionData = {
      subscription,
      contact: { name, email, phone, country: country.label, region },
      slot: selectedSlot,
      userTZ: selectedTZ?.label,
      userTZ_IANA: selectedTZ?.value,
      platform: "Dollarfar",
    };

    const res = await bookConsultationSession(newSessionData);
    if (res?.error) return;
    toast.success(
      "Your session is booked. The RetireHow team will contact you.",
      { autoClose: 15000 },
    );
  };

  const handleCountryChange = (option: SingleValue<CountrySelect>) => {
    setCountry(option ?? { label: "", value: "" });
  };

  return (
    <div className="s-panel">
      <Elements stripe={stripePromise}>
        {paymentOpen && (
          <PaymentModal
            open={paymentOpen}
            onClose={() => setPaymentOpen(false)}
            onPaid={onPaymentSuccess}
            contactInfo={{ name, phone, email, region, country: country.label }}
          />
        )}
        <section className="space-y-5">
          {/* SECTION : Contact Information */}
          <div className="">
            <p className="mb-4 text-xl font-semibold text-text-primary">
              Your details
            </p>

            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block font-semibold mb-1 text-gray-800 dark:text-gray-200"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-base">
                      Name
                      <RedStar />
                    </p>
                    {showError && !name && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                  </div>
                </label>
                <input
                  id="name"
                  aria-required="true"
                  aria-invalid={showError && !name}
                  name="name"
                  type="text"
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border px-4 py-2 focus:border-gray-700 dark:focus:border-gray-300 focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600 transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 text-lg dark:placeholder-gray-400 outline-none placeholder:text-base`}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block font-semibold mb-1 text-gray-800 dark:text-gray-200"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-base">
                      Phone
                      <RedStar />
                    </p>
                    {showError && !phone && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                  </div>
                </label>
                <input
                  id="phone"
                  aria-required="true"
                  aria-invalid={showError && !phone}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  placeholder="e.g., +15551234567"
                  className={`w-full rounded-xl border px-4 py-2 focus:border-gray-700 dark:focus:border-gray-300 focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600 transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 text-lg dark:placeholder-gray-400 placeholder:text-base outline-none`}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-semibold mb-1 text-gray-800 dark:text-gray-200"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-base">
                      Email
                      <RedStar />
                    </p>
                    {showError && !email && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                    {showError && email && !emailReg.test(email) && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required a valid email!
                      </p>
                    )}
                  </div>
                </label>
                <input
                  id="email"
                  aria-required="true"
                  aria-invalid={showError && !emailReg.test(emailInput.trim())}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  className={`w-full rounded-xl border px-4 py-2 placeholder:text-base outline-none focus:border-gray-700 dark:focus:border-gray-300 focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600 transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg placeholder-gray-500 dark:placeholder-gray-400`}
                />
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="block font-semibold mb-1 text-gray-800 dark:text-gray-200"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-base">
                      Country <RedStar />
                    </p>
                    {showError && !country.value && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                  </div>
                </label>
                <Select
                  inputId="country"
                  isClearable
                  options={countryOptions}
                  value={country.value ? country : null}
                  onChange={handleCountryChange}
                  className="w-full text-lg placeholder:text-lg py-1 placeholder-gray-500"
                  placeholder="Select Country"
                  styles={reactSelectCustomStyles}
                />
              </div>

              <div>
                <label
                  htmlFor="region"
                  className="block font-semibold mb-1 text-gray-800 dark:text-gray-200"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-base">
                      Province/State <RedStar />
                    </p>
                    {showError && !region && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                  </div>
                </label>
                <input
                  id="region"
                  aria-required="true"
                  aria-invalid={showError && !region}
                  name="region"
                  type="text"
                  autoComplete="address-level1"
                  minLength={2}
                  maxLength={60}
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="Enter state/province"
                  className={`w-full rounded-xl border px-4 py-2 placeholder:text-base outline-none focus:border-gray-700 dark:focus:border-gray-300 focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-600 transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg placeholder-gray-500 dark:placeholder-gray-400`}
                />
              </div>

            </div>
          </div>

          {/* Subscription Start Button  */}
          <div>
            {isLoadingSubscription ? (
              <div className="rounded-3xl border px-3 py-6 font-semibold transition-colors h-12 w-full flex justify-center items-center bg-gray-300 dark:bg-gray-700 animate-pulse">
                <Icon
                  className="text-gray-900 dark:text-gray-300"
                  icon="line-md:loading-loop"
                  width="30"
                  height="30"
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={onStartSubscription}
                disabled={data?.data?.status === "active"}
                className={` text-text-white rounded-button px-6 py-3 transition font-bold ${data?.data?.status === "active" ? "cursor-not-allowed bg-green-800" : "hover:bg-brand-navyHover bg-brand-navy active:scale-95"}`}
              >
                {data?.data?.status === "active"
                  ? "Paid. Choose your time below"
                  : "Continue to payment, C$199"}
              </button>
            )}
          </div>

          {data?.data?.status === "active" && (
            <div>
              {/* 2. BOOKING INSTRUCTIONS */}
              <div className="bg-teal-50 dark:bg-blue-900/20 border border-teal-200 dark:border-blue-800 rounded-xl p-4">
                <h5 className="font-semibold dark:text-gray-300 mb-2">
                  Choose your session time
                </h5>
                <ol className="list-decimal pl-5 space-y-2 dark:text-gray-400">
                  <li>Select your timezone below</li>
                  <li>Choose your preferred consultation date</li>
                  <li>Pick an available time slot</li>
                  <li>Click "Book Now" to confirm your session</li>
                </ol>
              </div>
              {/* Time Zone Field  */}
              <div className="my-4">
                <div className="font-semibold mb-1 flex justify-between items-center dark:text-gray-200">
                  <p>
                    Your Timezone <RedStar />
                  </p>
                  {showError && !selectedTZ && (
                    <p className="text-red-700 dark:text-red-400">Required*</p>
                  )}
                </div>
                <Select
                  inputId="timezone"
                  aria-label="Your time zone"
                  isClearable
                  className="w-full text-sm placeholder:text-sm"
                  styles={reactSelectCustomStyles}
                  value={selectedTZ}
                  onChange={(option) => setSelectedTZ(option)}
                  options={standardTimezoneMap}
                  placeholder="Type City & select timezone. e.g., Toronto"
                />
              </div>
              {/* Consultion Preference Date Input Field  */}
              <div>
                <label className="block font-semibold text-gray-800 dark:text-gray-200 mb-1">
                  <div className="flex items-center justify-between">
                    <p>
                      Preferred Consultation Date
                      <RedStar />
                    </p>
                    {showError && !selectedDate && (
                      <p className="text-red-700 dark:text-red-400 font-bold md:text-[1rem] text-md">
                        Required*
                      </p>
                    )}
                  </div>
                </label>

                <div>
                  <DatePicker
                    className="w-full py-3 px-4 rounded-xl border-gray-400 hover:border-gray-500 dark:border-gray-600 dark:hover:border-gray-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Select Consultation Date"
                    status={showError && !selectedDate ? "error" : ""}
                    onChange={(__, dateString) => {
                      setSelectedDate(dateString as string);
                    }}
                    disabledDate={(current: Dayjs | null) => {
                      if (!current) return false;
                      // Use dayjs directly - it has the same API as moment
                      return current
                        .startOf("day")
                        .isBefore(dayjs().startOf("day"));
                    }}
                  />

                  {/* Show available slots if date is selected  */}
                  {selectedDate && (
                    <div>
                      <h3
                        className="font-bold mb-2 dark:text-gray-300"
                        style={{ marginTop: 20 }}
                      >
                        Available Slots
                      </h3>
                      <div className="flex items-center flex-wrap gap-3">
                        {slotLoading ? (
                          <p className="font-bold text-lg dark:text-gray-300">
                            Loading...
                          </p>
                        ) : (
                          availableSlots?.map(
                            (
                              slot: {
                                utc: string;
                                available: boolean;
                                providerTime: string;
                              },
                              index: number,
                            ) => (
                              <Tooltip
                                title={
                                  !slot.available
                                    ? "This is already booked!"
                                    : ""
                                }
                                key={index}
                              >
                                <button
                                  type="button"
                                  className={`border-[1px] border-orange-300 dark:border-orange-500 rounded-md px-2 py-1 ${selectedSlot === slot.utc
                                    ? "bg-brand-navy text-white"
                                    : !slot.available
                                      ? "bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                                      : "hover:border-orange-600 dark:hover:border-orange-400"
                                    }`}
                                  onClick={() => setSelectedSlot(slot.utc)}
                                  disabled={!slot.available}
                                >
                                  <div className="flex items-center gap-2">
                                    <Clock
                                      className={`${selectedSlot === slot.utc
                                        ? "text-white"
                                        : "text-gray-600 dark:text-gray-400"
                                        }`}
                                      size={18}
                                    />
                                    <p className="dark:text-gray-300">
                                      {new Date(slot.utc).toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: selectedTZ?.value })}
                                    </p>
                                  </div>
                                </button>
                              </Tooltip>
                            ),
                          )
                        )}
                      </div>
                      {showError && !slotLoading && !selectedSlot && (
                        <p className="text-red-700 dark:text-red-400 font-semibold mt-1">
                          Time slot is required*
                        </p>
                      )}

                      {availableSlots?.length == 0 && (
                        <p className="text-red-700 dark:text-red-400 font-semibold mt-1">
                          No slot is available for this date! Please select
                          another date.
                        </p>
                      )}
                      <p className="block text-gray-600 dark:text-gray-400 mt-2">
                        Choose an available time slot for your consultation.
                        Grey times are already booked. {selectedTZ
                          ? `Times are shown in ${selectedTZ.label}.`
                          : "Times are shown in your device’s time zone until you choose one above."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleBookGuidance}
                  type="button"
                  className={`duration-300 text-white px-6 py-3 rounded-lg mt-5 ${isBookingSession
                    ? "bg-gray-300 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-600"
                    : "bg-brand-navy dark:bg-teal-600 hover:bg-brand-navyHover dark:hover:bg-teal-500"
                    }`}
                  disabled={isBookingSession}
                >
                  {isBookingSession ? "Booking..." : "Book Now"}
                </button>
              </div>
            </div>
          )}

          {/* Subscribed Warning Box */}
          {data?.data?.status === "active" && (
            <div className="w-full">
              <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                <div className="">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-300 mb-2">
                      Your sessions
                    </h4>

                    {/* Essential Subscription Info */}
                    <div className="flex flex-wrap items-center gap-4 text-lg text-amber-800 dark:text-amber-400 mb-3">
                      <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-800/40 px-3 py-1 rounded-lg">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        <span>
                          <strong>
                            {data?.data?.sessionsPurchased -
                              (data?.data?.sessionsUsed || 0)}{" "}
                            session
                            {data?.data?.sessionsUsed === 0 ? "s" : ""}{" "}
                            available
                          </strong>
                          <span className="text-md ml-1 dark:text-amber-300">
                            ({data?.data?.sessionsUsed || 0}/
                            {data?.data?.sessionsPurchased} used)
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2 bg-amber-100 dark:bg-amber-800/40 px-3 py-1 rounded-lg">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>
                          <strong>Expires:</strong>{" "}
                          {moment(data?.data?.expiryDate).format("LLLL")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Subscription Instructions  */}
          <div>
            <ul className="ml-4 list-disc text-md text-gray-600 dark:text-gray-400 space-y-2">
              
              <li>Use both sessions within 12 months of paying.</li>
              <li>Sessions not used in that time expire.</li>
            </ul>
          </div>
        </section>
      </Elements>
    </div>
  );
}
