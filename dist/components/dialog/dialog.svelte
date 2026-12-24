<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';

  let {
    open = $bindable(false),
    onOpenChange,
    title = '',
    description = '',
    size = 'md',
    closeLabel = 'Đóng',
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
    closeLabel?: string;
    trigger?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  } = $props();

  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl', full: 'max-w-[95vw] min-h-[90dvh]' };
</script>

{#snippet closeButton()}
  <Dialog.Close
    class="ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink"
    aria-label={closeLabel}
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
      class="dialog-panel surface-card fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto p-5 shadow-float outline-none sm:p-6 {widths[size]}"
    >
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

      <div class="space-y-4">{@render children?.()}</div>

      {#if footer}
        <div class="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">{@render footer()}</div>
      {/if}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
