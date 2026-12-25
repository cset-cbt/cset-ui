<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let {
    open = $bindable(false),
    onOpenChange,
    title = '',
    description = '',
    size = 'md',
    dismissible = true,
    closeLabel,
    trigger,
    header,
    footer,
    children
  }: {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: string;
    description?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    /** When false, an outside click and Escape do not close the dialog. The close button still does. */
    dismissible?: boolean;
    closeLabel?: string;
    trigger?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  } = $props();

  const text = $derived(uiText($uiLocale));
  const widths = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-lg',
    lg: 'sm:max-w-2xl',
    xl: 'sm:max-w-4xl',
    full: 'min-h-[92dvh] sm:min-h-[90dvh] sm:max-w-[95vw]'
  };
  // A bottom sheet on phones, a centred panel from 40rem up.
  const panel =
    'dialog-panel surface-card fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-b-none shadow-float outline-none sm:inset-x-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-b-panel';
</script>

<Dialog.Root bind:open {onOpenChange}>
  {#if trigger}
    <Dialog.Trigger>{@render trigger()}</Dialog.Trigger>
  {/if}

  <Dialog.Portal>
    <Dialog.Overlay class="overlay-layer fixed inset-0 z-50" />
    <Dialog.Content
      class="{panel} {widths[size]}"
      onEscapeKeydown={(event) => {
        if (!dismissible) event.preventDefault();
      }}
      onInteractOutside={(event) => {
        if (!dismissible) event.preventDefault();
      }}
    >
      <!-- Header and footer stay pinned; only the body scrolls, so a save error and its button stay in view. -->
      <div class="relative shrink-0 px-5 pt-4 pb-3">
        {#if title || description || header}
          <div class="min-w-0 pr-10">
            {#if title}
              <Dialog.Title class="text-[0.9375rem] leading-6 font-semibold tracking-tight text-ink">{title}</Dialog.Title>
            {/if}
            {#if description}
              <Dialog.Description class="mt-0.5 text-sm leading-normal text-ink-muted">{description}</Dialog.Description>
            {/if}
            {@render header?.()}
          </div>
        {/if}
        <Dialog.Close
          class="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-control text-ink-muted hover:bg-surface-muted hover:text-ink pointer-coarse:size-10"
          aria-label={closeLabel ?? text.close}
        >
          <Icon name="close" size={0.875} />
        </Dialog.Close>
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
        <div class="space-y-4 pt-1 pb-5 empty:hidden">{@render children?.()}</div>
      </div>

      {#if footer}
        <div class="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border bg-surface-muted/50 px-5 py-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))] max-sm:[&>a]:flex-1 max-sm:[&>button]:flex-1">
          {@render footer()}
        </div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
