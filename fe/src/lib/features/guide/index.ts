export type {
  AiCapability,
  GuideIconName,
  GuideModalTab,
  ManualAccordionItem,
  ManualNavSection,
  ManualSectionId,
  ManualStep,
  MaterialPrompt,
  MaterialPromptLevel,
  MaterialTopic,
  PromptComparison,
} from './domain/types';

export {
  AI_CAPABILITIES,
  MATERIAL_TOPICS,
  OVERVIEW_MASCOT,
  OVERVIEW_TOPIC_ID,
  findMaterialTopic,
} from './domain/materials';

export {
  ETHICS_GUIDELINES,
  MANUAL_ACCORDION_ITEMS,
  MANUAL_NAV_SECTIONS,
  MANUAL_STEPS,
  PROMPT_COMPARISONS,
  findManualSection,
} from './domain/manual';

export {
  GuideModalController,
  guideModalController,
  type PendingGuidePrompt,
} from './presentation/state/guideModal.svelte';

export { default as GuideModal } from './presentation/components/GuideModal.svelte';
