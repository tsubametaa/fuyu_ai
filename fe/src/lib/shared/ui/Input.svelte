<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'value'> {
    value?: string;
    error?: string | boolean;
    class?: string;
    endAddon?: Snippet;
  }

  let {
    value = $bindable(''),
    error = false,
    class: className = '',
    type = 'text',
    disabled = false,
    endAddon,
    ...restProps
  }: Props = $props();

  const hasError = $derived(Boolean(error));

  function handleAddonClick(event: MouseEvent & { currentTarget: HTMLDivElement }) {
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.parentElement?.querySelector('input')?.focus();
  }
</script>

<div data-slot="input-wrapper" class="w-full">
  {#if endAddon}
    <div
      data-slot="input-group"
      role="group"
      class="flex min-h-12 w-full min-w-0 items-center overflow-hidden rounded-xl border-2 bg-surface shadow-[2px_2px_0px_var(--neo-shadow-color)] transition-all duration-120 focus-within:border-neo-border focus-within:shadow-[3.5px_3.5px_0px_var(--neo-shadow-color)] has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/40 {disabled
        ? 'opacity-50'
        : ''} {hasError ? 'border-danger' : 'border-line'}"
    >
      <input
        {type}
        {disabled}
        data-slot="input-group-control"
        bind:value
        aria-invalid={hasError ? 'true' : undefined}
        class="min-h-11 min-w-0 flex-1 border-0 bg-transparent px-4 py-2 text-base font-medium text-ink placeholder:text-muted/70 outline-none focus:outline-none focus:ring-0 disabled:cursor-not-allowed {className}"
        {...restProps}
      />
      <div
        data-slot="input-group-addon"
        data-align="inline-end"
        role="presentation"
        class="flex shrink-0 items-center justify-center pr-2 select-none"
        onclick={handleAddonClick}
      >
        {@render endAddon()}
      </div>
    </div>
  {:else}
    <input
      {type}
      {disabled}
      data-slot="input"
      bind:value
      aria-invalid={hasError ? 'true' : undefined}
      class="min-h-12 w-full rounded-xl border-2 bg-surface px-4 py-2 text-base font-medium text-ink shadow-[2px_2px_0px_var(--neo-shadow-color)] placeholder:text-muted/70 transition-all duration-120 outline-none focus:border-neo-border focus:shadow-[3.5px_3.5px_0px_var(--neo-shadow-color)] focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50 {hasError
        ? 'border-danger focus-visible:outline-danger'
        : 'border-line'} {className}"
      {...restProps}
    />
  {/if}
  {#if typeof error === 'string' && error.trim().length > 0}
    <p class="mt-2 text-xs font-semibold text-danger" role="alert">{error}</p>
  {/if}
</div>
