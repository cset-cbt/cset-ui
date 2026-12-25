<script lang="ts">
  import { setContext } from 'svelte';
  import type { Snippet } from 'svelte';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import Logo from '../logo.svelte';
  import Sheet from '../sheet/sheet.svelte';
  import Icon from '../icon/icon.svelte';
  import Avatar from '../avatar/avatar.svelte';
  import { motionMs } from '../../motion';
  import CommandPalette from '../command/command-palette.svelte';
  import SidebarNav from './sidebar-nav.svelte';
  import { activeHref, type NavGroup } from './nav-types';
  import { uiLocale, uiText } from '../../i18n';

  // Page headers inside an app shell use the compact size.
  setContext('cset-app-shell', true);

  let {
    product,
    groups,
    pathname,
    user,
    labels,
    logoutAction,
    onNavigate,
    actions,
    children
  }: {
    product: string;
    groups: NavGroup[];
    pathname: string;
    user?: { name: string; detail?: string; avatarUrl?: string | null; href?: string };
    /** `close` names the drawer's close button; it defaults to the library locale. */
    labels: { search: string; menu: string; logout: string; empty: string; skip: string; close?: string };
    logoutAction?: string;
    /** Called by the command palette so the app can use its router. */
    onNavigate: (href: string) => void;
    actions?: Snippet;
    children: Snippet;
  } = $props();

  let menuOpen = $state(false);
  let paletteOpen = $state(false);
  const text = $derived(uiText($uiLocale));

  const items = $derived(groups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.label }))));
  const current = $derived(items.find((item) => item.href === activeHref(items, pathname)));
  const commands = $derived(
    groups.map((group) => ({
      title: group.label,
      items: group.items.map((item) => ({ id: item.href, label: item.label, onSelect: () => onNavigate(item.href) }))
    }))
  );
</script>

<a href="#content" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[90] focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">{labels.skip}</a>

{#snippet sidebar(close: () => void)}
  <button
    type="button"
    class="mb-3 flex h-7 w-full cursor-pointer items-center gap-2 rounded-md border border-border px-2 text-sm text-ink-muted hover:border-border-strong hover:text-ink pointer-coarse:h-10"
    onclick={() => {
      close();
      paletteOpen = true;
    }}
  >
    <Icon name="search" />
    <span class="truncate">{labels.search}</span>
    <kbd class="ml-auto font-mono text-[0.625rem]">Ctrl K</kbd>
  </button>
  <div class="min-h-0 flex-1 overflow-y-auto pb-4">
    <SidebarNav {groups} {pathname} onNavigate={close} />
  </div>
  {#if user}
    <div class="flex items-center gap-3 border-t border-border pt-3">
      <a href={user.href ?? '#'} class="flex min-w-0 flex-1 items-center gap-3 rounded-lg no-underline">
        <Avatar name={user.name} src={user.avatarUrl} size="sm" />
        <span class="min-w-0">
          <span class="block truncate text-sm font-medium text-ink">{user.name}</span>
          {#if user.detail}<span class="block truncate text-xs text-ink-muted">{user.detail}</span>{/if}
        </span>
      </a>
      {#if logoutAction}
        <form method="post" action={logoutAction}>
          <button type="submit" class="grid size-8 cursor-pointer place-items-center rounded-md text-ink-muted hover:bg-ink/[0.05] hover:text-danger" aria-label={labels.logout} title={labels.logout}>
            <Icon name="logout" />
          </button>
        </form>
      {/if}
    </div>
  {/if}
{/snippet}

<div class="min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
  <aside class="sticky top-0 hidden h-dvh flex-col px-2 pt-3 pb-2 lg:flex">
    <a href="/" class="mb-3 flex items-center gap-2 px-2 no-underline">
      <Logo size={1.1} />
      <span class="border-l border-border-strong pl-2 text-xs text-ink-muted">{product}</span>
    </a>
    {@render sidebar(() => {})}
  </aside>

  <!-- On wide screens the content sits in an inset panel beside the navigation. -->
  <div class="flex min-w-0 flex-col lg:py-2 lg:pr-2">
    <div class="flex min-h-dvh flex-1 flex-col bg-surface lg:min-h-[calc(100dvh-1rem)] lg:rounded-panel lg:border lg:border-border">
      <header class="sticky top-0 z-30 flex h-12 items-center gap-3 border-b border-border bg-surface/90 px-3 backdrop-blur-md sm:px-4 lg:rounded-t-xl lg:px-5">
        <button type="button" class="grid size-9 cursor-pointer place-items-center rounded-md hover:bg-surface-muted lg:hidden" onclick={() => (menuOpen = true)} aria-label={labels.menu}>
          <Icon name="menu" />
        </button>
        <a href="/" class="no-underline lg:hidden" aria-label={product}><Logo size={1.1} /></a>
        <p class="hidden min-w-0 items-center gap-1.5 text-sm text-ink-muted sm:flex">
          {#if current}
            <span class="truncate">{current.group}</span>
            <Icon name="chevron-right" size={0.875} class="opacity-50" />
            <span class="truncate font-medium text-ink">{current.label}</span>
          {/if}
        </p>
        <div class="ml-auto flex items-center gap-1.5">{@render actions?.()}</div>
      </header>

      <main id="content" class="min-w-0 flex-1 px-4 py-5 lg:px-6">
        {#key pathname}
          <div class="mx-auto w-full max-w-[90rem]" in:fly={{ y: 6, duration: motionMs(180), easing: cubicOut }}>
            {@render children()}
          </div>
        {/key}
      </main>
    </div>
  </div>
</div>

<Sheet bind:open={menuOpen} side="left" size="sm" title={product} closeLabel={labels.close ?? text.close}>
  <div class="flex h-[calc(100dvh-7rem)] flex-col">
    {@render sidebar(() => (menuOpen = false))}
  </div>
</Sheet>

<CommandPalette bind:open={paletteOpen} groups={commands} placeholder={labels.search} emptyText={labels.empty} />
