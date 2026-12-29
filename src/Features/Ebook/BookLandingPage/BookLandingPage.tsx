import { Link } from "react-router-dom";
import BookSlider from "./BookSlider";
import BookReviews from "./BookReviews";
import BookFAQ from "./BookFAQ";
import { EbookDownloadFormPopup } from "./EbookDownloadForm";
import BuyNowEbook from "../../../components/BuyNowEbook";
import PageHead from "../../../site/PageHead";
import cover from "../../../site/img/retire-how-book.webp";

const AMAZON = "https://www.amazon.com/dp/B0FB46844J";

export default function BookLandingPage() {
  return (
    <>
      <PageHead title="Retire How?">
        Rao Movva’s plain-English guide to retirement benefits in Canada and the
        United States.
      </PageHead>

      <section className="s-sec">
        <div className="s-wrap s-two s-two-mid">
          <img src={cover} width={420} height={347} alt="Cover of the book Retire How? by Rao Movva" />
          <div>
            <h2 className="s-h2">Get the book</h2>
            <p className="s-lead">
              The eBook is free for the first 1,000 readers. After that it costs
              US$9.99. A printed copy is sold on Amazon.
            </p>
            <div className="s-row" style={{ marginTop: "1.5rem" }}>
              <EbookDownloadFormPopup />
              <BuyNowEbook />
            </div>
            <p style={{ marginTop: "1rem" }}><a className="s-link" href={AMAZON}>Order a printed copy from Amazon</a></p>
          </div>
        </div>
      </section>

      <section className="s-sec s-sec-soft">
        <div className="s-wrap s-two">
          <div>
            <h2 className="s-h2">What you’ll learn</h2>
            <ul className="s-ticks">
              <li>How CPP, OAS and GIS compare with U.S. Social Security and SSI</li>
              <li>How retirement ages, taxes and benefit calculations differ</li>
              <li>What to consider when choosing when to claim</li>
              <li>What health care looks like for retirees in both countries</li>
              <li>Practical ways to make a fixed income go further</li>
            </ul>
          </div>
          <div>
            <h2 className="s-h2">Who it’s for</h2>
            <ul className="s-ticks">
              <li>Canadians getting close to retirement</li>
              <li>Americans planning around Social Security</li>
              <li>People who have lived or worked in both countries</li>
              <li>Professionals who want a clear handout for clients</li>
            </ul>
            <p style={{ marginTop: "1.5rem" }}><Link className="s-link" to="/about">About the author</Link></p>
          </div>
        </div>
      </section>

      <div className="s-wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "4rem", paddingBlock: "4rem" }}>
        <BookSlider />
        <BookFAQ />
        <BookReviews />
      </div>
    </>
  );
}
