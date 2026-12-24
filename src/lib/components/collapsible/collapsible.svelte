<script lang="ts">
  import { slide } from 'svelte/transition';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import { motionMs } from '../../motion';

  let {
    open = $bindable(false),
    title = '',
    class: className = '',
    trigger,
    children
  }: { open?: boolean; title?: string; class?: string; trigger?: Snippet; children?: Snippet } = $props();

  const uid = $props.id();
  const panelId = `collapsible-${uid}`;
</script>

<div class="surface-card w-full overflow-hidden {className}">
  <button
    type="button"
    class="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left text-sm font-medium text-ink hover:bg-surface-muted/50"
    onclick={() => (open = !open)}
    aria-expanded={open}
    aria-controls={panelId}
  >
    {#if title}<span>{title}</span>{:else}{@render trigger?.()}{/if}
    <Icon name="chevron-down" class="text-ink-muted transition-transform duration-200 {open ? 'rotate-180' : ''}" />
  </button>
  {#if open}
    <div id={panelId} transition:slide={{ duration: motionMs(180) }} class="border-t border-border px-4 py-3 text-sm leading-relaxed text-ink-muted">
      {@render children?.()}
    </div>
  {/if}
</div>
