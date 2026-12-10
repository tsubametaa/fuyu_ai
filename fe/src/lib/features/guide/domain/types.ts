export type GuideModalTab = 'library' | 'manual';

export type ManualSectionId = 'quickstart' | 'features' | 'prompting' | 'ethics';

export type MaterialPromptLevel = 'dasar' | 'analogi' | 'latihan';

export type GuideIconName =
  | 'bot'
  | 'cpu'
  | 'code'
  | 'brain'
  | 'message'
  | 'shield'
  | 'layers'
  | 'file-text'
  | 'book-open'
  | 'compass';

export interface MaterialPrompt {
  id: string;
  level: MaterialPromptLevel;
  question: string;
  recommendDeepThink?: boolean;
}

export interface MaterialTopic {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  icon: GuideIconName;
  summary: string;
  mascotMessage: string;
  mascotTip: string;
  keywords: string[];
  prompts: MaterialPrompt[];
}

export interface AiCapability {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: GuideIconName;
}

export interface ManualStep {
  step: number;
  title: string;
  description: string;
  badge: string;
}

export interface ManualAccordionItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
  tip?: string;
}

export interface PromptComparison {
  id: string;
  topic: string;
  weak: string;
  strong: string;
  reason: string;
}

export interface ManualNavSection {
  id: ManualSectionId;
  label: string;
  badge: string;
  mascotMessage: string;
  mascotTip: string;
}
