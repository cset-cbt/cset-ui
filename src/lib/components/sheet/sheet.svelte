<script lang="ts">
  import { Dialog } from 'bits-ui';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';

  export let open: boolean = false;
  export let onOpenChange: ((open: boolean) => void) | undefined = undefined;
  export let side: 'right' | 'left' | 'bottom' | 'top' = 'right';
  export let title: string = '';
  export let description: string = '';

  $: sideStyles = (() => {
    switch (side) {
      case 'left':
        return {
          wrapper: 'fixed inset-y-0 left-0 z-50 h-full w-full max-w-md border-r border-border',
          flyParams: { x: -320, duration: 220, easing: cubicOut }
        };
      case 'bottom':
        return {
          wrapper: 'fixed inset-x-0 bottom-0 z-50 max-h-[85vh] w-full border-t border-border rounded-t-2xl',
          flyParams: { y: 320, duration: 220, easing: cubicOut }
        };
      case 'top':
        return {
          wrapper: 'fixed inset-x-0 top-0 z-50 max-h-[85vh] w-full border-b border-border rounded-b-2xl',
          flyParams: { y: -320, duration: 220, easing: cubicOut }
        };
      case 'right':
      default:
        return {
          wrapper: 'fixed inset-y-0 right-0 z-50 h-full w-full max-w-md border-l border-border',
          flyParams: { x: 320, duration: 220, easing: cubicOut }
        };
    }
  })();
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
        <div>
          {#if title || $$slots.header}
            <div class="flex items-start justify-between border-b border-border pb-3 mb-4">
              <div>
                {#if title}
                  <Dialog.Title class="text-lg font-bold tracking-tight text-ink">
                    {title}
                  </Dialog.Title>
                {/if}
                {#if description}
                  <Dialog.Description class="mt-1 font-sans text-xs text-ink-muted leading-relaxed">
                    {description}
                  </Dialog.Description>
                {/if}
                <slot name="header" />
              </div>

              <Dialog.Close
                class="grid h-7 w-7 place-items-center rounded text-ink-muted hover:bg-surface-muted hover:text-ink text-sm font-bold font-mono transition-colors"
                aria-label="Đóng bảng điều khiển"
              >
                &times;
              </Dialog.Close>
            </div>
          {/if}

          <div class="space-y-4">
            <slot />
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
