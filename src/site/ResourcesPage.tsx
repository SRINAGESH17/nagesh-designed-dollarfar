import BookPromo from "./BookPromo";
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
      <BookPromo />
    </>
  );
}
