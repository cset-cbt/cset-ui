<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import type { IconName } from '../icon/icons';

  let {
    title,
    description,
    icon = 'folder',
    class: className = '',
    children
  }: { title: string; description?: string; icon?: IconName; class?: string; children?: Snippet } = $props();
</script>

<div class="flex flex-col items-center justify-center rounded-[0.875rem] border border-dashed border-border-strong px-6 py-12 text-center {className}">
  <span class="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent"><Icon name={icon} size={1.25} /></span>
  <p class="mt-3 text-sm font-semibold text-ink">{title}</p>
  {#if description}<p class="mt-1 max-w-sm text-[0.8125rem] leading-relaxed text-ink-muted">{description}</p>{/if}
  {#if children}<div class="mt-4 flex flex-wrap justify-center gap-2">{@render children()}</div>{/if}
</div>
