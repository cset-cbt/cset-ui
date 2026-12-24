/**
 * Duration for JavaScript-driven transitions (Svelte `slide` and `fly`).
 * CSS animations are already flattened by the reduced-motion rule in styles.css,
 * but Svelte transitions run in JS and need this check. Returns 0 when the user
 * prefers reduced motion, so the transition still completes and fires its events.
 */
export function motionMs(ms: number): number {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms;
}
