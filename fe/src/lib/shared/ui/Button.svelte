<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { SakugaButtonElement } from '../../../app';

  type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent';
  type ButtonSize = 'default' | 'sm' | 'icon';

  interface Props extends HTMLButtonAttributes {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children?: Snippet;
    class?: string;
  }

  let {
    variant = 'primary',
    size = 'default',
    children,
    class: className = '',
    type = 'button',
    form,
    disabled = false,
    onclick,
    ...restProps
  }: Props = $props();

  let sakugaEl = $state<SakugaButtonElement | null>(null);

  const isSakuga = $derived(
    (variant === 'primary' || variant === 'secondary') && size !== 'icon',
  );
  const isFullWidth = $derived(/\bw-full\b/.test(className));

  export function done(hold?: number): void {
    sakugaEl?.done?.(hold);
  }

  function handleSakugaClick(event: MouseEvent) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onclick?.(
      event as MouseEvent & { currentTarget: EventTarget & HTMLButtonElement },
    );

    if (
      !event.defaultPrevented &&
      type === 'submit' &&
      form &&
      !sakugaEl?.closest('form')
    ) {
      const targetForm = document.getElementById(form);
      if (targetForm instanceof HTMLFormElement) {
        targetForm.requestSubmit();
      }
    }
  }

  const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-on-primary font-bold hover:brightness-105',
    secondary: 'bg-surface-soft text-ink font-semibold hover:bg-surface',
    ghost:
      'bg-transparent text-ink border-transparent shadow-none hover:bg-surface-soft active:translate-none',
    danger: 'bg-danger text-white font-bold hover:brightness-105',
    accent: 'bg-mustard text-on-mustard font-bold hover:brightness-105',
  };

  const sizeClasses: Record<ButtonSize, string> = {
    default: 'min-h-12 px-6 py-2 text-base',
    sm: 'min-h-12 px-4 py-2 text-sm',
    icon: 'min-h-12 min-w-12 p-2',
  };
</script>

{#if isSakuga}
  <sakuga-button
    bind:this={sakugaEl}
    variant={variant === 'secondary' ? 'secondary' : undefined}
    type={type === 'submit' ? 'submit' : undefined}
    disabled={disabled || undefined}
    data-slot="button"
    data-variant={variant}
    class="sakuga-btn-host {isFullWidth ? 'sakuga-btn-full' : ''} {className}"
    onclick={handleSakugaClick}
    {...(restProps as Record<string, unknown>)}
  >
    <span class="inline-flex items-center justify-center gap-2">
      {#if children}
        {@render children()}
      {/if}
    </span>
  </sakuga-button>
{:else}
  <button
    {type}
    {form}
    {disabled}
    data-slot="button"
    class="neo-control inline-flex items-center justify-center gap-2 select-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 {variantClasses[variant]} {sizeClasses[size]} {className}"
    {onclick}
    {...restProps}
  >
    {#if children}
      {@render children()}
    {/if}
  </button>
{/if}

<style>
  .sakuga-btn-host {
    display: inline-block;
    max-width: 100%;
  }

  .sakuga-btn-host::part(button) {
    max-width: 100%;
    min-height: 3rem;
  }

  .sakuga-btn-host.sakuga-btn-full::part(button) {
    width: 100%;
  }
</style>
