<script module lang="ts">
  export interface AccordionItem {
    value: string;
    title: string;
    content?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts">
  import { Accordion } from 'bits-ui';
  import { slide } from 'svelte/transition';
  import type { Snippet } from 'svelte';
  import Icon from '../icon/icon.svelte';
  import { motionMs } from '../../motion';

  let {
    items = [],
    value = $bindable(''),
    class: className = '',
    content
  }: { items?: AccordionItem[]; value?: string; class?: string; content?: Snippet<[AccordionItem]> } = $props();
</script>

<Accordion.Root type="single" bind:value class="surface-card w-full divide-y divide-border overflow-hidden {className}">
  {#each items as item (item.value)}
    <Accordion.Item value={item.value} disabled={item.disabled}>
      <Accordion.Header>
        <Accordion.Trigger class="group flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left text-sm font-medium text-ink hover:bg-surface-muted/50">
          <span>{item.title}</span>
          <Icon name="chevron-down" class="text-ink-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content forceMount>
        {#snippet child({ props, open })}
          {#if open}
            <div {...props} transition:slide={{ duration: motionMs(180) }} class="px-4 pb-4 text-sm leading-relaxed text-ink-muted">
              {#if item.content}<p>{item.content}</p>{/if}
              {@render content?.(item)}
            </div>
          {/if}
        {/snippet}
      </Accordion.Content>
    </Accordion.Item>
  {/each}
</Accordion.Root>
