<script lang="ts">
  import Icon from '../icon/icon.svelte';
  import { activeHref, type NavGroup } from './nav-types';

  let { groups, pathname, onNavigate }: { groups: NavGroup[]; pathname: string; onNavigate?: () => void } = $props();

  const current = $derived(activeHref(groups.flatMap((group) => group.items), pathname));
</script>

<nav class="flex flex-col gap-4">
  {#each groups as group (group.label)}
    <div class="flex flex-col gap-px">
      <p class="px-2 pb-1 text-xs font-medium text-ink-muted">{group.label}</p>
      {#each group.items as item (item.href)}
        {@const active = item.href === current}
        <a
          href={item.href}
          aria-current={active ? 'page' : undefined}
          onclick={onNavigate}
          class="flex h-7 items-center gap-2.5 rounded-md px-2 text-sm font-medium no-underline pointer-coarse:h-10 {active
            ? 'bg-ink/[0.07] text-ink'
            : 'text-ink-muted hover:bg-ink/[0.04] hover:text-ink'}"
        >
          <Icon name={item.icon} size={0.9375} />
          <span class="truncate">{item.label}</span>
          {#if item.badge}
            <span class="ml-auto text-xs tabular-nums text-ink-muted">{item.badge}</span>
          {/if}
        </a>
      {/each}
    </div>
  {/each}
</nav>
