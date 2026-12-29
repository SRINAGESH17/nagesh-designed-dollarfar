import { useState } from "react";
import { Play } from "lucide-react";
import { Video } from "./config";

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
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}>
          {video.title}
          <Play aria-hidden="true" size={34} />
        </button>
      )}
      <a href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`Watch on YouTube: ${video.title}`}>Watch on YouTube</a>
    </article>
  );
}
