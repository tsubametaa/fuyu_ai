<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { SakugaButtonElement } from '../../../app';

  type IconFxMode = 'glint' | 'slide-left' | 'slide-right' | 'none';

  interface Props {
    label: string;
    title?: string;
    effect?: IconFxMode;
    disabled?: boolean;
    class?: string;
    onclick?: () => void;
    children?: Snippet;
  }

  let {
    label,
    title = label,
    effect = 'none',
    disabled = false,
    class: className = 'inline-flex',
    onclick,
    children,
  }: Props = $props();

  let buttonEl = $state<SakugaButtonElement | null>(null);

  function fireExtraFx() {
    const fx = typeof window !== 'undefined' ? window.SakugaFX : undefined;
    if (!fx || fx.calm || !buttonEl || effect === 'none') return;

    const c = fx.at(buttonEl, 0.5, 0.5);
    if (effect === 'glint') {
      fx.kira(c.x, c.y, { r: 16, life: 0.72 });
      fx.ring(c.x, c.y, { rx: 28, ry: 28, life: 0.42, w: 2.5 });
      return;
    }

    const dir = effect === 'slide-left' ? Math.PI : 0;
    const sign = effect === 'slide-left' ? -1 : 1;
    fx.lines(c.x + sign * (c.w * 0.45), c.y, {
      n: 4,
      dir,
      len: 24,
      spread: 0.35,
      life: 0.36,
    });
    fx.puff(c.x - sign * (c.w * 0.35), c.y, {
      size: 6,
      n: 3,
      vx: -sign * 16,
      vy: -8,
      life: 0.4,
    });
  }

  function handleClick(event: MouseEvent) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    fireExtraFx();
    onclick?.();
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<sakuga-button
  bind:this={buttonEl}
  variant="secondary"
  disabled={disabled || undefined}
  data-slot="sakuga-icon-button"
  class="sakuga-icon-btn shrink-0 {className}"
  aria-label={label}
  {title}
  onclick={handleClick}
>
  <span class="inline-flex items-center justify-center">
    {#if children}
      {@render children()}
    {/if}
    <span class="sr-only">{label}</span>
  </span>
</sakuga-button>

<style>
  .sakuga-icon-btn {
    color: var(--text);
    transition: color 260ms cubic-bezier(0.22, 1, 0.36, 1);
    --sk-bw: 2px;
    --sk-r: 0.75rem;
    --sk-card: var(--surface);
    --sk-ink: var(--text);
    --sk-alt-line: var(--border);
    --sk-alt-sh: 2px 2px 0px var(--neo-shadow-color);
  }

  .sakuga-icon-btn::part(button) {
    display: inline-flex;
    height: 48px;
    width: 48px;
    min-height: 48px;
    min-width: 48px;
    align-items: center;
    justify-content: center;
    padding: 0;
    background-color: var(--surface);
    color: var(--text);
    border-color: var(--border);
    box-shadow: 2px 2px 0px var(--neo-shadow-color);
    font-family: inherit;
    font-style: normal;
    transition:
      background-color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .sakuga-icon-btn:hover::part(button) {
    background-color: var(--surface-soft);
    box-shadow: 3px 3px 0px var(--neo-shadow-color);
  }

  @media (prefers-reduced-motion: reduce) {
    .sakuga-icon-btn,
    .sakuga-icon-btn::part(button) {
      transition: none;
    }
  }
</style>
