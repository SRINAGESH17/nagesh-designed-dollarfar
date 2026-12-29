import { useState } from "react";
import { Play } from "lucide-react";
import { Video } from "./config";
import money from "./img/couple-planning.webp";
import home from "./img/home-equity.webp";
import place from "./img/cost-of-living.webp";

const PHOTOS = { money, home, place };

/** YouTube is contacted only after the visitor presses play. */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="s-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          style={video.photo && { backgroundImage: `linear-gradient(rgb(11 32 50 / .25), rgb(11 32 50 / .9) 75%), url("${PHOTOS[video.photo]}")` }}
          onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}>
          <Play aria-hidden="true" size={26} />
          {video.title}
        </button>
      )}
      <a href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`Watch on YouTube: ${video.title}`}>Watch on YouTube</a>
    </article>
  );
}
