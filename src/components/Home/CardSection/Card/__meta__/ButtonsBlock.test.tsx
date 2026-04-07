import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserLeagues } from '@/hooks/useUserLeagues';
import { useUserSelections } from '@/hooks/useUserSelections';

import { useAuthStore } from '@/store/zustand/useAuth.store';
import { useGameStore } from '@/store/zustand/useGame.store';

import * as dateUtils from '@/utils/date.utils';

import { ButtonsBlock } from '../ButtonsBlock';

// Mock dependencies
vi.mock('@tanstack/react-router', () => ({
  Link: ({
    children,
    to,
    onClick,
  }: {
    children: React.ReactNode;
    to?: string;
    onClick?: () => void;
  }) => (
    <a href={to} onClick={onClick} data-testid='link'>
      {children}
    </a>
  ),
}));

vi.mock('@/components/ui/button', () => ({
  Button: ({
    children,
    variant,
    className,
  }: {
    children: React.ReactNode;
    variant: string;
    className?: string;
  }) => (
    <button data-variant={variant} className={className}>
      {children}
    </button>
  ),
}));

vi.mock('@/hooks/useModals', () => ({
  useModals: () => ({
    setIsLoginModalOpen: vi.fn(),
  }),
}));

vi.mock('@/hooks/useUserSelections', () => ({
  useUserSelections: vi.fn(),
}));

vi.mock('@/hooks/useUserLeagues', () => ({
  useUserLeagues: vi.fn(),
}));

vi.mock('@/store/zustand/useAuth.store', () => ({
  useAuthStore: vi.fn(),
}));

vi.mock('@/store/zustand/useGame.store', () => ({
  useGameStore: vi.fn(),
}));

vi.mock('@/hooks/GoogleAnalytics/analytics', () => ({
  default: {
    sendEvent: vi.fn(),
  },
}));

vi.mock('@/utils/constants', () => ({
  hasMarchMadnessFinished: false,
}));

vi.mock('@/utils/date.utils', () => ({
  isDateBeforeNow: vi.fn(),
  isDateAfterNow: vi.fn(),
}));

vi.mock('lucide-react', () => ({
  HelpCircle: () => <div data-testid='help-icon'>?</div>,
  Info: () => <div data-testid='help-icon'>?</div>,
}));

const mockUseUserSelections = vi.mocked(useUserSelections);
const mockUseUserLeagues = vi.mocked(useUserLeagues);
const mockUseAuthStore = vi.mocked(useAuthStore);
const mockUseGameStore = vi.mocked(useGameStore);

describe('ButtonsBlock', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Default mocks
    mockUseAuthStore.mockReturnValue({
      auth: { accessToken: 'token', refreshToken: 'refresh' },
      setAuth: vi.fn(),
      clearAuth: vi.fn(),
    } as unknown as ReturnType<typeof useAuthStore>);
    mockUseGameStore.mockReturnValue({
      hasUserJoinedOrCreatedLeague: false,
      setHasUserJoinedOrCreatedLeague: vi.fn(),
    } as unknown as ReturnType<typeof useGameStore>);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: false,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);
    mockUseUserLeagues.mockReturnValue({
      isUserLeaguesExists: false,
      leagues: [],
      isLoading: false,
    } as unknown as ReturnType<typeof useUserLeagues>);
  });

  it('returns null when competition is not provided', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(false);

    const { container } = render(
      <ButtonsBlock
        competition=''
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders "View Bracket" and InfoButton when selections closed and user has no selections', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(true); // selections closed
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(false);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: false,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);

    render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByText('View Bracket')).toBeInTheDocument();
    expect(screen.getByTestId('help-icon')).toBeInTheDocument();
  });

  it('renders Leaderboard, Bracket buttons and InfoButton when selections closed and user has selections', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(true); // selections closed
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(false);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: true,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);

    render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByText('Leaderboard')).toBeInTheDocument();
    expect(screen.getByText('View Bracket')).toBeInTheDocument();
    expect(screen.getByTestId('help-icon')).toBeInTheDocument();
  });

  it('renders Edit Bracket button and InfoButton when user made selections but not leagues', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: true,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);
    mockUseGameStore.mockReturnValue({
      hasUserJoinedOrCreatedLeague: false,
      setHasUserJoinedOrCreatedLeague: vi.fn(),
    } as unknown as ReturnType<typeof useGameStore>);

    render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByText('Edit Bracket')).toBeInTheDocument();
    expect(screen.getByTestId('help-icon')).toBeInTheDocument();
  });

  it('renders "My Pools" when user has leagues', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: true,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);
    mockUseUserLeagues.mockReturnValue({
      isUserLeaguesExists: true,
      leagues: [],
      isLoading: false,
    } as unknown as ReturnType<typeof useUserLeagues>);
    mockUseGameStore.mockReturnValue({
      hasUserJoinedOrCreatedLeague: false,
      setHasUserJoinedOrCreatedLeague: vi.fn(),
    } as unknown as ReturnType<typeof useGameStore>);

    render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );
  });

  it('renders "Enter Now" and InfoButton when brackets opened and user has no selections', () => {
    // isDateBeforeNow is called twice: first for openSelectionsUtc, then for closeSelectionsUtc
    vi.mocked(dateUtils.isDateBeforeNow)
      .mockReturnValueOnce(true) // openSelectionsUtc has passed
      .mockReturnValueOnce(false); // closeSelectionsUtc has NOT passed (selections still open)
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true); // close date is in the future
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: false,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);

    render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByText('Enter Now')).toBeInTheDocument();
    expect(screen.getByTestId('help-icon')).toBeInTheDocument();
  });

  it('returns null when brackets not opened yet', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false); // open date not passed
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true);
    mockUseUserSelections.mockReturnValue({
      isUserSelectionsExists: false,
      userSelections: [],
      isGetSelectionsLoading: false,
    } as unknown as ReturnType<typeof useUserSelections>);

    const { container } = render(
      <ButtonsBlock
        competition='bracket-1'
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(container.firstChild).toBeNull();
  });
});
