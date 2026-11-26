export const VIDEO_FADE_CONFIG = {
  sourceUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4',
  fadeDurationMs: 500,
  fadeOutLeadSec: 0.55,
  restartDelayMs: 100,
} as const;

export function clampOpacity(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Computes interpolated opacity from the current opacity towards targetOpacity
 * without snapping, given elapsed time and total fade duration.
 */
export function computeFadeOpacity(
  startOpacity: number,
  targetOpacity: number,
  elapsedMs: number,
  durationMs: number = VIDEO_FADE_CONFIG.fadeDurationMs
): { opacity: number; done: boolean } {
  const safeStart = clampOpacity(startOpacity);
  const safeTarget = clampOpacity(targetOpacity);

  if (durationMs <= 0) {
    return { opacity: safeTarget, done: true };
  }

  const progress = Math.max(0, Math.min(1, elapsedMs / durationMs));
  const opacity = clampOpacity(safeStart + (safeTarget - safeStart) * progress);

  return {
    opacity,
    done: progress >= 1,
  };
}

/**
 * Determines whether the video should begin its 500ms fade-out based on
 * remaining playback time (0.55s threshold) and the fadingOutRef guard.
 */
export function shouldTriggerFadeOut(
  currentTimeSec: number,
  durationSec: number,
  alreadyFadingOut: boolean,
  leadSec: number = VIDEO_FADE_CONFIG.fadeOutLeadSec
): boolean {
  if (alreadyFadingOut) return false;
  if (!Number.isFinite(durationSec) || durationSec <= 0) return false;
  if (!Number.isFinite(currentTimeSec) || currentTimeSec < 0) return false;

  const remaining = durationSec - currentTimeSec;
  return remaining <= leadSec + 1e-6 && remaining >= -1e-6;
}
