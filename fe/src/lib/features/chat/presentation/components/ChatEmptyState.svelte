<script lang="ts">
  import { onMount } from 'svelte';
  import { ArrowRight, BookOpen } from '@lucide/svelte';
  import { cubicOut } from 'svelte/easing';
  import { fly } from 'svelte/transition';
  import fuwaMascot from '$lib/assets/fuwa_mascot.png';
  import { guideModalController } from '$lib/features/guide';
  import { FuwaMark } from '$lib/shared/ui';
  import {
    extractDisplayName,
    getTimeGreeting,
    LIBRARY_CTA_VARIANTS,
    pickNextLibraryCtaIndex,
    STARTER_PROMPTS,
  } from '../../domain/greeting';

  const LAST_CTA_INDEX_KEY = 'kka_last_library_cta_idx';

  interface Props {
    userName?: string | null;
    onselectexample?: (text: string) => void;
    onopenlibrary?: () => void;
  }

  let {
    userName = null,
    onselectexample,
    onopenlibrary,
  }: Props = $props();

  let now = $state(new Date());
  let imageFailed = $state(false);
  let ctaIndex = $state(0);

  const displayName = $derived(extractDisplayName(userName));
  const greeting = $derived(getTimeGreeting(now));
  const ctaCopy = $derived(LIBRARY_CTA_VARIANTS[ctaIndex] ?? LIBRARY_CTA_VARIANTS[0]);

  function openLibrary() {
    if (onopenlibrary) onopenlibrary();
    else guideModalController.openLibrary();
  }

  onMount(() => {
    now = new Date();
    try {
      const raw = sessionStorage.getItem(LAST_CTA_INDEX_KEY);
      const parsed = raw !== null ? Number.parseInt(raw, 10) : NaN;
      const last = Number.isNaN(parsed) ? null : parsed;
      const next = pickNextLibraryCtaIndex(last);
      ctaIndex = next;
      sessionStorage.setItem(LAST_CTA_INDEX_KEY, String(next));
    } catch {
      ctaIndex = pickNextLibraryCtaIndex(null);
    }

    const timer = window.setInterval(() => {
      now = new Date();
    }, 60_000);
    return () => window.clearInterval(timer);
  });
</script>

<div class="flex flex-1 flex-col items-center justify-center p-4 text-center md:p-6">
  <h2
    in:fly={{ y: 12, duration: 280, delay: 40, easing: cubicOut }}
    class="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl md:text-4xl"
  >
    <span>{greeting.salutation},</span>
    <span
      class="inline-block -rotate-1 rounded-xl border-2 border-line bg-mustard px-3 py-0.5 text-on-mustard shadow-[3px_3px_0px_var(--neo-shadow-color)] transition-transform duration-200 hover:rotate-0"
    >
      {displayName}!
    </span>
  </h2>

  <p
    in:fly={{ y: 10, duration: 280, delay: 80, easing: cubicOut }}
    class="mt-3 max-w-lg text-sm leading-relaxed font-medium text-muted sm:text-[15px]"
  >
    {greeting.subtitle}
  </p>

  <div class="mt-7 grid w-full max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-2">
    {#each STARTER_PROMPTS as item, idx}
      <button
        type="button"
        in:fly={{ y: 12, duration: 260, delay: 110 + idx * 40, easing: cubicOut }}
        class="neo-control group flex min-h-[68px] items-center justify-between gap-3 rounded-xl border-2 border-line bg-surface px-4 py-3 text-left transition hover:bg-surface-soft"
        onclick={() => onselectexample?.(item.question)}
      >
        <span class="flex min-w-0 flex-col gap-1">
          <span class="text-[11px] font-bold text-primary">
            {item.topic}
          </span>
          <span class="line-clamp-2 text-xs leading-snug font-bold text-ink sm:text-[13px]">
            {item.question}
          </span>
        </span>
        <ArrowRight
          class="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
          aria-hidden="true"
        />
      </button>
    {/each}
  </div>

  <!-- Curiosity CTA card: Fuwa on the right pointing left into the headline -->
  <div
    in:fly={{ y: 12, duration: 280, delay: 270, easing: cubicOut }}
    class="mt-5 w-full max-w-2xl"
  >
    <button
      type="button"
      class="neo-control group flex w-full touch-manipulation items-end justify-between gap-3 overflow-hidden rounded-2xl border-2 border-line bg-surface px-3.5 pt-3.5 pb-0 text-left transition hover:bg-surface-soft sm:gap-4 sm:px-5 sm:pt-4"
      onclick={openLibrary}
    >
      <div class="flex min-w-0 flex-1 flex-col items-start gap-1.5 pb-3.5 sm:pb-4">
        <span class="text-sm leading-snug font-extrabold text-ink sm:text-[15px]">
          {ctaCopy.title}
        </span>
        <span class="text-xs leading-relaxed text-muted">
          {ctaCopy.subtitle}
        </span>
        <span
          class="mt-1.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 border-line bg-mustard px-3 py-1.5 text-xs font-extrabold text-on-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
        >
          <BookOpen class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{ctaCopy.ctaLabel}</span>
        </span>
      </div>

      <div
        data-protected-media
        class="relative flex w-20 shrink-0 items-end justify-center self-end sm:w-28"
      >
        {#if imageFailed}
          <div class="mb-4">
            <FuwaMark size="lg" />
          </div>
        {:else}
          <img
            src={fuwaMascot}
            alt="Maskot Fuwa mengajak membuka Pustaka Materi"
            width="864"
            height="952"
            draggable="false"
            fetchpriority="high"
            decoding="async"
            onerror={() => (imageFailed = true)}
            class="pointer-events-none h-auto w-full select-none object-contain object-bottom transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span aria-hidden="true" class="absolute inset-0 z-10"></span>
        {/if}
      </div>
    </button>
  </div>
</div>
