<script module lang="ts">
  export type SelectOption = {
    value: string;
    label: string;
    color?: string;
    disabled?: boolean;
  };
</script>

<script lang="ts">
  import { Select } from 'bits-ui';
  import Icon from './icon/icon.svelte';

  let {
    label = '',
    items = [],
    value = $bindable(''),
    placeholder = 'Chọn...',
    name,
    disabled = false,
    required = false,
    size = 'field',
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
    onValueChange?: (value: string) => void;
    class?: string;
  } = $props();

  const selected = $derived(items.find((item) => item.value === value));
  const uid = $props.id();
  const labelId = `select-label-${uid}`;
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
      aria-label={label ? undefined : placeholder}
      aria-required={required || undefined}
    >
      <span class="flex min-w-0 items-center gap-2">
        {#if selected?.color}
          <span class="size-2 shrink-0 rounded-full" style="background-color: {selected.color}"></span>
        {/if}
        <span class="truncate {selected ? '' : 'text-ink-muted'}">{selected?.label ?? placeholder}</span>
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
              class="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm text-ink outline-none select-none data-[disabled]:opacity-45 data-[highlighted]:bg-surface-muted data-[selected]:text-accent"
            >
              <span class="flex min-w-0 items-center gap-2">
                {#if item.color}
                  <span class="size-2 shrink-0 rounded-full" style="background-color: {item.color}"></span>
                {/if}
                <span class="truncate">{item.label}</span>
              </span>
              {#if item.value === value}<Icon name="check" class="text-accent" />{/if}
            </Select.Item>
          {/each}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
</div>
