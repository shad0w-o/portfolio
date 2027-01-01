import { useEffect, useRef, useState } from "react";

export default function Music() {
  const [song, setSong] = useState(null);
  useEffect(() => {
    let controller;
    let timer;
    let retryAt = 0;

    async function update() {
      clearTimeout(timer);
      if (document.hidden || controller) return;
      if (retryAt > Date.now()) {
        timer = setTimeout(update, retryAt - Date.now());
        return;
      }
      controller = new AbortController();
      try {
        const response = await fetch("/api/music", { signal: controller.signal, cache: "no-store" });
        if (response.status === 429) {
          retryAt = Date.now() + (Number(response.headers.get("Retry-After")) || 60) * 1000;
        }
        if (!response.ok) throw new Error("Playback unavailable");
        const track = await response.json();
        setSong(track);
      } catch {
        if (controller.signal.aborted) return;
        setSong(null);
      } finally {
        if (!controller.signal.aborted) timer = setTimeout(update, 30_000);
        controller = null;
      }
    }
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("focus", update);
    return () => {
      controller?.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("focus", update);
    };
  }, []);

  const details = useRef(null);
  useEffect(() => {
    if (!details.current) return;
    const observer = new ResizeObserver(([entry]) => {
      entry.target.parentElement.style.setProperty("--cover-size", entry.contentRect.height + "px");
    });
    observer.observe(details.current);
    return () => observer.disconnect();
  }, [song?.url]);

  if (!song) return null;
  const { url, cover, label, title, artist } = song;
  return (
    <div className="listening">
      <a target="_blank" rel="noopener noreferrer" className="music" href={url}>
        {cover && <img key={cover} src={cover} alt="" onError={e => e.currentTarget.removeAttribute("src")} />}
        <span className="track" ref={details}>
          <small>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 12V7 M5 12V2 M9 12V5 M13 12V3" stroke="currentColor" strokeWidth="2" />
            </svg>
            {label}
          </small>
          <span>{title} <span className="artist">— {artist}</span></span>
        </span>
      </a>
    </div>
  );
}
