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

<div class="flex flex-col items-center justify-center px-4 py-8 text-center {className}">
  <Icon name={icon} size={1.125} class="text-ink-muted" />
  <p class="mt-2 text-sm font-medium text-ink">{title}</p>
  {#if description}<p class="mt-1 max-w-sm text-sm text-pretty text-ink-muted">{description}</p>{/if}
  {#if children}<div class="mt-3 flex flex-wrap justify-center gap-2">{@render children()}</div>{/if}
</div>
