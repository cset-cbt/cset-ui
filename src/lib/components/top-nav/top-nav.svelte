<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import Logo from '../logo.svelte';
  import Icon from '../icon/icon.svelte';
  import { slide } from 'svelte/transition';
  import { activeHref } from '../app-shell/nav-types';
  import { motionMs } from '../../motion';

  let {
    product = '',
    items,
    pathname,
    menuLabel = 'Menu',
    homeHref = '/',
    actions,
    mobileActions
  }: {
    product?: string;
    items: { href: string; label: string; exact?: boolean }[];
    pathname: string;
    menuLabel?: string;
    homeHref?: string;
    actions?: Snippet;
    mobileActions?: Snippet;
  } = $props();

  const current = $derived(activeHref(items, pathname));
  let list = $state<HTMLElement>();
  let line = $state<{ left: number; width: number } | null>(null);
  let menuOpen = $state(false);
  let listWidth = $state(0);

  // Re-measured on navigation, language change (labels) and resize.
  $effect(() => {
    void current;
    void items;
    void listWidth;
    tick().then(() => {
      const link = list?.querySelector<HTMLElement>('[aria-current="page"]');
      line = link ? { left: link.offsetLeft, width: link.offsetWidth } : null;
    });
  });
</script>

<header class="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
  <div class="mx-auto flex h-16 w-full max-w-[90rem] items-center gap-4 px-4 sm:px-6 lg:px-8">
    <a href={homeHref} class="flex shrink-0 items-center gap-2.5 no-underline" aria-label={product || 'CSET'}>
      <Logo size={1.35} />
      {#if product}<span class="border-l border-border-strong pl-2.5 font-mono text-xs text-ink-muted">{product}</span>{/if}
    </a>

    <nav bind:this={list} bind:clientWidth={listWidth} class="relative hidden h-full min-w-0 flex-1 items-center gap-1 lg:flex">
      {#each items as item (item.href)}
        <a
          href={item.href}
          aria-current={item.href === current ? 'page' : undefined}
          class="flex h-9 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap no-underline {item.href === current
            ? 'text-ink'
            : 'text-ink-muted hover:bg-surface-muted/70 hover:text-ink'}"
        >
          {item.label}
        </a>
      {/each}
      {#if line}
        <span class="top-nav-line" style="transform: translateX({line.left}px); width: {line.width}px" aria-hidden="true"></span>
      {/if}
    </nav>

    <div class="ml-auto flex shrink-0 items-center gap-2">
      {@render actions?.()}
      <button type="button" class="grid size-8 cursor-pointer place-items-center rounded-lg border border-border bg-surface lg:hidden" onclick={() => (menuOpen = !menuOpen)} aria-label={menuLabel} aria-expanded={menuOpen}>
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
    </div>
  </div>

  {#if menuOpen}
    <nav class="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden" transition:slide={{ duration: motionMs(200) }}>
      {#each items as item (item.href)}
        <a
          href={item.href}
          onclick={() => (menuOpen = false)}
          aria-current={item.href === current ? 'page' : undefined}
          class="rounded-lg px-3 py-2.5 text-sm font-medium no-underline {item.href === current ? 'bg-accent/10 text-accent' : 'text-ink'}"
        >
          {item.label}
        </a>
      {/each}
      {@render mobileActions?.()}
    </nav>
  {/if}
</header>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .top-nav-line {
      position: absolute;
      bottom: -1px;
      left: 0;
      height: 0.125rem;
      border-radius: 999px;
      background: var(--ui-accent);
      box-shadow: 0 0 0.875rem var(--ui-accent);
      transition:
        transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
        width 420ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
</style>
