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
  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl', full: 'max-w-[95vw] min-h-[90dvh]' };
</script>

{#snippet closeButton()}
  <Dialog.Close
    class="ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink"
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
      class="dialog-panel surface-card fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden shadow-float outline-none {widths[size]}"
      onEscapeKeydown={(event) => {
        if (!dismissible) event.preventDefault();
      }}
      onInteractOutside={(event) => {
        if (!dismissible) event.preventDefault();
      }}
    >
      <!-- Header and footer stay pinned; only the body scrolls, so a save error and its button stay in view. -->
      <div class="shrink-0 px-5 pt-5 sm:px-6 sm:pt-6">
        <div class="mb-5 flex items-start justify-between gap-4">
          {#if title || description || header}
            <div class="min-w-0">
              {#if title}
                <Dialog.Title class="text-lg font-semibold tracking-tight text-ink sm:text-xl">{title}</Dialog.Title>
              {/if}
              {#if description}
                <Dialog.Description class="mt-1 text-sm leading-relaxed text-ink-muted">{description}</Dialog.Description>
              {/if}
              {@render header?.()}
            </div>
          {/if}
          {@render closeButton()}
        </div>
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6">
        <div class="space-y-4 pb-6">{@render children?.()}</div>
      </div>

      {#if footer}
        <div class="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border px-5 py-4 sm:px-6">{@render footer()}</div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
