<script lang="ts">
  import type { SakugaSelectElement } from '../../../app';

  export interface SelectOption {
    value: string;
    label: string;
    badge?: string;
  }

  interface Props {
    id?: string;
    name?: string;
    value: string;
    options: SelectOption[];
    placeholder?: string;
    ariaLabel?: string;
    disabled?: boolean;
    class?: string;
    onchange?: (value: string) => void;
  }

  const EMPTY_VALUE_SENTINEL = '__sakuga_empty__';

  const SELECT_THEME_CSS = `
    .opt {
      transition: background-color 180ms cubic-bezier(0.22, 1, 0.36, 1),
        color 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .opt:hover,
    .opt:focus-visible {
      background: var(--sk-opt-hover, var(--surface-soft));
      color: var(--sk-ink);
      outline: none;
    }
    .opt[aria-selected="true"]:hover,
    .opt[aria-selected="true"]:focus-visible {
      background: var(--sk-opt-selected-hover, var(--sk-soft));
      color: var(--sk-ink);
    }
    @media (prefers-reduced-motion: reduce) {
      .opt {
        transition: none;
      }
    }
  `;

  let sharedSelectSheet: CSSStyleSheet | null = null;

  function applySelectThemeOverrides(el: SakugaSelectElement): void {
    const root = el.shadowRoot;
    if (!root) return;

    if ('adoptedStyleSheets' in root && typeof CSSStyleSheet !== 'undefined') {
      if (!sharedSelectSheet) {
        sharedSelectSheet = new CSSStyleSheet();
        sharedSelectSheet.replaceSync(SELECT_THEME_CSS);
      }
      if (!root.adoptedStyleSheets.includes(sharedSelectSheet)) {
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sharedSelectSheet];
      }
      return;
    }

    if (!root.querySelector('style[data-fuwa-select-theme]')) {
      const style = document.createElement('style');
      style.dataset.fuwaSelectTheme = 'true';
      style.textContent = SELECT_THEME_CSS;
      root.appendChild(style);
    }
  }

  let {
    id,
    name,
    value,
    options = [],
    placeholder = 'Pilih opsi',
    ariaLabel,
    disabled = false,
    class: className = '',
    onchange,
  }: Props = $props();

  let containerEl = $state<HTMLDivElement | null>(null);
  let sakugaEl = $state<SakugaSelectElement | null>(null);

  const hasEmptyOption = $derived(options.some((opt) => opt.value === ''));

  function toInternalValue(val: string): string {
    if (val === '' && hasEmptyOption) return EMPTY_VALUE_SENTINEL;
    return val;
  }

  function fromInternalValue(val: string): string {
    if (val === EMPTY_VALUE_SENTINEL) return '';
    return val;
  }

  function formatOptionLabel(opt: SelectOption): string {
    return opt.badge ? `${opt.label} (${opt.badge})` : opt.label;
  }

  const internalValue = $derived(toInternalValue(value));

  const optionsKey = $derived(
    `${placeholder}\u0002${options
      .map((opt) => `${opt.value}\u0000${opt.label}\u0000${opt.badge ?? ''}`)
      .join('\u0001')}`,
  );

  $effect(() => {
    const el = sakugaEl;
    const next = internalValue;
    if (!el) return;
    if (el.value !== next) {
      el.value = next;
    }
  });

  $effect(() => {
    const el = sakugaEl;
    if (!el) return;
    applySelectThemeOverrides(el);
    const onSakugaChange = (event: Event) => {
      if (disabled) return;
      const custom = event as CustomEvent<{ value?: string }>;
      const raw = custom.detail?.value ?? el.value ?? '';
      const next = fromInternalValue(raw);
      if (next !== value) {
        onchange?.(next);
      }
    };
    el.addEventListener('change', onSakugaChange);
    return () => el.removeEventListener('change', onSakugaChange);
  });

  function handleWindowClick(event: MouseEvent) {
    if (!sakugaEl?.open || !containerEl) return;
    if (!event.composedPath().includes(containerEl)) {
      sakugaEl.close?.(false);
    }
  }
</script>

<svelte:window onclick={handleWindowClick} />

<div
  bind:this={containerEl}
  data-slot="select"
  aria-disabled={disabled ? 'true' : undefined}
  inert={disabled || undefined}
  class="sakuga-select-host relative w-full {disabled
    ? 'pointer-events-none opacity-60'
    : ''} {className}"
>
  {#key optionsKey}
    <sakuga-select
      bind:this={sakugaEl}
      {id}
      {name}
      value={internalValue}
      {placeholder}
      aria-label={ariaLabel}
    >
      {#each options as opt (opt.value)}
        <option value={toInternalValue(opt.value)}>
          {formatOptionLabel(opt)}
        </option>
      {/each}
    </sakuga-select>
  {/key}
</div>

<style>
  .sakuga-select-host :global(sakuga-select) {
    display: block;
    width: 100%;
    min-width: 0;
  }
</style>
