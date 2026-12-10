import { OVERVIEW_TOPIC_ID } from '../../domain/materials';
import type { GuideModalTab, ManualSectionId } from '../../domain/types';

export interface PendingGuidePrompt {
  text: string;
  recommendDeepThink?: boolean;
  nonce: number;
}

export class GuideModalController {
  open = $state(false);
  activeTab = $state<GuideModalTab>('library');
  selectedTopicId = $state<string>(OVERVIEW_TOPIC_ID);
  selectedManualSection = $state<ManualSectionId>('quickstart');
  pendingPrompt = $state<PendingGuidePrompt | null>(null);

  private promptCounter = 0;

  openLibrary(topicId?: string): void {
    this.activeTab = 'library';
    if (topicId) {
      this.selectedTopicId = topicId;
    }
    this.open = true;
  }

  openManual(section?: ManualSectionId): void {
    this.activeTab = 'manual';
    if (section) {
      this.selectedManualSection = section;
    }
    this.open = true;
  }

  close(): void {
    this.open = false;
  }

  setTab(tab: GuideModalTab): void {
    this.activeTab = tab;
  }

  selectTopic(topicId: string): void {
    this.selectedTopicId = topicId;
  }

  selectManualSection(section: ManualSectionId): void {
    this.selectedManualSection = section;
  }

  pickPrompt(text: string, recommendDeepThink = false): void {
    this.promptCounter += 1;
    this.pendingPrompt = {
      text,
      recommendDeepThink,
      nonce: this.promptCounter,
    };
    this.open = false;
  }

  clearPendingPrompt(): void {
    this.pendingPrompt = null;
  }
}

export const guideModalController = new GuideModalController();
