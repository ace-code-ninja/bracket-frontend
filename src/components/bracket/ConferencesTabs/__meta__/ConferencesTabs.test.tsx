import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { vi } from 'vitest';

import ConferencesTabs from '../index';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { Tabs } from '@/components/ui/tabs.tsx';

const renderWithTabs = () =>
  render(
    <Tabs defaultValue='conference-1'>
      <ConferencesTabs />
    </Tabs>
  );

const mockCompetition = vi.hoisted(() => ({ id: 1, name: 'Test Competition' }));

const mockConferences = [
  {
    conferenceId: 1,
    name: 'East Conference',
    align: 'left',
    rounds: {},
  },
  {
    conferenceId: 2,
    name: 'West Conference',
    align: 'right',
    rounds: {},
  },
  {
    conferenceId: 3,
    name: 'Final Conference',
    align: 'center',
    rounds: {},
  },
];

const mockBracketSetting = {
  theme: {
    primaryColor: '#FF0000',
  },
};

const mockTranslate = vi.fn((_conference, field) => `Translated ${field}`);

vi.mock('@/hooks/useTranslateData.hook.ts', () => ({
  useTranslateData: () => mockTranslate,
}));

vi.mock('@/store/zustand/useGame.store.ts', () => ({
  useGameStore: () => ({
    selectedCompetition: mockCompetition,
  }),
}));

vi.mock('@/store/redux/hooks/useMatchesStore.hook.ts', () => ({
  useMatchesStore: vi.fn(),
}));

const defaultMatchesStore = {
  bracketSetting: mockBracketSetting,
  conferences: mockConferences,
  tabIndex: 0,
  setTabIndex: vi.fn(),
  setSelectedConferenceId: vi.fn(),
};

describe('ConferencesTabs', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useMatchesStore).mockReturnValue(defaultMatchesStore as any);
  });

  it('should render tabs container with correct styling', () => {
    renderWithTabs();

    const container = screen.getByRole('tablist').parentElement;
    expect(container).toHaveClass(
      'flex',
      'justify-center',
      'bg-navigation',
      'rounded-t-md',
      'py-2'
    );
  });

  it('should render TabsList with flex flex-wrap styling', () => {
    renderWithTabs();

    const tabsList = screen.getByRole('tablist');
    expect(tabsList).toHaveClass('flex', 'flex-wrap');
  });

  it('should render correct number of tabs', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
  });

  it('should render tabs with correct values', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    expect(tabs[0].id).toContain('conference-1');
    expect(tabs[1].id).toContain('conference-2');
    expect(tabs[2].id).toContain('conference-3');
  });

  it('should render translated conference names', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    expect(tabs[0]).toHaveTextContent('Translated name');
    expect(tabs[1]).toHaveTextContent('Translated name');
    expect(tabs[2]).toHaveTextContent('Translated name');
  });

  it('should call translate with correct parameters', () => {
    renderWithTabs();

    expect(mockTranslate).toHaveBeenCalledTimes(3);
    expect(mockTranslate).toHaveBeenCalledWith(mockConferences[0], 'name');
    expect(mockTranslate).toHaveBeenCalledWith(mockConferences[1], 'name');
    expect(mockTranslate).toHaveBeenCalledWith(mockConferences[2], 'name');
  });

  it('should apply active styling to selected tab', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    const activeTab = tabs[0]; // tabIndex is 0

    expect(activeTab).toHaveClass('font-bold');
    expect(activeTab).toHaveStyle({
      borderColor: '#FF0000',
      color: '#FF0000',
    });
  });

  it('should not apply active styling to inactive tabs', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    const inactiveTab1 = tabs[1]; // tabIndex is 0, so this is inactive
    const inactiveTab2 = tabs[2];

    expect(inactiveTab1).not.toHaveClass('font-bold');
    expect(inactiveTab1.style.borderColor).toBe('transparent');
    expect(inactiveTab1.style.color).not.toBe(mockBracketSetting.theme.primaryColor);

    expect(inactiveTab2).not.toHaveClass('font-bold');
    expect(inactiveTab2.style.borderColor).toBe('transparent');
    expect(inactiveTab2.style.color).not.toBe(mockBracketSetting.theme.primaryColor);
  });

  it('should apply base styling to all tabs', () => {
    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    tabs.forEach((tab) => {
      expect(tab).toHaveClass('rounded-none', 'uppercase', 'border-b-2');
    });
  });

  it('should render empty when no conferences', () => {
    vi.mocked(useMatchesStore).mockReturnValue({
      ...defaultMatchesStore,
      conferences: [],
    } as any);

    renderWithTabs();

    const tabs = screen.queryAllByRole('tab');
    expect(tabs).toHaveLength(0);
  });

  it('should handle different active tab index', () => {
    vi.mocked(useMatchesStore).mockReturnValue({
      ...defaultMatchesStore,
      tabIndex: 1,
    } as any);

    renderWithTabs();

    const tabs = screen.getAllByRole('tab');
    const activeTab = tabs[1];
    const inactiveTab1 = tabs[0];
    const inactiveTab2 = tabs[2];

    expect(activeTab).toHaveClass('font-bold');
    expect(activeTab).toHaveStyle({
      borderColor: '#FF0000',
      color: '#FF0000',
    });

    expect(inactiveTab1).not.toHaveClass('font-bold');
    expect(inactiveTab2).not.toHaveClass('font-bold');
  });

  it('should use different theme colors', () => {
    vi.mocked(useMatchesStore).mockReturnValue({
      ...defaultMatchesStore,
      bracketSetting: { theme: { primaryColor: '#00FF00' } },
    } as any);

    renderWithTabs();

    const activeTab = screen.getAllByRole('tab')[0];
    expect(activeTab).toHaveStyle({
      borderColor: '#00FF00',
      color: '#00FF00',
    });
  });

  it('should handle undefined bracketSetting theme', () => {
    vi.mocked(useMatchesStore).mockReturnValue({
      ...defaultMatchesStore,
      bracketSetting: {},
    } as any);

    renderWithTabs();

    const activeTab = screen.getAllByRole('tab')[0];
    // Should not throw error when theme is undefined
    expect(activeTab).toBeInTheDocument();
  });
});
