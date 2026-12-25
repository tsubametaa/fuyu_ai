<script lang="ts">
  import '../app.css';
  import { onNavigate } from '$app/navigation';
  import { prefersReducedMotion } from 'svelte/motion';
  import { observeSakugaTheme } from '$lib/shared/motion/sakugaTheme';
  import { RouteProgressBar } from '$lib/shared/ui';

  let { children } = $props();

  $effect(() => observeSakugaTheme());

  onNavigate((navigation) => {
    if (
      typeof document === 'undefined' ||
      !document.startViewTransition ||
      prefersReducedMotion.current
    ) {
      return;
    }

    const fromPath = navigation.from?.url.pathname;
    const toPath = navigation.to?.url.pathname;
    if (fromPath && toPath && fromPath === toPath) {
      return;
    }

    return new Promise<void>((resolve) => {
      try {
        document.startViewTransition(async () => {
          resolve();
          await navigation.complete;
        });
      } catch {
        resolve();
      }
    });
  });

  function isProtectedMediaTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;
    return target.tagName === 'IMG' || Boolean(target.closest('[data-protected-media]'));
  }

  function handleContextMenu(event: MouseEvent) {
    if (isProtectedMediaTarget(event.target)) {
      event.preventDefault();
    }
  }

  function handleDragStart(event: DragEvent) {
    if (isProtectedMediaTarget(event.target)) {
      event.preventDefault();
    }
  }
</script>

<svelte:window oncontextmenu={handleContextMenu} ondragstart={handleDragStart} />

<RouteProgressBar />
{@render children()}
