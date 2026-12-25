<script lang="ts">
  import {
    GENERATION_STATUS_LABELS,
    type GenerationStatus,
  } from '../../domain/generation';

  interface Props {
    status: GenerationStatus;
  }

  let { status }: Props = $props();

  const isVisible = $derived(
    status === 'queued' || status === 'reconnecting',
  );
</script>

{#if isVisible}
  <div class="flex items-center justify-center px-2 pt-2">
    <div
      class="inline-flex items-center gap-2 rounded-xl border-2 border-line bg-surface px-3.5 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0px_var(--neo-shadow-color)] animate-in fade-in duration-150"
      role="status"
    >
      <span
        class="h-2.5 w-2.5 animate-pulse rounded-full bg-mustard motion-reduce:animate-none"
        aria-hidden="true"
      ></span>
      <span>{GENERATION_STATUS_LABELS[status]}</span>
    </div>
  </div>
{/if}

