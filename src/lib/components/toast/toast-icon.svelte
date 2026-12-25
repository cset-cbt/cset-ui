<script lang="ts">
  import type { ToastType } from './toast-store';

  let { type, duration = 0, paused = false }: { type: ToastType; duration?: number; paused?: boolean } = $props();

  // Drawn on a 28 unit box, inside the countdown ring.
  const glyphs: Record<Exclude<ToastType, 'loading'>, string> = {
    success: 'M8.5 14.5l3.75 3.75L20 10.5',
    error: 'M10 10l8 8M18 10l-8 8',
    warning: 'M14 8.5v7M14 19.5h.01',
    info: 'M14 13v6.5M14 8.75h.01'
  };
</script>

<svg class="mark" viewBox="0 0 28 28" aria-hidden="true">
  <circle class="disc" cx="14" cy="14" r="12.5" />
  {#if type === 'loading'}
    <circle class="spin" cx="14" cy="14" r="12.5" pathLength="1" />
  {:else}
    {#if duration > 0}
      <circle
        class="time"
        cx="14"
        cy="14"
        r="12.5"
        pathLength="1"
        style="animation-duration: {duration}ms; animation-play-state: {paused ? 'paused' : 'running'}"
      />
    {/if}
    <path class="glyph" d={glyphs[type]} pathLength="1" />
  {/if}
</svg>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .mark {
      width: 1.75rem;
      height: 1.75rem;
      flex: none;
      fill: none;
      stroke: var(--tone);
      stroke-linecap: round;
      stroke-linejoin: round;
      overflow: visible;
    }
    .disc {
      stroke: color-mix(in srgb, var(--tone) 18%, transparent);
      stroke-width: 1.5;
      fill: color-mix(in srgb, var(--tone) 13%, transparent);
    }
    .time,
    .spin {
      stroke-width: 1.5;
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 1;
    }
    .time {
      animation-name: countdown;
      animation-timing-function: linear;
      animation-fill-mode: forwards;
    }
    .spin {
      stroke-dasharray: 0.28 0.72;
      animation: spin 0.8s linear infinite;
    }
    .glyph {
      stroke-width: 2.25;
      stroke-dasharray: 1;
      animation: draw 0.42s 0.12s cubic-bezier(0.65, 0, 0.35, 1) both;
    }
  }
  @keyframes countdown {
    to {
      stroke-dashoffset: 1;
    }
  }
  @keyframes spin {
    to {
      transform: rotate(270deg);
    }
  }
  @keyframes draw {
    from {
      stroke-dashoffset: 1;
      opacity: 0;
    }
    40% {
      opacity: 1;
    }
  }
</style>
