<script lang="ts">
  import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';

  type Props = {
    label: string;
    value?: string | number | null;
    multiline?: boolean;
    hint?: string;
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'value' | 'class' | 'id'> &
    Omit<HTMLTextareaAttributes, 'value' | 'class' | 'id'>;

  const uid = $props.id();
  let { label, value = $bindable(), multiline = false, hint, error, id = `field-${uid}`, class: className = '', ...rest }: Props = $props();

  // Hint or error text is announced with the control, not only shown beside it.
  const messageId = $derived(error || hint ? `${id}-message` : undefined);
</script>

<div class="field {className}">
  <label class="field-label" for={id}>{label}</label>
  {#if multiline}
    <textarea {id} bind:value aria-invalid={error ? true : undefined} aria-describedby={messageId} {...rest}></textarea>
  {:else}
    <input {id} bind:value aria-invalid={error ? true : undefined} aria-describedby={messageId} {...rest} />
  {/if}
  {#if error}
    <p id={messageId} class="text-xs text-danger">{error}</p>
  {:else if hint}
    <p id={messageId} class="text-xs text-ink-muted">{hint}</p>
  {/if}
</div>
