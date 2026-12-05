import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Música ambiental vía YouTube IFrame API (reproductor invisible).
 * Solo inicia tras interacción del usuario (política de autoplay).
 * Si la API no carga, la invitación sigue funcionando sin música.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve();
      return;
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiPromise;
}

export function useMusic(enabled: boolean, videoId: string, key = "main") {
  const playerRef = useRef<any>(null);
  const containerIdRef = useRef<string>("");
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const wantPlayRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;

    const containerId = `yt-music-player-hannah-${key}`;
    containerIdRef.current = containerId;
    if (document.getElementById(containerId)) return;

    const container = document.createElement("div");
    container.id = containerId;
    container.style.cssText =
      "position:fixed;width:1px;height:1px;left:-9999px;top:0;pointer-events:none;";
    document.body.appendChild(container);

    let cancelled = false;
    loadYouTubeApi().then(() => {
      if (cancelled || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player(containerId, {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          loop: 1,
          playlist: videoId,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => {
            try {
              playerRef.current?.setVolume(50);
            } catch {
              /* noop */
            }
            if (wantPlayRef.current) {
              playerRef.current?.playVideo();
            }
          },
          onStateChange: (e: any) => {
            if (e.data === 0) {
              playerRef.current?.seekTo(0);
              playerRef.current?.playVideo();
            }
            setPlaying(e.data === 1);
          },
          onError: () => setAvailable(false),
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        /* noop */
      }
      document.getElementById(containerId)?.remove();
    };
  }, [enabled, videoId, key]);

  const start = useCallback(() => {
    if (!enabled) return;
    wantPlayRef.current = true;
    try {
      playerRef.current?.unMute();
      playerRef.current?.playVideo();
    } catch {
      /* Player aún no listo */
    }
  }, [enabled]);

  const pause = useCallback(() => {
    wantPlayRef.current = false;
    try {
      playerRef.current?.pauseVideo();
    } catch {
      /* noop */
    }
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (playing) pause();
    else start();
  }, [playing, start, pause]);

  return { playing, available, start, pause, toggle };
}
