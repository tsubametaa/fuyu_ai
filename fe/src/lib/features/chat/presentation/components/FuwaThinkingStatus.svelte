<script lang="ts">
  import { onMount } from 'svelte';
  import { cubicOut } from 'svelte/easing';
  import { fly } from 'svelte/transition';
  import { Skeleton } from '$lib/shared/ui';
  import type { GenerationStatus } from '../../domain/generation';

  interface Props {
    status?: GenerationStatus;
    hasSources?: boolean;
  }

  let { status = 'retrieving', hasSources = false }: Props = $props();

  let elapsedMs = $state(0);

  const elapsedSeconds = $derived(Math.floor(elapsedMs / 1000));

  const stageLabel = $derived.by(() => {
    if (elapsedMs >= 6500) {
      return 'Tunggu ya…';
    }
    if (elapsedMs >= 2600 || hasSources || status === 'generating') {
      return 'Fuwa lagi menyusun jawaban…';
    }
    return 'Fuwa lagi berfikir…';
  });

  onMount(() => {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      elapsedMs = Date.now() - startedAt;
    }, 250);
    return () => window.clearInterval(timer);
  });
</script>

<div class="flex flex-col gap-3 py-1" role="status" aria-live="polite">
  <div class="flex items-center justify-between gap-3">
    <div class="flex min-w-0 items-center gap-2">
      <span
        class="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-mustard motion-reduce:animate-none"
        aria-hidden="true"
      ></span>
      {#key stageLabel}
        <span
          in:fly={{ y: 4, duration: 180, easing: cubicOut }}
          class="fuwa-shimmer truncate text-sm font-semibold tracking-tight"
        >
          {stageLabel}
        </span>
      {/key}
    </div>

    {#if elapsedSeconds >= 1}
      <span class="shrink-0 font-mono text-[11px] font-semibold text-muted/80 tabular-nums">
        {elapsedSeconds} dtk
      </span>
    {/if}
  </div>

  <div class="flex flex-col gap-2">
    <Skeleton class="h-3.5 w-full" />
    <Skeleton class="h-3.5 w-5/6" />
    <Skeleton class="h-3.5 w-2/3" />
  </div>
</div>
