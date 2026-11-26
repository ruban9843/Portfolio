'use client';

import { useEffect, useRef } from 'react';
import {
  VIDEO_FADE_CONFIG,
  computeFadeOpacity,
  shouldTriggerFadeOut,
} from '@/lib/videoFade';

export default function LoopingVideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const restartTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadingOutRef = useRef<boolean>(false);
  const currentOpacityRef = useRef<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const cancelActiveFade = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    const setOpacityImmediate = (value: number) => {
      currentOpacityRef.current = value;
      video.style.opacity = String(value);
    };

    const runFade = (targetOpacity: number, durationMs: number = VIDEO_FADE_CONFIG.fadeDurationMs) => {
      cancelActiveFade();
      const startOpacity = currentOpacityRef.current;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const { opacity, done } = computeFadeOpacity(
          startOpacity,
          targetOpacity,
          elapsed,
          durationMs
        );
        setOpacityImmediate(opacity);

        if (!done) {
          rafIdRef.current = requestAnimationFrame(step);
        } else {
          rafIdRef.current = null;
        }
      };

      rafIdRef.current = requestAnimationFrame(step);
    };

    const startPlaybackAndFadeIn = () => {
      fadingOutRef.current = false;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay might be deferred in restricted environments; keep frame visible if ready
        });
      }
      runFade(1, VIDEO_FADE_CONFIG.fadeDurationMs);
    };

    const handleLoadedData = () => {
      startPlaybackAndFadeIn();
    };

    const handleTimeUpdate = () => {
      if (
        shouldTriggerFadeOut(
          video.currentTime,
          video.duration,
          fadingOutRef.current,
          VIDEO_FADE_CONFIG.fadeOutLeadSec
        )
      ) {
        fadingOutRef.current = true;
        runFade(0, VIDEO_FADE_CONFIG.fadeDurationMs);
      }
    };

    const handleEnded = () => {
      cancelActiveFade();
      setOpacityImmediate(0);

      if (restartTimeoutRef.current !== null) {
        clearTimeout(restartTimeoutRef.current);
      }

      restartTimeoutRef.current = setTimeout(() => {
        restartTimeoutRef.current = null;
        video.currentTime = 0;
        fadingOutRef.current = false;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
        runFade(1, VIDEO_FADE_CONFIG.fadeDurationMs);
      }, VIDEO_FADE_CONFIG.restartDelayMs);
    };

    setOpacityImmediate(0);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 2) {
      startPlaybackAndFadeIn();
    }

    return () => {
      cancelActiveFade();
      if (restartTimeoutRef.current !== null) {
        clearTimeout(restartTimeoutRef.current);
        restartTimeoutRef.current = null;
      }
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden="true">
      <video
        ref={videoRef}
        src={VIDEO_FADE_CONFIG.sourceUrl}
        muted
        autoPlay
        playsInline
        preload="auto"
        data-testid="hero-background-video"
        style={{ opacity: 0 }}
        className="absolute inset-0 h-full w-full translate-y-[17%] object-cover"
      />
      {/* Subtle vertical vignette to preserve text legibility and blend smoothly into below-the-fold black */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/90" />
    </div>
  );
}
