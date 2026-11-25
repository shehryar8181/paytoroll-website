/**
 * Hosted media and the ImageKit renditions used for it.
 * ImageKit transforms by URL (`?tr=...`) and caches each rendition, so the
 * site requests a width that fits the slot instead of the 1080p master.
 */
export const IMAGEKIT_ORIGIN = "https://ik.imagekit.io";

const FILM_URL = `${IMAGEKIT_ORIGIN}/avonpbsnr/shapelogix/paytoroll-website/paytoroll-film-1080p.mp4`;

// Measured renditions (60 s, no audio track): WebM is smaller at every width.
// 720: webm 0.72 MB / mp4 0.88 MB · 1280: 1.46 / 1.94 MB · 1920: 2.62 / 3.73 MB
const WIDTHS = [720, 1280, 1920];

export const FILM = {
  label: "The PaytoRoll film",
  duration: "1:00",
  aspect: 16 / 9,
};

/** Smallest rendition that covers `pixels` device pixels across. */
export function filmWidthFor(pixels) {
  return WIDTHS.find((width) => width >= pixels) ?? WIDTHS[WIDTHS.length - 1];
}

/** <source> list for a rendition width, best format first. */
export function filmSources(width) {
  const master = width >= 1920;
  return [
    { src: `${FILM_URL}?tr=f-webm,w-${width}`, type: "video/webm" },
    { src: master ? FILM_URL : `${FILM_URL}?tr=w-${width}`, type: "video/mp4" },
  ];
}

/** Poster frame (the logo card, 8 s in) as WebP/AVIF where supported. */
export function filmPoster(width = 1280) {
  return `${FILM_URL}/ik-thumbnail.jpg?tr=so-8,w-${width},f-auto,q-80`;
}

/** True when the visitor has asked to save data or is on a very slow link. */
export function prefersLightMedia() {
  if (typeof navigator === "undefined") return false;
  const connection = navigator.connection;
  return Boolean(connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType ?? "")));
}

/**
 * Plays or pauses a film element from independent signals: whether it is on
 * screen (`data-inview`), whether its scene wants it (`data-gate`) and whether
 * the full-screen film dialog is open (it then has the stage to itself).
 */
export function syncAllPlayback() {
  document.querySelectorAll("video[data-inview]").forEach(syncPlayback);
}

/**
 * Plays or pauses one film element; see syncAllPlayback.
 */
export function syncPlayback(video) {
  if (!video || !video.currentSrc) return;
  const wanted =
    video.dataset.inview === "1" &&
    video.dataset.gate !== "closed" &&
    !document.documentElement.hasAttribute("data-film-open");
  if (wanted && video.paused) video.play().catch(() => {});
  else if (!wanted && !video.paused) video.pause();
}
