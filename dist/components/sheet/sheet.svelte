<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';

  let {
    open = $bindable(false),
    onOpenChange,
    side = 'right',
    size = 'md',
    title = '',
    description = '',
    closeLabel = 'Đóng',
    trigger,
    header,
    footer,
    children
  }: {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: 'right' | 'left' | 'bottom' | 'top';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    title?: string;
    description?: string;
    closeLabel?: string;
    trigger?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  } = $props();

          wrapper: 'fixed inset-y-0 left-0 z-50 h-full w-full max-w-md border-r border-border',
          flyParams: { x: -320, duration: 220, easing: cubicOut }
          wrapper: 'fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full border-t border-border rounded-t-2xl',
          flyParams: { y: 320, duration: 220, easing: cubicOut }
          wrapper: 'fixed inset-x-0 top-0 z-50 max-h-[85vh] w-full border-b border-border rounded-b-2xl',
          flyParams: { y: -320, duration: 220, easing: cubicOut }
          wrapper: 'fixed inset-y-0 right-0 z-50 h-full w-full max-w-md border-l border-border',
          flyParams: { x: 320, duration: 220, easing: cubicOut }
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-xl', xl: 'max-w-2xl' };
  const placements = {
    right: 'inset-y-0 right-0 h-dvh w-full border-l',
    left: 'inset-y-0 left-0 h-dvh w-full border-r',
    bottom: 'inset-x-0 bottom-0 max-h-[85dvh] w-full rounded-t-2xl border-t',
    top: 'inset-x-0 top-0 max-h-[85dvh] w-full rounded-b-2xl border-b'
  };
  const width = $derived(side === 'left' || side === 'right' ? widths[size] : '');
</script>

<Dialog.Root bind:open {onOpenChange}>
  {#if trigger}
    <Dialog.Trigger class="outline-none">{@render trigger()}</Dialog.Trigger>
  {/if}

  <Dialog.Portal>
    <Dialog.Overlay class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
    <Dialog.Content class="{sideStyles.wrapper} bg-surface/98 p-6 shadow-2xl backdrop-blur-xl outline-none overflow-y-auto flex flex-col justify-between">
      <div
        class="w-full h-full flex flex-col justify-between"
        transition:fly={sideStyles.flyParams}
      >
    <Dialog.Overlay class="overlay-layer fixed inset-0 z-50" />
    <Dialog.Content
      class="sheet-{side} fixed z-50 flex flex-col overflow-y-auto border-border bg-surface shadow-float outline-none {placements[side]} {width}"
    >
      {#if title || header}
        <div class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-surface px-5 py-4 sm:px-6">
          <div class="min-w-0">
            {#if title}
              <Dialog.Title class="text-lg font-semibold tracking-tight text-ink">{title}</Dialog.Title>
            {/if}
            {#if description}
              <Dialog.Description class="mt-0.5 text-sm leading-relaxed text-ink-muted">{description}</Dialog.Description>
            {/if}
            {@render header?.()}
          </div>
          <Dialog.Close
            class="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink"
            aria-label={closeLabel}
          >
            <Icon name="close" />
          </Dialog.Close>
        </div>
      {/if}

      <div class="flex-1 space-y-4 px-5 py-5 sm:px-6">{@render children?.()}</div>

      {#if footer}
        <div class="sticky bottom-0 flex items-center justify-end gap-2 border-t border-border bg-surface px-5 py-4 sm:px-6">
          {@render footer()}
        </div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
