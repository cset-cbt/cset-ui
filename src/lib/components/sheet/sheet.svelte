<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let {
    open = $bindable(false),
    onOpenChange,
    side = 'right',
    size = 'md',
    title = '',
    description = '',
    closeLabel,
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

  const text = $derived(uiText($uiLocale));
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-xl', xl: 'max-w-2xl' };
  const placements = {
    right: 'inset-y-0 right-0 h-dvh w-full border-l',
    left: 'inset-y-0 left-0 h-dvh w-full border-r',
    bottom: 'inset-x-0 bottom-0 max-h-[85dvh] w-full rounded-t-2xl border-t',
    top: 'inset-x-0 top-0 max-h-[85dvh] w-full rounded-b-2xl border-b'
  };
  const width = $derived(side === 'left' || side === 'right' ? widths[size] : '');
</script>

{#snippet closeButton()}
  <Dialog.Close
    class="ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-control text-ink-muted hover:bg-surface-muted hover:text-ink"
    aria-label={closeLabel ?? text.close}
  >
    <Icon name="close" />
  </Dialog.Close>
{/snippet}

<Dialog.Root bind:open {onOpenChange}>
  {#if trigger}
    <Dialog.Trigger>{@render trigger()}</Dialog.Trigger>
  {/if}

  <Dialog.Portal>
    <Dialog.Overlay class="overlay-layer fixed inset-0 z-50" />
    <Dialog.Content
      class="sheet-{side} fixed z-50 flex flex-col overflow-y-auto border-border bg-surface shadow-float outline-none {placements[side]} {width}"
    >
      <div class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-surface px-5 py-4 sm:px-6">
        {#if title || description || header}
          <div class="min-w-0">
            {#if title}
              <Dialog.Title class="text-lg font-semibold tracking-tight text-ink">{title}</Dialog.Title>
            {/if}
            {#if description}
              <Dialog.Description class="mt-0.5 text-sm leading-relaxed text-ink-muted">{description}</Dialog.Description>
            {/if}
            {@render header?.()}
          </div>
        {/if}
        {@render closeButton()}
      </div>

      <div class="flex-1 space-y-4 px-5 py-5 sm:px-6">{@render children?.()}</div>

      {#if footer}
        <div class="sticky bottom-0 flex flex-wrap items-center justify-end gap-2 border-t border-border bg-surface px-5 py-4 sm:px-6">
          {@render footer()}
        </div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
