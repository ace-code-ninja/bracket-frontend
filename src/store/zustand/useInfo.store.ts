import { create } from 'zustand';

import { PageContentKey } from '@/api/page/getPageContent.ts';

interface InfoStore {
  // Uses for Info page tab management
  activeTab: PageContentKey;
  setActiveTab: (activeTab: PageContentKey) => void;
  // Track selected bracket for bracket-specific content
  selectedBracketId: string | null;
  setSelectedBracketId: (bracketId: string | null) => void;
}

export const useInfoStore = create<InfoStore>((set) => ({
  activeTab: 'how-to-play',
  setActiveTab: (activeTab: PageContentKey) => set({ activeTab }),
  selectedBracketId: null,
  setSelectedBracketId: (selectedBracketId: string | null) =>
    set({ selectedBracketId }),
}));
