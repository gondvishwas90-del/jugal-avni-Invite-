"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { royalAudio } from "@/lib/audio";
import { WEDDING_CONFIG } from "@/data/wedding";
import { cn } from "@/lib/utils";

interface MusicContextValue {
  isPlaying: boolean;
  startMusic: () => Promise<void>;
  toggleMusic: () => Promise<void>;
}

const MusicContext = createContext<MusicContextValue>({
  isPlaying: false,
  startMusic: async () => {},
  toggleMusic: async () => {},
});

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const startMusic = useCallback(async () => {
    if (royalAudio.getPlaying()) {
      setIsPlaying(true);
      return;
    }
    const started = await royalAudio.start(WEDDING_CONFIG.audio.externalTrackPath);
    setIsPlaying(started);
  }, []);

  const toggleMusic = useCallback(async () => {
    if (royalAudio.getPlaying()) {
      royalAudio.stop();
      setIsPlaying(false);
    } else {
      const started = await royalAudio.start(WEDDING_CONFIG.audio.externalTrackPath);
      setIsPlaying(started);
    }
  }, []);

  useEffect(() => {
    return () => {
      royalAudio.stop();
    };
  }, []);

  return (
    <MusicContext.Provider value={{ isPlaying, startMusic, toggleMusic }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useWeddingMusic() {
  return useContext(MusicContext);
}

export function MusicToggleButton({
  variant = "compact",
  scrolled = true,
  className,
}: {
  variant?: "compact" | "hero" | "navbar";
  scrolled?: boolean;
  className?: string;
}) {
  const { isPlaying, toggleMusic } = useWeddingMusic();

  if (variant === "navbar") {
    return (
      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Stop wedding music" : "Start wedding music"}
        className={cn(
          "group inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide transition-all duration-150",
          scrolled
            ? "border-[#c6963a]/55 bg-[#fffcf7] text-[#54182a] shadow-xs hover:border-[#9b1641] hover:bg-[#f3e4d2] hover:text-[#8c1238]"
            : "border-[#e8cb83]/55 bg-[#15223e]/65 text-[#fdf9f3] backdrop-blur-sm hover:border-[#fae4a6] hover:bg-white/15 hover:text-[#fae4a6]",
          className
        )}
      >
        <span
          className={cn(
            "flex h-4 w-4 items-center justify-center rounded-full transition-colors",
            isPlaying
              ? "bg-gradient-to-br from-[#d81e5b] to-[#9b1641] text-[#fdf9f3]"
              : scrolled
                ? "bg-[#f3e4d2] text-[#8c1238]"
                : "bg-[#e8cb83]/20 text-[#fae4a6]"
          )}
        >
          {isPlaying ? <Volume2 className="h-2.5 w-2.5" /> : <VolumeX className="h-2.5 w-2.5" />}
        </span>
        <span className="whitespace-nowrap">{isPlaying ? "Pause" : "Music"}</span>
        {isPlaying ? (
          <span className="flex items-end gap-[2px]" aria-hidden="true">
            <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-[#d81e5b]" />
            <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-[#c6963a] [animation-delay:150ms]" />
          </span>
        ) : null}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Turn background music off" : "Turn background music on"}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-2 rounded-full border transition-all duration-300",
        variant === "hero"
          ? "border-[#e8cb83]/70 bg-[#360918]/75 px-4 py-2 text-xs font-medium tracking-wider text-[#fdf9f3] uppercase shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md hover:border-[#f4db96] hover:bg-[#520c23]/85 sm:px-5 sm:py-2.5"
          : "border-[#c6963a]/55 bg-[#fffcf7]/90 px-3 py-1.5 text-xs font-medium text-[#5c0d25] shadow-sm hover:border-[#9b1641] hover:bg-[#f9efe0]",
        className
      )}
    >
      <span
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full transition-colors",
          isPlaying
            ? "bg-gradient-to-br from-[#d81e5b] to-[#9b1641] text-[#fdf9f3]"
            : variant === "hero"
              ? "bg-[#e8cb83]/20 text-[#e8cb83]"
              : "bg-[#f3e4d2] text-[#8c1238]"
        )}
      >
        {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </span>
      <span className="whitespace-nowrap">
        Music: <strong className="font-semibold">{isPlaying ? "ON" : "OFF"}</strong>
      </span>
      {isPlaying ? (
        <span className="flex items-end gap-[2px]" aria-hidden="true">
          <span className="h-2 w-[2px] animate-pulse rounded-full bg-[#e8cb83]" />
          <span className="h-3 w-[2px] animate-pulse rounded-full bg-[#e8cb83] [animation-delay:150ms]" />
          <span className="h-2 w-[2px] animate-pulse rounded-full bg-[#e8cb83] [animation-delay:300ms]" />
        </span>
      ) : null}
    </button>
  );
}
