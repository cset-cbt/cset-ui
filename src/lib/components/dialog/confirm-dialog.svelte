<script lang="ts">
  import type { Snippet } from 'svelte';
  import Dialog from './dialog.svelte';
  import Button from '../button.svelte';

  let {
    open = $bindable(false),
    title = 'Xác nhận hành động',
    description = 'Thao tác này không thể hoàn tác.',
    confirmText = 'Xác nhận',
    cancelText = 'Hủy bỏ',
    variant = 'danger',
    size = 'sm',
    onConfirm,
    onCancel,
    children
  }: {
    open?: boolean;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary';
    size?: 'sm' | 'md' | 'lg';
    onConfirm?: () => void;
    onCancel?: () => void;
    children?: Snippet;
  } = $props();

  function close(callback: (() => void) | undefined) {
    open = false;
    callback?.();
  }
</script>

<Dialog
  bind:open
  {title}
  {description}
  {size}
  closeLabel={cancelText}
  onOpenChange={(next) => {
    // Esc, the close button and the overlay dismiss without a button; treat that as cancel.
    if (!next) onCancel?.();
  }}
>
  {#if children}
    <div class="text-sm leading-relaxed text-ink">{@render children()}</div>
  {/if}
  {#snippet footer()}
    <Button type="button" variant="secondary" onclick={() => close(onCancel)}>{cancelText}</Button>
    <Button type="button" {variant} onclick={() => close(onConfirm)}>{confirmText}</Button>
  {/snippet}
</Dialog>
