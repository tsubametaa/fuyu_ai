<script lang="ts">
  import { Paperclip } from '@lucide/svelte';
  import type { SakugaButtonElement } from '../../../../../app';

  interface Props {
    expanded?: boolean;
    disabled?: boolean;
    onclick?: () => void;
  }

  let { expanded = false, disabled = false, onclick }: Props = $props();

  let buttonEl = $state<SakugaButtonElement | null>(null);

  export function pulseAttached(): void {
    const fx = typeof window !== 'undefined' ? window.SakugaFX : undefined;
    if (!fx || fx.calm || !buttonEl) return;
    const c = fx.at(buttonEl, 0.85, 0.2);
    fx.kira(c.x, c.y - 4, { r: 12, life: 0.75 });
    fx.puff(c.x + 6, c.y + 4, { size: 7, n: 3, vx: 18, vy: -14, life: 0.45 });
  }

  function handleClick(event: MouseEvent) {
    if (disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onclick?.();
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<sakuga-button
  bind:this={buttonEl}
  variant="secondary"
  disabled={disabled || undefined}
  data-slot="attach-button"
  data-expanded={expanded ? 'true' : 'false'}
  class="composer-sakuga-attach"
  title="Lampirkan berkas (PDF, PPT, DOCX, TXT, MD - Maks. 10 MB)"
  aria-label="Lampirkan berkas"
  onclick={handleClick}
>
  <span class="inline-flex items-center justify-center gap-2">
    <Paperclip class="h-4 w-4 shrink-0" aria-hidden="true" />
    {#if expanded}
      <span class="hidden sm:inline">Lampirkan</span>
      <span class="sr-only sm:hidden">Lampirkan berkas</span>
    {:else}
      <span class="sr-only">Lampirkan berkas</span>
    {/if}
  </span>
</sakuga-button>

<style>
  .composer-sakuga-attach {
    display: inline-block;
    color: var(--muted);
    transition: color 260ms cubic-bezier(0.22, 1, 0.36, 1);
    --sk-bw: 2px;
    --sk-r: 0.75rem;
    --sk-card: var(--surface);
    --sk-ink: var(--muted);
    --sk-alt-line: color-mix(in srgb, var(--border) 35%, transparent);
    --sk-alt-sh: 0px 0px 0px transparent;
  }

  .composer-sakuga-attach:hover {
    color: var(--text);
  }

  .composer-sakuga-attach::part(button) {
    display: inline-flex;
    height: 48px;
    min-height: 48px;
    width: 48px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0;
    background-color: var(--surface);
    color: var(--muted);
    border-color: color-mix(in srgb, var(--border) 35%, transparent);
    box-shadow: 0px 0px 0px transparent;
    font-family: inherit;
    font-style: normal;
    font-weight: 700;
    font-size: 0.75rem;
    line-height: 1rem;
    letter-spacing: normal;
    transition:
      background-color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .composer-sakuga-attach:hover::part(button) {
    background-color: var(--mustard-soft);
    color: var(--text);
    border-color: var(--border);
    box-shadow: 1.5px 1.5px 0px var(--neo-shadow-color);
  }

  @media (min-width: 640px) {
    .composer-sakuga-attach[data-expanded='true']::part(button) {
      width: auto;
      padding: 0 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .composer-sakuga-attach,
    .composer-sakuga-attach::part(button) {
      transition: none;
    }
  }
</style>
