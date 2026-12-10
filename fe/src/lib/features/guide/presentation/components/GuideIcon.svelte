<script lang="ts">
  import {
    BookOpen,
    BotMessageSquare,
    Brain,
    Code2,
    Compass,
    Cpu,
    FileText,
    Layers,
    MessageSquare,
    ShieldCheck,
  } from '@lucide/svelte';
  import type { GuideIconName } from '../../domain/types';

  interface Props {
    name: GuideIconName;
    class?: string;
  }

  let { name, class: className = 'h-4 w-4' }: Props = $props();
</script>

{#if name === 'bot'}
  <BotMessageSquare class={className} aria-hidden="true" />
{:else if name === 'cpu'}
  <Cpu class={className} aria-hidden="true" />
{:else if name === 'code'}
  <Code2 class={className} aria-hidden="true" />
{:else if name === 'brain'}
  <Brain class={className} aria-hidden="true" />
{:else if name === 'message'}
  <MessageSquare class={className} aria-hidden="true" />
{:else if name === 'shield'}
  <ShieldCheck class={className} aria-hidden="true" />
{:else if name === 'layers'}
  <Layers class={className} aria-hidden="true" />
{:else if name === 'file-text'}
  <FileText class={className} aria-hidden="true" />
{:else if name === 'compass'}
  <Compass class={className} aria-hidden="true" />
{:else}
  <BookOpen class={className} aria-hidden="true" />
{/if}
