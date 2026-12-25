<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { SubmitFunction } from '@sveltejs/kit';
  import { enhance } from '$app/forms';
  import Dialog from './dialog.svelte';
  import Button from '../button.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let {
    open = $bindable(false),
    title,
    description,
    confirmText,
    cancelText,
    variant = 'danger',
    size = 'sm',
    action,
    fields = {},
    enhance: onSubmit,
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
    /** Form mode: the confirm button POSTs the form to this action instead of calling `onConfirm`. */
    action?: string;
    /** Hidden fields posted with the form in form mode. */
    fields?: Record<string, string>;
    /** Form mode hook, passed to SvelteKit's `enhance`. Its callback sees the result before the dialog closes. */
    enhance?: SubmitFunction;
    onConfirm?: () => void;
    onCancel?: () => void;
    children?: Snippet;
  } = $props();

  const uid = $props.id();
  const formId = `confirm-form-${uid}`;
  const text = $derived(uiText($uiLocale));
  let pending = $state(false);

  function close(callback: (() => void) | undefined) {
    open = false;
    callback?.();
  }

  // Form mode keeps the dialog open with a busy button; it closes only when the action succeeds.
  const submit: SubmitFunction = async (input) => {
    pending = true;
    const cancel = input.cancel;
    input.cancel = () => {
      pending = false;
      cancel();
    };
    const after = await onSubmit?.(input);
    return async (event) => {
      try {
        if (typeof after === 'function') await after(event);
        else await event.update();
      } finally {
        pending = false;
      }
      if (event.result.type === 'success' || event.result.type === 'redirect') open = false;
    };
  };
</script>

{#snippet hidden()}
  {#each Object.entries(fields) as [name, value] (name)}
    <input type="hidden" {name} {value} />
  {/each}
{/snippet}

<Dialog
  bind:open
  title={title ?? text.confirmTitle}
  description={description ?? text.confirmDescription}
  {size}
  dismissible={!pending}
  closeLabel={cancelText ?? text.cancel}
  onOpenChange={(next) => {
    // Esc, the close button and the overlay dismiss without a button; treat that as cancel.
    if (!next) onCancel?.();
  }}
>
  <!-- With body content the form wraps it, so its fields are posted too. Without any, the form
       sits in the footer and the body stays empty and takes no space. -->
  {#if action && children}
    <form id={formId} method="post" {action} class="contents" use:enhance={submit}>
      {@render hidden()}
      <div class="text-sm leading-relaxed text-ink">{@render children()}</div>
    </form>
  {:else if children}
    <div class="text-sm leading-relaxed text-ink">{@render children()}</div>
  {/if}
  {#snippet footer()}
    {#if action && !children}
      <form id={formId} method="post" {action} class="hidden" use:enhance={submit}>{@render hidden()}</form>
    {/if}
    <Button type="button" variant="secondary" disabled={pending} onclick={() => close(onCancel)}>{cancelText ?? text.cancel}</Button>
    {#if action}
      <Button type="submit" form={formId} {variant} loading={pending}>{confirmText ?? text.confirm}</Button>
    {:else}
      <Button type="button" {variant} onclick={() => close(onConfirm)}>{confirmText ?? text.confirm}</Button>
    {/if}
  {/snippet}
</Dialog>
