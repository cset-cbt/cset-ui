<script lang="ts">
  import { Checkbox } from 'bits-ui';
  import Icon from '../icon/icon.svelte';

  let {
    checked = $bindable(false),
    name,
    label = '',
    disabled = false,
    error,
    hint,
    onCheckedChange,
    class: className = ''
  }: {
    checked?: boolean;
    name?: string;
    label?: string;
    disabled?: boolean;
    /** Validation message. Announced with the checkbox and shown in danger colour. */
    error?: string;
    /** Help text, announced with the checkbox. Replaced by `error` when both are set. */
    hint?: string;
    onCheckedChange?: (checked: boolean) => void;
    class?: string;
  } = $props();

  const uid = $props.id();
  const messageId = `checkbox-message-${uid}`;
  const message = $derived(error || hint);
</script>

<div class="inline-flex flex-col gap-1 {className}">
  <label class="inline-flex cursor-pointer items-center gap-2.5 select-none {disabled ? 'cursor-not-allowed opacity-50' : ''}">
    {#if name}<input type="hidden" {name} value={checked ? 'true' : 'false'} />{/if}
    <Checkbox.Root
      aria-label={label || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={message ? messageId : undefined}
      bind:checked
      {disabled}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      class="grid size-[1.125rem] shrink-0 cursor-pointer place-items-center rounded-[0.3125rem] border border-border-strong bg-surface text-on-accent-solid data-[state=checked]:border-accent-solid data-[state=checked]:bg-accent-solid disabled:cursor-not-allowed"
    >
      {#if checked}<Icon name="check" size={0.75} />{/if}
    </Checkbox.Root>
    {#if label}<span class="text-sm text-ink">{label}</span>{/if}
  </label>
  {#if message}
    <p id={messageId} class="pl-7 text-xs {error ? 'text-danger' : 'text-ink-muted'}">{message}</p>
  {/if}
</div>
