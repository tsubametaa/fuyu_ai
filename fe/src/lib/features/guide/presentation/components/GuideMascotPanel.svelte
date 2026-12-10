<script lang="ts">
  import fuwaMascot from '$lib/assets/fuwa_mascot.png';
  import { FuwaMark } from '$lib/shared/ui';
  import { springPop } from '../motion/guideMotion';

  interface Props {
    message: string;
    tip: string;
    variant?: 'sidebar' | 'compact';
  }

  let { message, tip, variant = 'sidebar' }: Props = $props();

  let imageFailed = $state(false);
</script>

{#if variant === 'compact'}
  <!-- Mobile-first stage: full-width dialogue bubble above, 3 graduated bubbles curving down-right to Fuwa -->
  <div
    data-slot="guide-mascot-compact"
    class="flex flex-col border-b border-line/15 pt-1 pb-0"
  >
    {#key message}
      <div
        in:springPop={{ y: 6, startScale: 0.97, delay: 45, duration: 280 }}
        class="relative z-10 mt-2.5 rounded-2xl border-2 border-line bg-surface px-3.5 pt-4 pb-3 shadow-[2.5px_2.5px_0px_var(--neo-shadow-color)]"
      >
        <span
          class="absolute -top-3 left-3 inline-flex items-center rounded-lg border-2 border-line bg-mustard px-2.5 py-0.5 text-[11px] font-extrabold text-on-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
        >
          Fuwa
        </span>
        <p class="text-xs leading-relaxed font-medium text-ink">
          {message}
        </p>

        <!-- Graduated bubbles curving down toward Fuwa's right side, never touching her pointing hand -->
        <span
          aria-hidden="true"
          in:springPop={{ delay: 95, y: 3, startScale: 0.35, duration: 220 }}
          class="pointer-events-none absolute right-6 -bottom-3 h-3 w-3 rounded-full border-2 border-line bg-surface shadow-[1px_1px_0px_var(--neo-shadow-color)]"
        ></span>
        <span
          aria-hidden="true"
          in:springPop={{ delay: 60, y: 3, startScale: 0.35, duration: 210 }}
          class="pointer-events-none absolute right-10 -bottom-5.5 h-2.5 w-2.5 rounded-full border-2 border-line bg-surface"
        ></span>
        <span
          aria-hidden="true"
          in:springPop={{ delay: 25, y: 3, startScale: 0.35, duration: 200 }}
          class="pointer-events-none absolute right-14 -bottom-7.5 h-1.5 w-1.5 rounded-full border border-line bg-surface"
        ></span>
      </div>
    {/key}

    <div class="mt-2 flex items-end justify-between gap-3">
      <div class="min-w-0 flex-1 pb-3 pr-1">
        {#if tip}
          <p class="text-[11.5px] leading-relaxed text-muted">
            {tip}
          </p>
        {/if}
      </div>

      <div
        data-protected-media
        in:springPop={{ y: 12, startScale: 0.97, delay: 30, duration: 300 }}
        class="relative flex w-28 shrink-0 items-end justify-center self-end pr-1 sm:w-32"
      >
        {#if imageFailed}
          <div class="mb-4">
            <FuwaMark size="lg" />
          </div>
        {:else}
          <img
            src={fuwaMascot}
            alt="Maskot Fuwa"
            width="864"
            height="952"
            draggable="false"
            fetchpriority="high"
            decoding="async"
            onerror={() => (imageFailed = true)}
            class="pointer-events-none h-auto w-full select-none object-contain object-bottom"
          />
          <span aria-hidden="true" class="absolute inset-0 z-10"></span>
        {/if}
      </div>
    </div>
  </div>
{:else}
  <aside
    data-slot="sidebar"
    data-side="right"
    aria-label="Pemandu Fuwa"
    class="flex h-full w-full flex-col justify-end overflow-hidden bg-surface-soft/55 px-4 pt-4 pb-0"
  >
    {#key message}
      <div
        in:springPop={{ y: 8, startScale: 0.95, delay: 75, duration: 310 }}
        class="relative z-10 mt-3 mb-3 rounded-2xl border-2 border-line bg-surface px-3.5 pt-4.5 pb-3.5 shadow-[3px_3px_0px_var(--neo-shadow-color)]"
      >
        <span
          class="absolute -top-3 left-3.5 inline-flex items-center rounded-lg border-2 border-line bg-mustard px-2.5 py-0.5 text-[11px] font-extrabold text-on-mustard shadow-[2px_2px_0px_var(--neo-shadow-color)]"
        >
          Fuwa
        </span>

        <p class="text-[12.5px] leading-relaxed font-medium text-ink">
          {message}
        </p>

        {#if tip}
          <p class="mt-2.5 border-t border-line/15 pt-2 text-[11px] leading-snug text-muted">
            {tip}
          </p>
        {/if}

        <!-- Graduated bubbles pop sequentially from Fuwa upward into the dialogue card -->
        <span
          aria-hidden="true"
          in:springPop={{ delay: 110, y: 4, startScale: 0.35, duration: 240 }}
          class="pointer-events-none absolute right-6 -bottom-3.5 h-3.5 w-3.5 rounded-full border-2 border-line bg-surface shadow-[1.5px_1.5px_0px_var(--neo-shadow-color)]"
        ></span>
        <span
          aria-hidden="true"
          in:springPop={{ delay: 70, y: 4, startScale: 0.35, duration: 230 }}
          class="pointer-events-none absolute right-10 -bottom-6.5 h-2.5 w-2.5 rounded-full border-2 border-line bg-surface shadow-[1px_1px_0px_var(--neo-shadow-color)]"
        ></span>
        <span
          aria-hidden="true"
          in:springPop={{ delay: 30, y: 4, startScale: 0.35, duration: 220 }}
          class="pointer-events-none absolute right-14 -bottom-9 h-2 w-2 rounded-full border-[1.5px] border-line bg-surface"
        ></span>
      </div>
    {/key}

    <div
      data-protected-media
      in:springPop={{ y: 18, startScale: 0.97, delay: 40, duration: 360 }}
      class="relative flex w-full items-end justify-center pt-0.5"
    >
      {#if imageFailed}
        <div class="mb-8 flex flex-col items-center gap-2 text-center">
          <FuwaMark size="lg" />
          <span class="text-xs font-bold text-muted">Fuwa AI</span>
        </div>
      {:else}
        <img
          src={fuwaMascot}
          alt="Maskot Fuwa menunjuk ke arah materi dan contoh pertanyaan"
          width="864"
          height="952"
          draggable="false"
          fetchpriority="high"
          decoding="async"
          onerror={() => (imageFailed = true)}
          class="pointer-events-none h-auto max-h-[340px] w-full max-w-[238px] select-none object-contain object-bottom xl:max-h-[370px] xl:max-w-[258px]"
        />
        <span aria-hidden="true" class="absolute inset-0 z-10"></span>
      {/if}
    </div>
  </aside>
{/if}
