<script lang="ts">
  import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';

  type Props = {
    label: string;
    value?: string | number | null;
    /** Renders a textarea. Four rows unless `rows` is given. */
    multiline?: boolean;
    rows?: number;
    hint?: string;
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'value' | 'class' | 'id'> &
    Omit<HTMLTextareaAttributes, 'value' | 'class' | 'id'>;

  const uid = $props.id();
  let {
    label,
    value = $bindable(),
    multiline = false,
    rows = 4,
    hint,
    error,
    id = `field-${uid}`,
    class: className = '',
    ...rest
  }: Props = $props();

  // Hint or error text is announced with the control, not only shown beside it.
  const messageId = $derived(error || hint ? `${id}-message` : undefined);
</script>

<div class="field {className}">
  <label class="field-label" for={id}>{label}</label>
  {#if multiline}
    <textarea {id} {rows} bind:value aria-invalid={error ? true : undefined} aria-describedby={messageId} {...rest}></textarea>
  {:else}
    <input {id} bind:value aria-invalid={error ? true : undefined} aria-describedby={messageId} {...rest} />
  {/if}
  {#if error}
    <p id={messageId} class="text-xs text-danger">{error}</p>
  {:else if hint}
    <p id={messageId} class="text-xs text-ink-muted">{hint}</p>
  {/if}
</div>
