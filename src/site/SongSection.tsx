import VideoTheatre from "./VideoTheatre";
import { SONG } from "./config";

/** The Cost Escape song. Kept near the end of the page on purpose. */
export default function SongSection() {
  return (
    <section id="song" className="s-sec h-less">
      <div className="s-wrap x-song">
        <div>
          <h2 className="s-h2">Let’s play the song</h2>
          <p className="s-lead">The Cost Escape™ story, from worrying about retirement to feeling clear about it, set to music.</p>
        </div>
        <VideoTheatre videos={[SONG]} />
      </div>
    </section>
  );
}
