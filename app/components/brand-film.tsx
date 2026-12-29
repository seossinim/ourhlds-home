"use client";
import { useState } from "react";
import { beriFilm, holoFilm, tossFilm } from "../media";
import VideoPlayer from "./video-player";
const films = [beriFilm, holoFilm, tossFilm];
export default function BrandFilm({ single }: { single?: typeof holoFilm }) {
  const [index, setIndex] = useState(0);
  const film = single ?? films[index];
  return (
    <div className="film-wrap">
      {!single && (
        <div className="film-bar">
          <div className="film-choices" role="group" aria-label="영상 선택">
            {films.map((item, i) => (
              <button key={item.id} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <VideoPlayer id={film.id} title={film.title} />
      <div className="news-film-caption" aria-live="polite">
        <span>{film.tag}</span>
        <h3>{film.title}</h3>
        <p>{film.description}</p>
      </div>
    </div>
  );
}
