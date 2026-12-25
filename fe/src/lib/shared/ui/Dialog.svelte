<script lang="ts">
  import type { Snippet } from 'svelte';
  import { dialogContent, dialogOverlay } from '$lib/shared/motion';

  interface Props {
    open: boolean;
    title: string;
    onclose: () => void;
    children?: Snippet;
    footer?: Snippet;
  }

  let { open = false, title, onclose, children, footer }: Props = $props();

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      onclose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
    role="presentation"
  >
    <div
      data-slot="dialog-overlay"
      transition:dialogOverlay
      class="fixed inset-0 bg-black/50 supports-backdrop-filter:backdrop-blur-xs"
      role="presentation"
      aria-hidden="true"
      onclick={onclose}
    ></div>

    <div
      data-slot="dialog-content"
      transition:dialogContent
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      class="neo-box relative z-10 flex w-full max-w-md flex-col gap-6 border-2 border-line bg-surface p-6 shadow-[6px_6px_0px_var(--neo-shadow-color)]"
    >
      <div class="flex items-center justify-between gap-2">
        <h2 id="dialog-title" class="text-lg font-bold text-ink">
          {title}
        </h2>
        <button
          type="button"
          class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-muted hover:bg-surface-soft hover:text-ink"
          aria-label="Tutup dialog"
          onclick={onclose}
        >
          ✕
        </button>
      </div>

      <div class="text-sm text-ink">
        {#if children}
          {@render children()}
        {/if}
      </div>

      {#if footer}
        <div class="flex flex-wrap items-center justify-end gap-2 border-t border-line/60 pt-4">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}

