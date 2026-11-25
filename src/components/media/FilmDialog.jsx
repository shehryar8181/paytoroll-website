"use client";

import { useRef, useState } from "react";
import { FILM, filmPoster, filmSources, filmWidthFor, syncAllPlayback } from "@/lib/media";
import { getLenis } from "@/lib/motion";

/**
 * "Watch the film" button and a full-screen player. The player only exists
 * while the dialog is open, so it costs nothing until someone asks for it.
 */
export default function FilmDialog({ className = "" }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState(1280);

  const show = () => {
    setWidth(filmWidthFor(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2)));
    setOpen(true);
    getLenis()?.stop();
    document.documentElement.setAttribute("data-film-open", "");
    syncAllPlayback();
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button type="button" onClick={show} data-cursor="Play" className={className}>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-primary">
          <svg aria-hidden viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
        Watch the film
        <span className="text-muted">{FILM.duration}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={FILM.label}
        onClose={() => {
          setOpen(false);
          getLenis()?.start();
          document.documentElement.removeAttribute("data-film-open");
          syncAllPlayback();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto w-[min(92vw,160vh)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-night/85"
      >
        <div className="relative overflow-hidden rounded-[1.25rem] bg-night shadow-[var(--shadow-lg)]" style={{ aspectRatio: "16 / 9" }}>
          {open ? (
            <video
              className="h-full w-full object-cover"
              poster={filmPoster(1280)}
              controls
              autoPlay
              muted
              playsInline
            >
              {filmSources(width).map((source) => (
                <source key={source.type} src={source.src} type={source.type} />
              ))}
            </video>
          ) : null}
        </div>
        <button
          type="button"
          onClick={close}
          className="absolute -top-12 right-0 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink"
        >
          Close
          <span aria-hidden>✕</span>
        </button>
      </dialog>
    </>
  );
}
