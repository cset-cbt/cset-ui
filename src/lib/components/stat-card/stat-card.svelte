<script lang="ts">
  import Icon from '../icon/icon.svelte';
  import type { IconName } from '../icon/icons';

  let {
    label,
    value,
    detail,
    icon,
    href,
    class: className = ''
  }: { label: string; value: string | number; detail?: string; icon?: IconName; href?: string; class?: string } = $props();
</script>

<svelte:element this={href ? 'a' : 'div'} {href} class="surface-card block p-4 no-underline {href ? 'surface-card--interactive' : ''} {className}">
  <span class="flex items-center justify-between gap-2 text-[0.8125rem] font-medium text-ink-muted">
    {label}
    {#if icon}<Icon name={icon} class="text-accent" />{/if}
  </span>
  <!-- Mono digits for counts; words stay in the UI face, which covers Vietnamese. -->
  <span class="mt-2 block text-2xl font-semibold text-ink {typeof value === 'number' ? 'font-mono tabular-nums' : ''}">{value}</span>
  {#if detail}<span class="mt-0.5 block text-xs text-ink-muted">{detail}</span>{/if}
</svelte:element>
