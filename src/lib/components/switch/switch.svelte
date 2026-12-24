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
    class="inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-border-strong p-0.5 data-[state=checked]:bg-accent-solid disabled:cursor-not-allowed disabled:opacity-50"
  >
    <Switch.Thumb class="size-5 rounded-full bg-white shadow-sm transition-transform duration-200 data-[state=checked]:translate-x-5" />
  </Switch.Root>
  {#if label || description}
    <div>
      {#if label}<p class="text-sm font-medium text-ink">{label}</p>{/if}
      {#if description}<p id={descriptionId} class="text-[0.8125rem] leading-relaxed text-ink-muted">{description}</p>{/if}
    </div>
  {/if}
</div>
