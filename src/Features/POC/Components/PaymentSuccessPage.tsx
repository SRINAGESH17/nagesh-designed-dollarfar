import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { baseUrl } from "../../../api/apiConstant";
import PageHead from "../../../site/PageHead";

export default function PaymentSuccessPage() {
  const [params] = useSearchParams();
  const email = params.get("email");

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const res = await fetch(
          `${baseUrl}/consultation-subscription/user/${email}`,
        );

        if (!res.ok) throw new Error();

        const data = await res.json();

        if (data?.data) {
          setStatus("success");
        } else {
          throw new Error();
        }
      } catch {
        setStatus("error");
      }
    };

    verifyPayment();
  }, [email]);

  if (status === "loading") {
    return <p className="s-loading" role="status">Checking your payment…</p>;
  }
  return status === "success" ? (
    <>
      <PageHead title="Payment received">You can now choose your session time.</PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <p>Enter the same email address on the booking page and your calendar will open.</p>
          <Link className="s-btn s-btn-main" to="/human-guidance">Choose my time</Link>
        </div>
      </section>
    </>
  ) : (
    <>
      <PageHead title="We couldn’t confirm your payment">
        Please don’t pay again yet. Contact us and we’ll check it for you.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <Link className="s-btn s-btn-main" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  );
}
