import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Video } from "./config";

const PICTURES = import.meta.glob<string>("./img/videos/*.webp", { eager: true, import: "default" });
const picture = (id: string) => PICTURES[`./img/videos/${id}.webp`];

/**
 * One large player with a playlist. The thumbnails are stored on this site, so
 * YouTube is contacted only after the visitor chooses a video to play.
 */
export default function VideoTheatre({ videos, wide = false }: { videos: Video[]; wide?: boolean }) {
  const [current, setCurrent] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLDivElement>(null);
  const choose = (video: Video) => {
    setCurrent(video);
    setPlaying(true);
    // Bring the player into view, and keep keyboard users with it.
    player.current?.focus();
  };
  // The full page shows the other videos below the player.
  const list = wide ? videos.filter((v) => v !== current) : videos;

  return (
    <div className={`v-theatre${wide ? " is-wide" : ""}${videos.length === 1 ? " is-single" : ""}`}>
      <div className="v-main" ref={player} tabIndex={-1}>
        {playing ? (
          <iframe
            key={current.id}
            src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0`}
            title={current.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="v-poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${current.title}`}>
            <img src={picture(current.id)} width={1280} height={720} alt="" loading="lazy" />
          </button>
        )}
        <div className="v-bar">
          {!playing && (
            <button type="button" className="v-play" onClick={() => setPlaying(true)}>
              <Play aria-hidden="true" size={22} /> Play
            </button>
          )}
          <p aria-live="polite">
            {current.label && <span>{current.label}</span>}
            <strong>{current.title}</strong>
          </p>
          <a href={`https://www.youtube.com/watch?v=${current.id}`} aria-label={`Watch on YouTube: ${current.title}`}>Watch on YouTube</a>
        </div>
      </div>
      {videos.length > 1 && (
        <ul className="v-list" aria-label="Choose a video">
          {list.map((v) => (
            <li key={v.id}>
              <button type="button" aria-current={v === current} onClick={() => choose(v)}>
                <span className="v-thumb">
                  <img src={picture(v.id)} width={1280} height={720} alt="" loading="lazy" />
                  <i aria-hidden="true"><Play size={14} /></i>
                </span>
                <span className="v-text">
                  {v.label && <span>{v.label}</span>}
                  <strong>{v.title}</strong>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
