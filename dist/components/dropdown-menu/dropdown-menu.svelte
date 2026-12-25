<script module lang="ts">
  import type { IconName } from '../icon/icons';

  export interface MenuItem {
    id: string;
    label: string;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    /** Leading icon, and a class that colours it. */
    icon?: IconName;
    iconClass?: string;
    /** Marks the current choice with a tick. */
    checked?: boolean;
    /** Makes the item a link. `external` opens it in a new tab. */
    href?: string;
    external?: boolean;
    /** Downloads the link under this file name. */
    download?: string;
    onSelect?: () => void;
  }
</script>

<script lang="ts">
  import { DropdownMenu } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';

  let {
    items = [],
    open = $bindable(false),
    side = 'bottom',
    align = 'end',
    sideOffset = 4,
    class: className = '',
    trigger,
    children
  }: {
    items?: (MenuItem | 'separator')[];
    open?: boolean;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<DropdownMenu.Root bind:open>
  <DropdownMenu.Trigger class="cursor-pointer rounded-control outline-none focus-visible:ring-2 focus-visible:ring-accent">
    {@render trigger?.()}
  </DropdownMenu.Trigger>

  <DropdownMenu.Portal>
    <DropdownMenu.Content {side} {align} {sideOffset} class="float-layer z-[60] min-w-48 p-1 outline-none {className}">
      {#each items as item, index (item === 'separator' ? `separator-${index}` : item.id)}
        {#if item === 'separator'}
          <DropdownMenu.Separator class="my-1 h-px bg-border" />
        {:else}
          {@const itemClass = `flex cursor-pointer items-center justify-between gap-6 rounded-md px-2 py-1.5 text-sm pointer-coarse:py-2.5 no-underline outline-none select-none data-[disabled]:opacity-45 data-[highlighted]:bg-surface-muted ${item.danger ? 'text-danger' : 'text-ink'}`}
          {#snippet body()}
            <span class="flex min-w-0 items-center gap-2.5">
              {#if item.icon}<Icon name={item.icon} class={item.iconClass} />{/if}
              <span class="truncate">{item.label}</span>
            </span>
            {#if item.checked}<Icon name="check" class="text-accent" />{/if}
            {#if item.shortcut}<kbd class="font-mono text-[0.6875rem] text-ink-muted">{item.shortcut}</kbd>{/if}
          {/snippet}
          {#if item.href}
            <DropdownMenu.Item disabled={item.disabled} onSelect={item.onSelect}>
              {#snippet child({ props })}
                <a
                  {...props}
                  class={itemClass}
                  href={item.href}
                  download={item.download}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {@render body()}
                </a>
              {/snippet}
            </DropdownMenu.Item>
          {:else}
            <DropdownMenu.Item disabled={item.disabled} onSelect={item.onSelect}>
              {#snippet child({ props })}
                <!-- Items that carry `checked` are choices, so screen readers hear which one is set. -->
                <div
                  {...props}
                  class={itemClass}
                  role={item.checked === undefined ? 'menuitem' : 'menuitemradio'}
                  aria-checked={item.checked}
                >
                  {@render body()}
                </div>
              {/snippet}
            </DropdownMenu.Item>
          {/if}
        {/if}
      {/each}
      {@render children?.()}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
