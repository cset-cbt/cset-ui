<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Icon from '../icon/icon.svelte';

  let {
    value = $bindable(''),
    label,
    class: className = '',
    ...rest
  }: Omit<HTMLInputAttributes, 'value' | 'class'> & { value?: string; label: string; class?: string } = $props();
</script>

<div class="relative h-fit min-w-0 {className}">
  <Icon name="search" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted" />
  <input type="search" class="w-full !pl-9" bind:value aria-label={label} placeholder={label} {...rest} />
</div>
