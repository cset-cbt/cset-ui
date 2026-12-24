<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    title,
    eyebrow,
    children,
    actions,
    class: className = ''
  }: { title: string; eyebrow?: string; children?: Snippet; actions?: Snippet; class?: string } = $props();
</script>

<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between {className}">
  <div class="min-w-0">
    {#if eyebrow}
      <p class="eyebrow-badge mb-2">{eyebrow}</p>
    {/if}
    <h1 class="text-[1.625rem] leading-tight font-semibold text-ink sm:text-3xl">{title}</h1>
    {#if children}
      <div class="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-ink-muted">{@render children()}</div>
    {/if}
  </div>
  {#if actions}
    <div class="flex flex-wrap items-center gap-2">{@render actions()}</div>
  {/if}
</header>
