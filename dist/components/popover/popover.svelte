<script lang="ts">
  import { Popover } from 'bits-ui';
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(false),
    onOpenChange,
    side = 'bottom',
    align = 'center',
    sideOffset = 6,
    class: className = '',
    trigger,
    children
  }: {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<Popover.Root bind:open {onOpenChange}>
  <Popover.Trigger class="outline-none">{@render trigger?.()}</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content {side} {align} {sideOffset} class="float-layer z-[60] p-3 outline-none {className}">
      {@render children?.()}
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
