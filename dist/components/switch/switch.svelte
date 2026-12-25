<script lang="ts">
  import { Switch } from 'bits-ui';

  let {
    checked = $bindable(false),
    name,
    label = '',
    description = '',
    disabled = false,
    onCheckedChange,
    class: className = ''
  }: {
    checked?: boolean;
    name?: string;
    label?: string;
    description?: string;
    disabled?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    class?: string;
  } = $props();

  const uid = $props.id();
  const descriptionId = `switch-description-${uid}`;
</script>

<div class="inline-flex items-start gap-3 select-none {className}">
  {#if name}<input type="hidden" {name} value={checked ? 'true' : 'false'} />{/if}
  <Switch.Root
    bind:checked
    {disabled}
    onCheckedChange={(next) => onCheckedChange?.(next)}
    aria-label={label || undefined}
    aria-describedby={description ? descriptionId : undefined}
    class="ui-switch"
  >
    <Switch.Thumb class="ui-switch-knob block">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8.3l2.7 2.7L12 5.6" /></svg>
    </Switch.Thumb>
  </Switch.Root>
  {#if label || description}
    <div class="ui-switch-text text-sm">
      {#if label}<p class="text-sm font-medium text-ink">{label}</p>{/if}
      {#if description}<p id={descriptionId} class="text-[0.8125rem] leading-relaxed text-ink-muted">{description}</p>{/if}
    </div>
  {/if}
</div>
