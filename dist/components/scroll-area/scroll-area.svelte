<script lang="ts">
  import { ScrollArea } from 'bits-ui';
  import type { Snippet } from 'svelte';

  let {
    maxHeight = '20rem',
    orientation = 'vertical',
    class: className = '',
    children
  }: { maxHeight?: string; orientation?: 'vertical' | 'horizontal' | 'both'; class?: string; children?: Snippet } = $props();

  const axes = $derived(orientation === 'both' ? (['vertical', 'horizontal'] as const) : [orientation]);
</script>

<ScrollArea.Root class="surface-card relative overflow-hidden {className}" style="max-height: {maxHeight}">
  <ScrollArea.Viewport class="size-full rounded-[inherit] p-4" style="max-height: {maxHeight}">
    {@render children?.()}
  </ScrollArea.Viewport>
  {#each axes as axis (axis)}
    <ScrollArea.Scrollbar orientation={axis} class="flex touch-none select-none p-0.5 {axis === 'vertical' ? 'w-2.5' : 'h-2.5 flex-col'}">
      <ScrollArea.Thumb class="relative flex-1 rounded-full bg-border-strong hover:bg-accent" />
    </ScrollArea.Scrollbar>
  {/each}
</ScrollArea.Root>
