import { Link } from "react-router-dom";
import PageHead from "../site/PageHead";

export default function PageNotFound() {
  return (
    <>
      <PageHead title="We can’t find that page">It may have moved, or the address may have a typing mistake.</PageHead>
      <section className="s-sec">
        <div className="s-wrap s-row">
          <Link className="s-btn s-btn-main" to="/">Go to the home page</Link>
          <Link className="s-btn s-btn-line" to="/tools">See the free tools</Link>
        </div>
      </section>
    </>
  );
}
