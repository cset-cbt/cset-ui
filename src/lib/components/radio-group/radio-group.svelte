<script module lang="ts">
  export interface RadioItem {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { RadioGroup } from 'bits-ui';

  let {
    value = $bindable(''),
    items = [],
    name,
    label = '',
    error,
    hint,
    onValueChange,
    class: className = ''
  }: {
    value?: string;
    items?: RadioItem[];
    name?: string;
    label?: string;
    /** Validation message. Announced with the group and shown in danger colour. */
    error?: string;
    /** Help text, announced with the group. Replaced by `error` when both are set. */
    hint?: string;
    onValueChange?: (value: string) => void;
    class?: string;
  } = $props();

  const uid = $props.id();
  const messageId = `radio-message-${uid}`;
  const message = $derived(error || hint);
</script>

{#if name}<input type="hidden" {name} {value} />{/if}

<RadioGroup.Root
  bind:value
  aria-label={label || undefined}
  aria-invalid={error ? true : undefined}
  aria-describedby={message ? messageId : undefined}
  onValueChange={(next) => onValueChange?.(next)}
  class="space-y-2 {className}"
>
  {#each items as item (item.value)}
    <label
      class="flex cursor-pointer items-start gap-3 rounded-[0.625rem] border p-3 select-none {value === item.value
        ? 'border-accent bg-accent/6'
        : 'border-border bg-surface hover:border-border-strong'} {item.disabled ? 'cursor-not-allowed opacity-50' : ''}"
    >
      <RadioGroup.Item value={item.value} disabled={item.disabled} class="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-border-strong data-[state=checked]:border-accent">
        {#if value === item.value}<span class="size-2 rounded-full bg-accent"></span>{/if}
      </RadioGroup.Item>
      <span>
        <span class="block text-sm font-medium text-ink">{item.label}</span>
        {#if item.description}<span class="block text-[0.8125rem] leading-relaxed text-ink-muted">{item.description}</span>{/if}
      </span>
    </label>
  {/each}
</RadioGroup.Root>
{#if message}
  <p id={messageId} class="mt-2 text-xs {error ? 'text-danger' : 'text-ink-muted'}">{message}</p>
{/if}
