import { Link } from "react-router-dom";
import book from "./img/retire-how-book.webp";
import PageHead from "./PageHead";
import VideoCard from "./VideoCard";
import { VIDEOS } from "./config";

export default function ResourcesPage() {
  return (
    <>
      <PageHead title="Videos and book">Learn at your own pace before you look at your own numbers.</PageHead>
      <section className="s-sec">
        <div className="s-wrap">
          <h2 className="s-h2">Videos</h2>
          <p className="s-note">Videos play from YouTube, which may collect information when you press play.</p>
          <div className="s-videos">{VIDEOS.map((v) => <VideoCard key={v.id} video={v} />)}</div>
        </div>
      </section>
      <section className="s-sec s-sec-soft">
        <div className="s-wrap s-two s-two-mid">
          <img src={book} width={420} height={347} loading="lazy" alt="Cover of the book Retire How? by Rao Movva" />
          <div>
            <h2 className="s-h2">Retire How?</h2>
            <p className="s-lead">
              Rao’s plain-English guide to CPP, OAS, GIS and U.S. Social
              Security, for people planning on either side of the border.
            </p>
            <Link className="s-btn s-btn-main" to="/book-landing">See the book</Link>
          </div>
        </div>
      </section>
    </>
  );
}
