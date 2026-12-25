<script lang="ts">
  import { getContext } from 'svelte';
  import type { Snippet } from 'svelte';

  let {
    title,
    eyebrow,
    children,
    actions,
    class: className = ''
  }: { title: string; eyebrow?: string; children?: Snippet; actions?: Snippet; class?: string } = $props();
  // Inside an AppShell the header is a working title; elsewhere (public pages) it stays large.
  const isAppPage = getContext('cset-app-shell') === true;
</script>

<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between {className}">
  <div class="min-w-0">
    {#if eyebrow}
      <p class={isAppPage ? 'mb-1 text-xs text-ink-muted' : 'eyebrow-badge mb-2'}>{eyebrow}</p>
    {/if}
    <h1 class="font-semibold text-ink {isAppPage ? 'text-xl' : 'text-[1.625rem] leading-tight sm:text-3xl'}">{title}</h1>
    {#if children}
      <div class="max-w-[65ch] text-sm leading-relaxed text-ink-muted {isAppPage ? 'mt-1' : 'mt-1.5'}">{@render children()}</div>
    {/if}
  </div>
  {#if actions}
    <div class="flex flex-wrap items-center gap-2">{@render actions()}</div>
  {/if}
</header>
