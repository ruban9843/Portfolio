import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VIDEO_FADE_CONFIG,
  clampOpacity,
  computeFadeOpacity,
  shouldTriggerFadeOut,
} from './videoFade';

test('clampOpacity bounds values to [0, 1] and handles NaN', () => {
  assert.equal(clampOpacity(-0.4), 0);
  assert.equal(clampOpacity(1.7), 1);
  assert.equal(clampOpacity(0.5), 0.5);
  assert.equal(clampOpacity(Number.NaN), 0);
});

test('computeFadeOpacity interpolates smoothly from arbitrary start opacity without snapping', () => {
  const start = computeFadeOpacity(0.3, 1, 0, 500);
  assert.equal(start.opacity, 0.3);
  assert.equal(start.done, false);

  const mid = computeFadeOpacity(0.3, 1, 250, 500);
  assert.ok(Math.abs(mid.opacity - 0.65) < 1e-6);
  assert.equal(mid.done, false);

  const end = computeFadeOpacity(0.3, 1, 500, 500);
  assert.equal(end.opacity, 1);
  assert.equal(end.done, true);
});

test('computeFadeOpacity supports fading out from partial opacity to 0', () => {
  const mid = computeFadeOpacity(0.8, 0, 250, 500);
  assert.ok(Math.abs(mid.opacity - 0.4) < 1e-6);
  assert.equal(mid.done, false);

  const done = computeFadeOpacity(0.8, 0, 600, 500);
  assert.equal(done.opacity, 0);
  assert.equal(done.done, true);
});

test('shouldTriggerFadeOut fires only within 0.55s remaining and respects alreadyFadingOut guard', () => {
  assert.equal(VIDEO_FADE_CONFIG.fadeDurationMs, 500);
  assert.equal(VIDEO_FADE_CONFIG.fadeOutLeadSec, 0.55);
  assert.equal(VIDEO_FADE_CONFIG.restartDelayMs, 100);

  // 1.0s remaining -> should not fade yet
  assert.equal(shouldTriggerFadeOut(9.0, 10.0, false), false);

  // Exactly 0.55s remaining -> should trigger
  assert.equal(shouldTriggerFadeOut(9.45, 10.0, false), true);

  // 0.2s remaining -> should trigger if not already fading out
  assert.equal(shouldTriggerFadeOut(9.8, 10.0, false), true);

  // Already fading out -> guard blocks re-triggering
  assert.equal(shouldTriggerFadeOut(9.8, 10.0, true), false);

  // Invalid / unloaded duration -> does not trigger
  assert.equal(shouldTriggerFadeOut(0, Number.NaN, false), false);
  assert.equal(shouldTriggerFadeOut(0, 0, false), false);
});
