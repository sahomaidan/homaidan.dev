"use client";

import { useRef } from "react";
import type { Image } from "@/projects/types";

/** A picture that opens large. Press it, press Esc or press anywhere to close. */
export default function Zoom({ image }: { image: Image }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="zoom" aria-label={`Enlarge: ${image.alt}`} onClick={() => dialog.current?.showModal()}>
        <img {...image} loading="lazy" />
        <span className="zoom-hint" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 2h5v5M16 2l-6 6M7 16H2v-5M2 16l6-6" />
          </svg>
          Enlarge
        </span>
      </button>
      <dialog ref={dialog} className="zoom-view" aria-label={image.alt} onClick={() => dialog.current?.close()}>
        <button type="button" className="button button-cream">
          Close
        </button>
        <img {...image} alt="" loading="lazy" />
      </dialog>
    </>
  );
}
