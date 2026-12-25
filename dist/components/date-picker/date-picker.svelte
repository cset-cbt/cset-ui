<script lang="ts">
  import { Popover } from 'bits-ui';
  import Icon from '../icon/icon.svelte';
  import { isoDate, monthCells } from './month-grid';
  import { uiLocale, uiText } from '../../i18n';

  let {
    value = $bindable(''),
    label = '',
    name = '',
    placeholder,
    disabled = false,
    locale = 'vi-VN',
    todayLabel,
    previousLabel,
    nextLabel,
    onValueChange
  }: {
    value?: string;
    label?: string;
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    locale?: string;
    todayLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    onValueChange?: (value: string) => void;
  } = $props();

  let open = $state(false);
  const uid = $props.id();
  const labelId = `date-picker-label-${uid}`;
  const text = $derived(uiText($uiLocale));
  const placeholderText = $derived(placeholder ?? text.chooseDate);
  // Follows the selected value until the member pages to another month.
  let view = $derived.by(() => {
    const date = value ? new Date(`${value}T00:00:00`) : new Date();
    return { year: date.getFullYear(), month: date.getMonth() };
  });

  const title = $derived(new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(view.year, view.month, 1)));
  const weekdays = $derived(
    Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(new Date(2024, 0, 1 + i)))
  );
  const display = $derived(value ? new Intl.DateTimeFormat(locale).format(new Date(`${value}T00:00:00`)) : '');
  const fullDateFormat = $derived(new Intl.DateTimeFormat(locale, { dateStyle: 'full' }));

  function shift(delta: number) {
    const date = new Date(view.year, view.month + delta, 1);
    view = { year: date.getFullYear(), month: date.getMonth() };
  }

  function pick(next: string) {
    value = next;
    open = false;
    onValueChange?.(next);
  }
</script>

<div class="field w-full">
  {#if label}<span id={labelId} class="field-label">{label}</span>{/if}
  {#if name}<input type="hidden" {name} {value} />{/if}
  <Popover.Root bind:open>
    <Popover.Trigger
      class="select-trigger w-full"
      {disabled}
      aria-labelledby={label ? labelId : undefined}
      aria-label={label ? undefined : placeholderText}
    >
      <span class={display ? '' : 'text-ink-muted'}>{display || placeholderText}</span>
      <Icon name="calendar" class="text-ink-muted" />
    </Popover.Trigger>
    <Popover.Portal>
      <Popover.Content sideOffset={4} align="start" class="float-layer z-[60] w-72 p-3 outline-none">
        <div class="mb-2 flex items-center justify-between">
          <button type="button" class="grid size-8 cursor-pointer place-items-center rounded-control hover:bg-surface-muted" onclick={() => shift(-1)} aria-label={previousLabel ?? text.previousMonth}><Icon name="chevron-left" /></button>
          <span class="text-sm font-semibold capitalize">{title}</span>
          <button type="button" class="grid size-8 cursor-pointer place-items-center rounded-control hover:bg-surface-muted" onclick={() => shift(1)} aria-label={nextLabel ?? text.nextMonth}><Icon name="chevron-right" /></button>
        </div>
        <div class="grid grid-cols-7 gap-0.5 text-center text-[0.8125rem]">
          {#each weekdays as weekday, index (index)}<span class="py-1 text-[0.6875rem] font-medium text-ink-muted">{weekday}</span>{/each}
          {#each monthCells(view.year, view.month) as day, index (index)}
            {#if day === null}
              <span></span>
            {:else}
              {@const iso = isoDate(view.year, view.month, day)}
              <button
                type="button"
                class="h-8 cursor-pointer rounded-control {iso === value ? 'bg-accent-solid font-semibold text-on-accent-solid' : 'hover:bg-surface-muted'}"
                aria-label={fullDateFormat.format(new Date(`${iso}T00:00:00`))}
                aria-pressed={iso === value}
                onclick={() => pick(iso)}
              >
                {day}
              </button>
            {/if}
          {/each}
        </div>
        <button type="button" class="mt-2 cursor-pointer text-[0.8125rem] font-medium text-accent hover:underline" onclick={() => pick(isoDate(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()))}>{todayLabel ?? text.today}</button>
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
</div>
