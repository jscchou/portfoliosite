import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  label: string;
  /* Small label in the top-left corner, e.g. "01 · The game". */
  tag?: string;
  /* Wait until the video scrolls into view before playing it. */
  lazy?: boolean;
  className?: string;
};

function fmt(t: number) {
  if (!isFinite(t)) t = 0;
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/* Full-width video that plays muted, with a control bar: play/pause, a timeline to scrub, time and sound.
   If the clip has no audio track, the sound button hides itself. */
export default function FeatureVideo({ src, label, tag, lazy = false, className }: Props) {
  const box = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState<"new" | "on" | "off">("new");
  const [hasAudio, setHasAudio] = useState(true);
  const [time, setTime] = useState({ now: 0, total: 0 });
  const scrubbing = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const start = () => { v.play().catch(() => setPlaying(false)); };
    if (!lazy || typeof IntersectionObserver === "undefined") { start(); return; }
    const seen = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { start(); seen.disconnect(); }
    }, { threshold: 0.4 });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, [lazy]);

  function onTime() {
    const v = video.current;
    if (!v) return;
    if (!scrubbing.current) setTime({ now: v.currentTime, total: v.duration || 0 });
    if (hasAudio && v.currentTime > 1.5) {
      const media = v as HTMLVideoElement & { mozHasAudio?: boolean; audioTracks?: { length: number }; webkitAudioDecodedByteCount?: number };
      const none = media.mozHasAudio === false || media.audioTracks?.length === 0 || media.webkitAudioDecodedByteCount === 0;
      if (none) setHasAudio(false);
    }
  }

  function togglePlay() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play(); else v.pause();
  }

  function toggleSound() {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) { v.volume = 1; if (v.paused) v.play(); }
    setSound(v.muted ? "off" : "on");
  }

  const progress = time.total ? Math.round((time.now / time.total) * 1000) : 0;

  return (
    <section className={className ? `feat-full ${className}` : "feat-full"} aria-label="Video">
      <figure className="feat" ref={box}>
        {tag && <span className="vid-tag" aria-hidden="true">{tag}</span>}
        <video
          ref={video}
          src={src}
          aria-label={label}
          muted
          loop
          playsInline
          preload={lazy ? "metadata" : "auto"}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={onTime}
          onLoadedMetadata={onTime}
        />
        <div className="feat-ctrl">
          <button type="button" className="fbtn" onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" fill="currentColor" /><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z" fill="currentColor" /></svg>
            )}
            <span className="tip" aria-hidden="true">{playing ? "Pause" : "Play"}</span>
          </button>
          <input
            type="range"
            className="fbar"
            min={0}
            max={1000}
            step={1}
            value={progress}
            aria-label="Video timeline"
            aria-valuetext={`${fmt(time.now)} of ${fmt(time.total)}`}
            style={{ "--p": `${progress / 10}%` } as React.CSSProperties}
            onChange={e => {
              const v = video.current;
              scrubbing.current = true;
              if (v?.duration) {
                v.currentTime = (Number(e.target.value) / 1000) * v.duration;
                setTime({ now: v.currentTime, total: v.duration });
              }
            }}
            onPointerUp={() => { scrubbing.current = false; }}
            onKeyUp={() => { scrubbing.current = false; }}
          />
          <span className="ftime" aria-hidden="true">{fmt(time.now)} / {fmt(time.total)}</span>
          {hasAudio && (
            <button
              type="button"
              className={sound === "new" ? "fbtn fsnd is-new" : "fbtn fsnd"}
              onClick={toggleSound}
              aria-pressed={sound === "on"}
              aria-label={sound === "on" ? "Mute" : "Turn sound on"}
            >
              {sound === "on" ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 5.5a9 9 0 0 1 0 13" /></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" /><path d="M17 9l5 6M22 9l-5 6" /></svg>
              )}
              <span className="tip" aria-hidden="true">{sound === "on" ? "Tap to mute" : "Tap for sound"}</span>
            </button>
          )}
        </div>
      </figure>
    </section>
  );
}
