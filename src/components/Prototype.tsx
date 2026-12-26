"use client";

import { useState } from "react";
import type { Image } from "@/projects/types";
import { ArrowOut } from "./icons";

/** Shows the cover until it is asked to play, so Figma loads only when wanted. */
export default function Prototype({ url, title, cover }: { url: string; title: string; cover: Image }) {
  const [playing, setPlaying] = useState(false);
  const embed = `${url.replace("www.figma.com", "embed.figma.com")}&embed-host=share&scaling=scale-down&hide-ui=1`;
  return (
    <div className="prototype tone-java">
      <div className="prototype-screen">
        {playing ? (
          <iframe src={embed} title={`${title} prototype`} allowFullScreen />
        ) : (
          <button type="button" className="prototype-play" onClick={() => setPlaying(true)}>
            <img {...cover} alt="" loading="lazy" />
            <span className="button button-cream">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
                <path d="M0 0l14 8-14 8z" />
              </svg>
              Play the prototype
            </span>
          </button>
        )}
      </div>
      <p className="prototype-foot">
        <span>{playing ? "Press the screens to move through the app." : "It plays here, on this page."}</span>
        <a className="text-link" href={url} target="_blank" rel="noopener">
          Open in Figma
          <ArrowOut />
        </a>
      </p>
    </div>
  );
}
