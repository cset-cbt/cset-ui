<script module lang="ts">
  export interface BreadcrumbItem {
    href?: string;
    label: string;
  }
</script>

<script lang="ts">
  import Icon from '../icon/icon.svelte';
  import { uiLocale, uiText } from '../../i18n';

  let { items = [], label, class: className = '' }: { items?: BreadcrumbItem[]; label?: string; class?: string } = $props();
</script>

<nav aria-label={label ?? uiText($uiLocale).breadcrumb} class="text-[0.8125rem] text-ink-muted {className}">
  <ol class="flex flex-wrap items-center gap-1">
    {#each items as item, index (item.label)}
      {@const last = index === items.length - 1}
      <li class="inline-flex items-center gap-1">
        {#if item.href && !last}
          <a href={item.href} class="no-underline hover:text-ink">{item.label}</a>
        {:else}
          <span class={last ? 'font-medium text-ink' : ''} aria-current={last ? 'page' : undefined}>{item.label}</span>
        {/if}
        {#if !last}<Icon name="chevron-right" size={0.875} class="opacity-50" />{/if}
      </li>
    {/each}
  </ol>
</nav>
