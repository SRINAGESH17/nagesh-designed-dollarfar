import PageHead from "./PageHead";
import VideoCard from "./VideoCard";
import { SONG } from "./config";

export default function ListenPage() {
  return (
    <>
      <PageHead title="Listen to our song">
        An original song about the money worries retirees face, and finding a way through them.
      </PageHead>
      <section className="s-sec">
        <div className="s-wrap" style={{ maxWidth: 860 }}>
          <VideoCard video={{ ...SONG, photo: "place" }} />
          <p className="s-note">It runs for just under two minutes. It plays from YouTube, which may collect information when you press play.</p>
        </div>
      </section>
    </>
  );
}
