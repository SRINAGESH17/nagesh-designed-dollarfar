import PageHead from "./PageHead";
import VideoTheatre from "./VideoTheatre";
import { SONG } from "./config";

export default function ListenPage() {
  return (
    <>
      <PageHead title="Listen to our song">
        An original song about the money worries retirees face, and finding a way through them.
      </PageHead>
      <section className="s-sec h-night">
        <div className="s-wrap" style={{ maxWidth: 960 }}>
          <VideoTheatre videos={[SONG]} />
          <p className="s-note">It runs for just under two minutes. It plays from YouTube, which may collect information when you press play.</p>
        </div>
      </section>
    </>
  );
}
