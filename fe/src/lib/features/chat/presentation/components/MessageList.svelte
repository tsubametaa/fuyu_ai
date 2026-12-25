<script lang="ts">
  import { ArrowDown, RefreshCw } from '@lucide/svelte';
  import { cubicOut } from 'svelte/easing';
  import { prefersReducedMotion } from 'svelte/motion';
  import type { TransitionConfig } from 'svelte/transition';
  import { expoOut } from '$lib/shared/motion';
  import { Skeleton } from '$lib/shared/ui';
  import type { SakugaButtonElement } from '../../../../../app';
  import type { GenerationStatus } from '../../domain/generation';
  import type { Message } from '../../domain/message';
  import ChatEmptyState from './ChatEmptyState.svelte';
  import MessageBubble from './MessageBubble.svelte';

  interface Props {
    messages: Message[];
    streamingMessage?: Message | null;
    status?: GenerationStatus;
    userScrolledUp?: boolean;
    userName?: string | null;
    onselectexample?: (text: string) => void;
    onretry?: () => void;
    onscroll?: (e: Event) => void;
    onscrolltobottom?: () => void;
  }

  let {
    messages = [],
    streamingMessage = null,
    status = 'idle',
    userScrolledUp = false,
    userName = null,
    onselectexample,
    onretry,
    onscroll,
    onscrolltobottom,
  }: Props = $props();

  let listContainer: HTMLDivElement | undefined = $state();
  let scrollBtnEl = $state<SakugaButtonElement | null>(null);

  function scrollPillTransition(
    _node: Element,
    _params: Record<string, never> = {},
    options?: { direction?: 'in' | 'out' | 'both' },
  ): TransitionConfig {
    if (prefersReducedMotion.current) return { duration: 0 };
    const isOut = options?.direction === 'out';
    return {
      duration: isOut ? 150 : 240,
      easing: isOut ? cubicOut : expoOut,
      css: (t, u) =>
        `opacity: ${t}; transform: translate3d(0, ${(u * 12).toFixed(2)}px, 0) scale(${(0.92 + 0.08 * t).toFixed(4)});`,
    };
  }

  function handleScrollToBottom() {
    const fx = typeof window !== 'undefined' ? window.SakugaFX : undefined;
    if (fx && !fx.calm && scrollBtnEl) {
      const c = fx.at(scrollBtnEl, 0.5, 0.5);
      fx.lines(c.x, c.y + c.h / 2 + 2, {
        n: 4,
        dir: Math.PI / 2,
        len: 26,
        spread: 0.28,
        life: 0.38,
      });
      fx.puff(c.x, c.y - c.h / 2, {
        size: 7,
        n: 3,
        vy: -18,
        life: 0.42,
      });
    }

    if (listContainer) {
      listContainer.scrollTo({
        top: listContainer.scrollHeight,
        behavior: prefersReducedMotion.current ? 'auto' : 'smooth',
      });
    }
    onscrolltobottom?.();
  }

  $effect(() => {
    // Auto-scroll when new token arrives if user has not scrolled up
    void messages.length;
    void streamingMessage?.content;
    if (listContainer && !userScrolledUp) {
      listContainer.scrollTop = listContainer.scrollHeight;
    }
  });

  $effect(() => {
    // Keep latest message visible when the morphing composer grows upward
    if (!listContainer || typeof ResizeObserver === 'undefined') return;
    const container = listContainer;
    const observer = new ResizeObserver(() => {
      if (!userScrolledUp) {
        container.scrollTop = container.scrollHeight;
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={listContainer}
  class="relative flex min-h-0 flex-1 flex-col overflow-y-auto p-4 md:p-6"
  onscroll={onscroll}
>
  {#if messages.length === 0 && !streamingMessage}
    {#if status === 'loading'}
      <div
        class="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-6"
        role="status"
        aria-live="polite"
      >
        <span class="sr-only">Memuat riwayat percakapan…</span>

        <!-- Skeleton pesan siswa 1 -->
        <div class="flex w-full justify-end">
          <div class="flex w-3/4 max-w-md flex-col gap-2 rounded-2xl rounded-br-sm border-2 border-line/20 bg-surface-soft p-4">
            <Skeleton class="h-3.5 w-full" />
            <Skeleton class="h-3.5 w-2/3" />
          </div>
        </div>

        <!-- Skeleton balasan FUWA AI 1 -->
        <div class="flex w-full justify-start">
          <div class="flex w-full max-w-[86%] flex-col gap-4 rounded-2xl rounded-bl-sm border-2 border-line/20 bg-surface-soft p-4 sm:p-5">
            <div class="flex items-center gap-2">
              <Skeleton class="h-6 w-6 rounded-full" />
              <Skeleton class="h-3 w-20" />
            </div>
            <div class="flex flex-col gap-2">
              <Skeleton class="h-3.5 w-full" />
              <Skeleton class="h-3.5 w-11/12" />
              <Skeleton class="h-3.5 w-4/5" />
            </div>
          </div>
        </div>

        <!-- Skeleton pesan siswa 2 -->
        <div class="flex w-full justify-end">
          <div class="flex w-1/2 max-w-xs flex-col gap-2 rounded-2xl rounded-br-sm border-2 border-line/20 bg-surface-soft p-4">
            <Skeleton class="h-3.5 w-5/6" />
          </div>
        </div>

        <!-- Skeleton balasan FUWA AI 2 -->
        <div class="flex w-full justify-start">
          <div class="flex w-full max-w-[86%] flex-col gap-4 rounded-2xl rounded-bl-sm border-2 border-line/20 bg-surface-soft p-4 sm:p-5">
            <div class="flex items-center gap-2">
              <Skeleton class="h-6 w-6 rounded-full" />
              <Skeleton class="h-3 w-24" />
            </div>
            <div class="flex flex-col gap-2">
              <Skeleton class="h-3.5 w-full" />
              <Skeleton class="h-3.5 w-3/4" />
            </div>
          </div>
        </div>
      </div>
    {:else if status === 'failed' && onretry}
      <div class="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <div class="flex flex-col gap-2">
          <p class="text-sm font-bold text-ink">Riwayat percakapan gagal dimuat</p>
          <p class="max-w-sm text-xs font-medium text-muted">
            Pastikan server backend aktif lalu coba muat ulang riwayat room ini.
          </p>
        </div>
        <button
          type="button"
          class="neo-control inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-line bg-mustard px-4 py-2 text-xs font-extrabold text-on-mustard shadow-[2.5px_2.5px_0px_var(--neo-shadow-color)]"
          onclick={onretry}
        >
          <RefreshCw class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Muat Ulang Riwayat</span>
        </button>
      </div>
    {:else}
      <ChatEmptyState {userName} {onselectexample} />
    {/if}
  {:else}
    <div class="mx-auto flex w-full max-w-3xl flex-col gap-6 pb-6">
      {#each messages as msg (msg.id)}
        <MessageBubble message={msg} />
      {/each}

      {#if streamingMessage}
        <MessageBubble message={streamingMessage} {status} />
      {/if}
    </div>
  {/if}

  <!-- Floating Scroll To Bottom Button (Spec 12.5) -->
  {#if userScrolledUp}
    <div
      transition:scrollPillTransition
      class="pointer-events-none sticky bottom-4 z-10 flex justify-center"
    >
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <sakuga-button
        bind:this={scrollBtnEl}
        variant="secondary"
        data-slot="scroll-to-bottom"
        class="scroll-bottom-sakuga pointer-events-auto"
        onclick={handleScrollToBottom}
      >
        <span class="inline-flex items-center gap-2">
          <span>Ke pesan terbaru</span>
          <ArrowDown class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </span>
      </sakuga-button>
    </div>
  {/if}
</div>

<style>
  .scroll-bottom-sakuga {
    display: inline-block;
    color: var(--text);
    transition: color 260ms cubic-bezier(0.22, 1, 0.36, 1);
    --sk-bw: 2px;
    --sk-r: var(--radius);
    --sk-card: var(--surface);
    --sk-ink: var(--text);
    --sk-alt-line: var(--border);
    --sk-alt-sh: 2.5px 2.5px 0px var(--neo-shadow-color);
  }

  .scroll-bottom-sakuga::part(button) {
    display: inline-flex;
    min-height: 48px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 8px 16px;
    background-color: var(--surface);
    color: var(--text);
    border-color: var(--border);
    box-shadow: 2.5px 2.5px 0px var(--neo-shadow-color);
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

  .scroll-bottom-sakuga:hover::part(button) {
    background-color: var(--mustard-soft);
    color: var(--text);
    box-shadow: 3.5px 3.5px 0px var(--neo-shadow-color);
  }

  @media (prefers-reduced-motion: reduce) {
    .scroll-bottom-sakuga,
    .scroll-bottom-sakuga::part(button) {
      transition: none;
    }
  }
</style>

