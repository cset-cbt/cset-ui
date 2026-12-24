<script lang="ts">
  import type { HTMLInputAttributes, KeyboardEventHandler } from 'svelte/elements';
  import Icon from '../icon/icon.svelte';

  let {
    value = $bindable(''),
    label,
    name,
    onkeydown,
    class: className = '',
    ...rest
  }: Omit<HTMLInputAttributes, 'value' | 'class'> & { value?: string; label: string; class?: string } = $props();

  // Enter submits only a form that asked for it (a GET search with a name). Inside a form
  // used for something else, such as a picker or an editor, Enter must not save the form.
  const handleKeydown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && !name && !event.isComposing) event.preventDefault();
    onkeydown?.(event);
  };
</script>

<div class="relative h-fit min-w-0 {className}">
  <Icon name="search" class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted" />
  <input type="search" class="w-full !pl-9" bind:value aria-label={label} placeholder={label} {name} onkeydown={handleKeydown} {...rest} />
</div>
