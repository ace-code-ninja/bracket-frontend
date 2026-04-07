import { beforeEach, describe, expect, it } from 'vitest';

import { useInfoStore } from '../useInfo.store';

describe('useInfoStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useInfoStore.setState({
      activeTab: 'how-to-play',
      selectedBracketId: null,
    });
  });

  describe('Initial state', () => {
    it('should have how-to-play as default active tab', () => {
      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('how-to-play');
    });

    it('should have null as default selectedBracketId', () => {
      const { selectedBracketId } = useInfoStore.getState();
      expect(selectedBracketId).toBeNull();
    });

    it('should have setActiveTab function defined', () => {
      const { setActiveTab } = useInfoStore.getState();
      expect(setActiveTab).toBeDefined();
      expect(typeof setActiveTab).toBe('function');
    });

    it('should have setSelectedBracketId function defined', () => {
      const { setSelectedBracketId } = useInfoStore.getState();
      expect(setSelectedBracketId).toBeDefined();
      expect(typeof setSelectedBracketId).toBe('function');
    });
  });

  describe('setActiveTab', () => {
    it('should set active tab to how-to-play', () => {
      useInfoStore.getState().setActiveTab('how-to-play');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('how-to-play');
    });

    it('should set active tab to rules', () => {
      useInfoStore.getState().setActiveTab('rules');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('rules');
    });

    it('should set active tab to prizes', () => {
      useInfoStore.getState().setActiveTab('prizes');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('prizes');
    });

    it('should set active tab to terms', () => {
      useInfoStore.getState().setActiveTab('terms');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('terms');
    });

    it('should update active tab when called multiple times', () => {
      useInfoStore.getState().setActiveTab('how-to-play');
      expect(useInfoStore.getState().activeTab).toBe('how-to-play');

      useInfoStore.getState().setActiveTab('rules');
      expect(useInfoStore.getState().activeTab).toBe('rules');

      useInfoStore.getState().setActiveTab('prizes');
      expect(useInfoStore.getState().activeTab).toBe('prizes');
    });

    it('should handle switching between tabs', () => {
      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setActiveTab('terms');
      useInfoStore.getState().setActiveTab('how-to-play');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('how-to-play');
    });

    it('should handle setting same tab multiple times', () => {
      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setActiveTab('rules');

      const { activeTab } = useInfoStore.getState();
      expect(activeTab).toBe('rules');
    });
  });

  describe('setSelectedBracketId', () => {
    it('should set selectedBracketId to a bracket ID', () => {
      useInfoStore.getState().setSelectedBracketId('bracket-1');

      const { selectedBracketId } = useInfoStore.getState();
      expect(selectedBracketId).toBe('bracket-1');
    });

    it('should update selectedBracketId when called multiple times', () => {
      useInfoStore.getState().setSelectedBracketId('bracket-1');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-1');

      useInfoStore.getState().setSelectedBracketId('bracket-2');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-2');

      useInfoStore.getState().setSelectedBracketId('bracket-3');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-3');
    });

    it('should set selectedBracketId to null', () => {
      useInfoStore.getState().setSelectedBracketId('bracket-1');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-1');

      useInfoStore.getState().setSelectedBracketId(null);
      expect(useInfoStore.getState().selectedBracketId).toBeNull();
    });

    it('should handle switching between bracket IDs', () => {
      useInfoStore.getState().setSelectedBracketId('bracket-1');
      useInfoStore.getState().setSelectedBracketId('bracket-2');
      useInfoStore.getState().setSelectedBracketId('bracket-3');

      const { selectedBracketId } = useInfoStore.getState();
      expect(selectedBracketId).toBe('bracket-3');
    });

    it('should maintain selectedBracketId independently from activeTab', () => {
      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setSelectedBracketId('bracket-1');

      expect(useInfoStore.getState().activeTab).toBe('rules');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-1');

      useInfoStore.getState().setActiveTab('prizes');
      expect(useInfoStore.getState().activeTab).toBe('prizes');
      expect(useInfoStore.getState().selectedBracketId).toBe('bracket-1');
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on tab change', () => {
      let notificationCount = 0;

      const unsubscribe = useInfoStore.subscribe(() => {
        notificationCount++;
      });

      useInfoStore.getState().setActiveTab('rules');
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify for each tab change', () => {
      let notificationCount = 0;

      const unsubscribe = useInfoStore.subscribe(() => {
        notificationCount++;
      });

      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setActiveTab('prizes');
      useInfoStore.getState().setActiveTab('terms');

      expect(notificationCount).toBe(3);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useInfoStore.subscribe(() => {
        notificationCount++;
      });

      useInfoStore.getState().setActiveTab('rules');
      expect(notificationCount).toBe(1);

      unsubscribe();

      useInfoStore.getState().setActiveTab('prizes');
      expect(notificationCount).toBe(1);
    });

    it('should support multiple subscribers', () => {
      let count1 = 0;
      let count2 = 0;

      const unsubscribe1 = useInfoStore.subscribe(() => {
        count1++;
      });

      const unsubscribe2 = useInfoStore.subscribe(() => {
        count2++;
      });

      useInfoStore.getState().setActiveTab('rules');

      expect(count1).toBe(1);
      expect(count2).toBe(1);

      unsubscribe1();
      unsubscribe2();
    });
  });

  describe('Tab navigation scenarios', () => {
    it('should handle complete tab navigation flow', () => {
      // Start at how-to-play
      expect(useInfoStore.getState().activeTab).toBe('how-to-play');

      // Navigate to rules
      useInfoStore.getState().setActiveTab('rules');
      expect(useInfoStore.getState().activeTab).toBe('rules');

      // Navigate to prizes
      useInfoStore.getState().setActiveTab('prizes');
      expect(useInfoStore.getState().activeTab).toBe('prizes');

      // Navigate to terms
      useInfoStore.getState().setActiveTab('terms');
      expect(useInfoStore.getState().activeTab).toBe('terms');

      // Navigate back to how-to-play
      useInfoStore.getState().setActiveTab('how-to-play');
      expect(useInfoStore.getState().activeTab).toBe('how-to-play');
    });

    it('should maintain state consistency', () => {
      const tabs: Array<'how-to-play' | 'rules' | 'prizes' | 'terms'> = [
        'how-to-play',
        'rules',
        'prizes',
        'terms',
      ];

      tabs.forEach((tab) => {
        useInfoStore.getState().setActiveTab(tab);
        expect(useInfoStore.getState().activeTab).toBe(tab);
      });
    });

    it('should handle rapid tab switching', () => {
      useInfoStore.getState().setActiveTab('rules');
      useInfoStore.getState().setActiveTab('prizes');
      useInfoStore.getState().setActiveTab('terms');
      useInfoStore.getState().setActiveTab('how-to-play');
      useInfoStore.getState().setActiveTab('rules');

      expect(useInfoStore.getState().activeTab).toBe('rules');
    });
  });

  describe('State persistence', () => {
    it('should maintain tab selection across multiple operations', () => {
      useInfoStore.getState().setActiveTab('prizes');

      const state1 = useInfoStore.getState();
      expect(state1.activeTab).toBe('prizes');

      const state2 = useInfoStore.getState();
      expect(state2.activeTab).toBe('prizes');
    });

    it('should allow reading state without changing it', () => {
      useInfoStore.getState().setActiveTab('terms');

      const tab1 = useInfoStore.getState().activeTab;
      const tab2 = useInfoStore.getState().activeTab;
      const tab3 = useInfoStore.getState().activeTab;

      expect(tab1).toBe('terms');
      expect(tab2).toBe('terms');
      expect(tab3).toBe('terms');
    });
  });
});
