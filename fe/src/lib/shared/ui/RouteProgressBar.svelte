<script lang="ts">
  import { navigating } from '$app/state';
  import { prefersReducedMotion } from 'svelte/motion';

  let visible = $state(false);
  let progress = $state(0);

  let trickleTimer: ReturnType<typeof setInterval> | null = null;
  let hideTimer: ReturnType<typeof setTimeout> | null = null;

  function clearTimers() {
    if (trickleTimer) {
      clearInterval(trickleTimer);
      trickleTimer = null;
    }
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  $effect(() => {
    const isNavigating = Boolean(navigating.to);

    if (isNavigating) {
      clearTimers();
      visible = true;
      progress = 18;
      trickleTimer = setInterval(() => {
        progress = Math.min(86, progress + (86 - progress) * 0.22);
      }, 120);
      return;
    }

    if (visible) {
      clearTimers();
      progress = 100;
      hideTimer = setTimeout(
        () => {
          visible = false;
          progress = 0;
        },
        prefersReducedMotion.current ? 0 : 240,
      );
    }

    return () => clearTimers();
  });
</script>

{#if visible}
  <div
    data-slot="route-progress"
    aria-hidden="true"
    class="vt-progress pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden bg-transparent"
  >
    <div
      class="h-full bg-gradient-to-r from-primary via-sage to-mustard shadow-[0_0_8px_var(--primary)] transition-[width,opacity] duration-200 ease-out motion-reduce:transition-none"
      style="width: {progress}%; opacity: {progress >= 100 ? 0 : 1};"
    ></div>
  </div>
{/if}
