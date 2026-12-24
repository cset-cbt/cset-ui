<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

  type Props = {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    /** Disables the button, shows a spinner and marks it busy until the action finishes. */
    loading?: boolean;
    class?: string;
    children?: Snippet;
  } & Omit<HTMLButtonAttributes, 'class'> &
    Omit<HTMLAnchorAttributes, 'class' | 'type'>;

  let {
    variant = 'primary',
    size = 'md',
    href,
    loading = false,
    type = 'button',
    disabled = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props();

  const variants = {
    primary: 'bg-accent-solid text-on-accent-solid border-transparent shadow-card hover:brightness-110',
    secondary: 'bg-surface text-ink border-border-strong hover:border-accent hover:text-accent',
    ghost: 'bg-transparent text-ink-muted border-transparent hover:bg-surface-muted hover:text-ink',
    danger: 'bg-danger-solid text-on-danger-solid border-transparent hover:brightness-115'
  };
  const sizes = {
    sm: 'h-8 px-3 text-[0.8125rem] rounded-lg',
    md: 'h-10 px-4 text-sm rounded-[0.625rem]',
    lg: 'h-[2.875rem] px-5 text-[0.9375rem] rounded-xl'
  };
  const classes = $derived(
    `inline-flex shrink-0 items-center justify-center gap-2 border font-medium whitespace-nowrap select-none cursor-pointer motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`
  );
</script>

{#snippet spinner()}
  {#if loading}
    <svg
      class="size-[1em] shrink-0 motion-safe:animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.25"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  {/if}
{/snippet}

{#if href}
  <a
    {href}
    class="{classes} no-underline {loading ? 'pointer-events-none opacity-50' : ''}"
    aria-busy={loading || undefined}
    aria-disabled={loading || disabled || undefined}
    {...rest}
  >{@render spinner()}{@render children?.()}</a>
{:else}
  <button {type} class={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>{@render spinner()}{@render children?.()}</button>
{/if}
