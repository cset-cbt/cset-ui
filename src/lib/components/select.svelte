<script module lang="ts">
  import type { IconName } from './icon/icons';

  export type SelectOption = {
    value: string;
    label: string;
    color?: string;
    /** Leading icon, and a class that colours it. */
    icon?: IconName;
    iconClass?: string;
    disabled?: boolean;
  };
</script>

<script lang="ts">
  import { Select } from 'bits-ui';
  import Icon from './icon/icon.svelte';
  import { uiLocale, uiText } from '../i18n';

  let {
    label = '',
    items = [],
    value = $bindable(''),
    placeholder,
    name,
    disabled = false,
    required = false,
    size = 'field',
    error,
    hint,
    onValueChange,
    class: className = ''
  }: {
    label?: string;
    items?: SelectOption[];
    value?: string;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    size?: 'sm' | 'md' | 'field';
    /** Validation message. Announced with the trigger and shown in danger colour. */
    error?: string;
    /** Help text, announced with the trigger. Replaced by `error` when both are set. */
    hint?: string;
    onValueChange?: (value: string) => void;
    class?: string;
  } = $props();

  const text = $derived(uiText($uiLocale));
  const placeholderText = $derived(placeholder ?? text.choose);
  const selected = $derived(items.find((item) => item.value === value));
  const uid = $props.id();
  const labelId = `select-label-${uid}`;
  const messageId = `select-message-${uid}`;
  const message = $derived(error || hint);
</script>

<div class="field relative w-full {className}">
  {#if label}
    <span id={labelId} class="field-label">{label}</span>
  {/if}
  {#if name}
    <input type="hidden" {name} {value} />
  {/if}

  <Select.Root
    type="single"
    bind:value
    {disabled}
    onValueChange={(next) => onValueChange?.(next)}
  >
    <Select.Trigger
      class="select-trigger w-full {size === 'sm' ? 'select-trigger--sm' : ''}"
      aria-labelledby={label ? labelId : undefined}
      aria-label={label ? undefined : placeholderText}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={message ? messageId : undefined}
    >
      <span class="flex min-w-0 items-center gap-2">
        {#if selected?.color}
          <span class="size-2 shrink-0 rounded-full" style="background-color: {selected.color}"></span>
        {/if}
        {#if selected?.icon}<Icon name={selected.icon} class={selected.iconClass} />{/if}
        <span class="truncate {selected ? '' : 'text-ink-muted'}">{selected?.label ?? placeholderText}</span>
      </span>
      <Icon name="chevron-down" class="text-ink-muted" />
    </Select.Trigger>

    <Select.Portal>
      <Select.Content sideOffset={4} class="float-layer z-[60] min-w-[var(--bits-select-anchor-width)] p-1">
        <Select.Viewport class="max-h-64 overflow-y-auto">
          {#each items as item (item.value)}
            <Select.Item
              value={item.value}
              label={item.label}
              disabled={item.disabled}
              class="flex cursor-pointer items-center justify-between gap-3 rounded-control px-2.5 py-2 text-sm text-ink outline-none select-none data-[disabled]:opacity-45 data-[highlighted]:bg-surface-muted data-[selected]:text-accent"
            >
              <span class="flex min-w-0 items-center gap-2">
                {#if item.color}
                  <span class="size-2 shrink-0 rounded-full" style="background-color: {item.color}"></span>
                {/if}
                {#if item.icon}<Icon name={item.icon} class={item.iconClass} />{/if}
                <span class="truncate">{item.label}</span>
              </span>
              {#if item.value === value}<Icon name="check" class="text-accent" />{/if}
            </Select.Item>
          {/each}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
  {#if message}
    <p id={messageId} class="text-xs {error ? 'text-danger' : 'text-ink-muted'}">{message}</p>
  {/if}
</div>
