import { Link } from "react-router-dom";
import book from "./img/retire-how-book.webp";
import PageHead from "./PageHead";
import VideoTheatre from "./VideoTheatre";
import { SONG, VIDEOS } from "./config";

/** Everything to watch and read, in one place. */
export default function ResourcesPage() {
  return (
    <>
      <PageHead title="Learn with Rao">Short videos and one book, to help you before you look at your own numbers.</PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2 h-head">Watch</h2>
          <VideoTheatre videos={[...VIDEOS, SONG]} wide />
          <p className="s-note">Videos play from YouTube, which may collect information when you press play.</p>
        </div>
      </section>
      <section className="s-sec s-sec-soft">
        <div className="s-wrap s-two s-two-mid">
          <img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" />
          <div>
            <h2 className="s-h2 h-head">Read</h2>
            <p className="s-lead">
              <em>Retire How?</em> is Rao’s plain-English guide to CPP, OAS, GIS
              and U.S. Social Security, for people planning on either side of the border.
            </p>
            <Link className="s-btn s-btn-line" to="/book-landing">Get the free eBook</Link>
          </div>
        </div>
      </section>
    </>
  );
}
