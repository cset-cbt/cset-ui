<script lang="ts">
  import { ICON_PATHS, type IconName } from './icons';

  let { name, size = 1, class: className = '' }: { name: IconName; size?: number; class?: string } = $props();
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
  aria-hidden="true"
>
  <path d={ICON_PATHS[name]} />
</svg>
