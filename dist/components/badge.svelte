<script lang="ts">
  import type { Snippet } from 'svelte';

  type Color = 'neutral' | 'accent' | 'emerald' | 'amber' | 'rose' | 'sky' | 'purple';
  let {
    variant = 'soft',
    color = 'accent',
    size = 'sm',
    hasDot = false,
    ping = false,
    class: className = '',
    children
  }: {
    variant?: 'solid' | 'outline' | 'soft' | 'schematic' | 'pill';
    color?: Color;
    size?: 'sm' | 'md';
    hasDot?: boolean;
    ping?: boolean;
    class?: string;
    children?: Snippet;
  } = $props();

  // --tone drives every variant, so each color is declared once.
  const tones: Record<Color, string> = {
    neutral: 'var(--ui-ink-muted)',
    accent: 'var(--ui-accent)',
    emerald: 'var(--ui-success)',
    amber: 'var(--ui-warning)',
    rose: 'var(--ui-danger)',
    sky: 'light-dark(#0b6a9e, #6cc6f5)',
    purple: 'light-dark(#5b35a8, #bda4ff)'
  };
</script>

<span
  class="badge badge--{variant} inline-flex items-center gap-1.5 whitespace-nowrap border font-medium leading-none select-none {size === 'md'
    ? 'px-2.5 py-1 text-xs'
    : 'px-2 py-[0.1875rem] text-[0.6875rem]'} {className}"
  style="--tone: {tones[color]}"
>
  {#if hasDot}
    <span class="relative flex size-1.5 shrink-0">
      {#if ping}<span class="absolute inline-flex size-full animate-ping rounded-full bg-[var(--tone)] opacity-60"></span>{/if}
      <span class="relative inline-flex size-1.5 rounded-full bg-[var(--tone)]"></span>
    </span>
  {/if}
  {@render children?.()}
</span>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .badge {
      border-radius: 0.375rem;
      color: var(--tone);
      border-color: color-mix(in srgb, var(--tone) 28%, transparent);
      background: color-mix(in srgb, var(--tone) 10%, transparent);
    }
    .badge--pill {
      border-radius: 999px;
    }
    .badge--outline {
      background: transparent;
    }
    .badge--schematic {
      border-radius: 0;
      border-style: dashed;
      background: transparent;
      font-family: var(--font-mono);
      letter-spacing: 0.04em;
    }
    .badge--solid {
      color: var(--ui-surface);
      background: var(--tone);
      border-color: transparent;
    }
  }
</style>
