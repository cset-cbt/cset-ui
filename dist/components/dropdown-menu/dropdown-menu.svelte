<script module lang="ts">
  export interface MenuItem {
    id: string;
    label: string;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
  }
</script>

<script lang="ts">
  import { DropdownMenu } from 'bits-ui';
  import type { Snippet } from 'svelte';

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
          <DropdownMenu.Item
            disabled={item.disabled}
            onSelect={item.onSelect}
            class="flex cursor-pointer items-center justify-between gap-6 rounded-md px-2 py-1.5 text-sm pointer-coarse:py-2.5 outline-none select-none data-[disabled]:opacity-45 data-[highlighted]:bg-surface-muted {item.danger
              ? 'text-danger'
              : 'text-ink'}"
          >
            <span>{item.label}</span>
            {#if item.shortcut}<kbd class="font-mono text-[0.6875rem] text-ink-muted">{item.shortcut}</kbd>{/if}
          </DropdownMenu.Item>
        {/if}
      {/each}
      {@render children?.()}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
