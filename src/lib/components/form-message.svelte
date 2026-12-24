<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './icon/icon.svelte';

  let { variant = 'error', children }: { variant?: 'success' | 'error'; children?: Snippet } = $props();
</script>

<p
  class="flex items-start gap-2 rounded-lg border px-3 py-2 text-sm {variant === 'error'
    ? 'border-danger/30 bg-danger/8 text-danger'
    : 'border-success/30 bg-success/8 text-success'}"
  role={variant === 'error' ? 'alert' : 'status'}
>
  <Icon name={variant === 'error' ? 'alert' : 'check'} class="mt-0.5" />
  <span>{@render children?.()}</span>
</p>
