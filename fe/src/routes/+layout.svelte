<script lang="ts">
  import '../app.css';

  let { children } = $props();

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

{@render children()}
