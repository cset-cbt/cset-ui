<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import { activeHref, type NavGroup } from './nav-types';

  let { groups, pathname, onNavigate }: { groups: NavGroup[]; pathname: string; onNavigate?: () => void } = $props();

  const current = $derived(activeHref(groups.flatMap((group) => group.items), pathname));
  let container = $state<HTMLElement>();
  let marker = $state<{ top: number; height: number } | null>(null);

  // One highlight slides between entries instead of each entry blinking on its own.
  $effect(() => {
    void current;
    void groups;
    tick().then(() => {
      const link = container?.querySelector<HTMLElement>('[aria-current="page"]');
      marker = link ? { top: link.offsetTop, height: link.offsetHeight } : null;
    });
  });
</script>

<nav bind:this={container} class="relative flex flex-col gap-5">
  {#if marker}
    <span class="nav-marker" style="transform: translateY({marker.top}px); height: {marker.height}px" aria-hidden="true"></span>
  {/if}
  {#each groups as group (group.label)}
    <div class="flex flex-col gap-0.5">
      <p class="px-3 pb-1 text-[0.6875rem] font-medium text-ink-muted">{group.label}</p>
      {#each group.items as item (item.href)}
        {@const active = item.href === current}
        <a
          href={item.href}
          aria-current={active ? 'page' : undefined}
          onclick={onNavigate}
          class="relative flex h-9 items-center gap-3 rounded-lg px-3 text-sm no-underline {active
            ? 'font-semibold text-ink'
            : 'font-medium text-ink-muted hover:bg-surface-muted/70 hover:text-ink'}"
        >
          <Icon name={item.icon} size={1.0625} class={active ? 'text-accent' : ''} />
          <span class="truncate">{item.label}</span>
          {#if item.badge}
            <span class="ml-auto rounded-md bg-accent/12 px-1.5 font-mono text-[0.6875rem] text-accent">{item.badge}</span>
          {/if}
        </a>
      {/each}
    </div>
  {/each}
</nav>

<style>
  @layer theme, base, components, utilities;

  @layer components {
    .nav-marker {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      border-radius: 0.5rem;
      background: color-mix(in srgb, var(--ui-accent) 10%, transparent);
      transition:
        transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
        height 200ms ease;
      pointer-events: none;
    }
    .nav-marker::before {
      content: '';
      position: absolute;
      left: -0.75rem;
      top: 0.5rem;
      bottom: 0.5rem;
      width: 0.1875rem;
      border-radius: 0 999px 999px 0;
      background: var(--ui-accent);
      box-shadow: 0 0 0.75rem var(--ui-accent);
    }
  }
</style>
