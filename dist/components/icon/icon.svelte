<script lang="ts">
  import { ICON_PATHS, type IconName } from './icons';

  // Decorative by default. Pass `label` when the icon alone must convey meaning.
  let { name, size = 1, label = '', class: className = '' }: { name: IconName; size?: number; label?: string; class?: string } = $props();
</script>

<svg
  class="shrink-0 {className}"
  style="width: {size}rem; height: {size}rem"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
  role={label ? 'img' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
>
  <path d={ICON_PATHS[name]} />
</svg>
