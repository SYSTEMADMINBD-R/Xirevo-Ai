import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

/** "Level Five" by Tumi — https://youtu.be/Gyi85BVU1jA */
export const SONG_VIDEO_ID = "Gyi85BVU1jA";
export const SONG_TITLE = "Level Five";
export const SONG_ARTIST = "Tumi";
/** Bundled 30-second preview of the track (public/audio). */
export const SONG_SRC = "/audio/level-five-tumi.m4a";

/**
 * Plays the /graph theme song. Mounted only while the heart dialog is open, so
 * closing the plot (Esc or the close button) unmounts the audio and stops it.
 *
 * Playback starts as soon as this mounts — the dialog is opened by a click, so
 * the browser counts it as a user gesture. If a browser blocks it anyway, the
 * pill stays a play button.
 */
export function SongPlayer({ className = "" }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // Set when the audio itself cannot be loaded/decoded.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.7;
    const started = audio.play();
    if (started) started.catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  if (failed) {
    return (
      <div className={`relative ${className}`}>
        <a
          href="https://youtu.be/Gyi85BVU1jA"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 rounded-xl border border-rose-300/15 bg-rose-400/5 px-3 py-2 transition-colors hover:border-rose-300/30 hover:bg-rose-400/10"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-rose-400/15 text-rose-200">
            <Music2 className="size-3.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-medium text-rose-100/90">
              {SONG_TITLE} · {SONG_ARTIST}
            </span>
            <span className="block truncate text-[10.5px] text-rose-200/50">
              can't play here · open on YouTube
            </span>
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <audio
        ref={audioRef}
        src={SONG_SRC}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the song" : "Play the song"}
        className="group flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-rose-300/15 bg-rose-400/5 px-3 py-2 text-left transition-colors hover:border-rose-300/30 hover:bg-rose-400/10"
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-rose-400/15 text-rose-200">
          {playing ? (
            <Pause className="size-3.5 fill-current" />
          ) : (
            <Play className="size-3.5 fill-current" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12px] font-medium text-rose-100/90">
            {SONG_TITLE} · {SONG_ARTIST}
          </span>
          <span className="block truncate text-[10.5px] text-rose-200/50">
            {playing ? "playing · tap to pause" : "tap to play"}
          </span>
        </span>
        <Music2 className="size-3.5 shrink-0 text-rose-200/40" />
      </button>
    </div>
  );
}
