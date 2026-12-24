<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    class: className = '',
    ticks = false,
    interactive = false,
    children,
    ...rest
  }: HTMLAttributes<HTMLDivElement> & { ticks?: boolean; interactive?: boolean; children?: Snippet } = $props();
</script>

<div
  class="surface-card p-5 sm:p-6 {interactive ? 'surface-card--interactive' : ''} {ticks ? 'corner-ticks' : ''} {className}"
  {...rest}
>
  {@render children?.()}
</div>
