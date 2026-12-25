<script lang="ts">
  let {
    variant = 'rectangular',
    width = '',
    height = '',
    lines = 1,
    class: className = ''
  }: { variant?: 'text' | 'circular' | 'rectangular'; width?: string; height?: string; lines?: number; class?: string } = $props();

  const shape = $derived(
    variant === 'circular'
      ? `rounded-full ${width ? '' : 'w-10'} ${height ? '' : 'h-10'}`
      : variant === 'text'
        ? `rounded-md h-4 ${width ? '' : 'w-full'}`
        : `rounded-xl ${width ? '' : 'w-full'} ${height ? '' : 'h-24'}`
  );
  const dimensions = $derived(`${width ? `width: ${width};` : ''}${height ? `height: ${height};` : ''}`);
</script>

{#if variant === 'text' && lines > 1}
  <div class="w-full space-y-2 {className}" aria-hidden="true">
    {#each { length: lines } as _, index (index)}
      <div class="skeleton h-4 rounded-md {index === lines - 1 ? 'w-3/4' : 'w-full'}" style={height ? `height: ${height}` : undefined}></div>
    {/each}
  </div>
{:else}
  <div class="skeleton {shape} {className}" style={dimensions || undefined} aria-hidden="true"></div>
{/if}

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .skeleton {
      background: linear-gradient(100deg, var(--ui-surface-muted) 40%, var(--ui-border) 50%, var(--ui-surface-muted) 60%);
      background-size: 200% 100%;
      animation: skeleton-sweep 1.4s ease-in-out infinite;
    }
    @media (prefers-reduced-motion: reduce) {
      .skeleton {
        animation: none;
      }
    }
  }
  @keyframes skeleton-sweep {
    from {
      background-position: 100% 0;
    }
    to {
      background-position: -100% 0;
    }
  }
</style>
