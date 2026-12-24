<script lang="ts">
  import { uiLocale, uiText } from '../../i18n';

  let {
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    name,
    label,
    class: className = ''
  }: { value?: number; min?: number; max?: number; step?: number; disabled?: boolean; name?: string; label?: string; class?: string } = $props();
</script>

<input type="range" bind:value {min} {max} {step} {disabled} {name} aria-label={label ?? uiText($uiLocale).slider} class="w-full cursor-pointer accent-accent-solid disabled:cursor-not-allowed {className}" />
