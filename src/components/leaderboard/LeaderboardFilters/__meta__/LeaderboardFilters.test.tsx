import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { LeaderboardFilters } from '../index';

// Mock hooks
const mockNavigate = vi.fn();
const mockUseParams = vi.fn();
const mockUseGetBracketsQuery = vi.fn();

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => mockNavigate,
  useParams: () => mockUseParams(),
}));

vi.mock('@/api/brackets/getBrackets', () => ({
  useGetBracketsQuery: () => mockUseGetBracketsQuery(),
}));

// Mock Select components
vi.mock('@/components/ui/select', () => ({
  Select: ({ children, value, onValueChange }: any) => (
    <div data-testid="select-root" data-value={value}>
      <button onClick={() => onValueChange && onValueChange('bracket-2')}>
        {children}
      </button>
    </div>
  ),
  SelectTrigger: ({ children, id, className }: any) => (
    <div data-testid="select-trigger" id={id} className={className}>
      {children}
    </div>
  ),
  SelectValue: ({ placeholder }: any) => (
    <span data-testid="select-value">{placeholder}</span>
  ),
  SelectContent: ({ children }: any) => (
    <div data-testid="select-content">{children}</div>
  ),
  SelectItem: ({ children, value }: any) => (
    <div data-testid={`select-item-${value}`} data-value={value}>
      {children}
    </div>
  ),
}));

describe('LeaderboardFilters', () => {
  const mockBrackets = [
    {
      id: 'bracket-1',
      tournament: { name: 'March Madness 2024' },
      bracketSetting: { tournamentName: 'March Madness 2024' },
    },
    {
      id: 'bracket-2',
      tournament: { name: 'NBA Playoffs 2024' },
      bracketSetting: { tournamentName: 'NBA Playoffs 2024' },
    },
    {
      id: 'bracket-3',
      tournament: { name: 'World Cup 2024' },
      bracketSetting: { tournamentName: 'World Cup 2024' },
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseParams.mockReturnValue({ bracketId: 'bracket-1' });
    mockUseGetBracketsQuery.mockReturnValue({
      data: mockBrackets,
      isLoading: false,
    });
  });

  describe('Basic rendering', () => {
    it('should render the filter component with label', () => {
      render(<LeaderboardFilters />);

      expect(screen.getByText('Select your tournament:')).toBeInTheDocument();
    });

    it('should render select trigger with correct id', () => {
      render(<LeaderboardFilters />);

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toHaveAttribute('id', 'bracket-select');
    });

    it('should render select trigger with correct width class', () => {
      render(<LeaderboardFilters />);

      const trigger = screen.getByTestId('select-trigger');
      expect(trigger).toHaveClass('w-[250px]');
    });

    it('should render placeholder text', () => {
      render(<LeaderboardFilters />);

      expect(screen.getByText('Select bracket')).toBeInTheDocument();
    });

    it('should have correct container classes', () => {
      const { container } = render(<LeaderboardFilters />);

      const wrapper = container.querySelector('.mb-4.flex.items-center.gap-4');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Bracket options', () => {
    it('should render all bracket options', () => {
      render(<LeaderboardFilters />);

      expect(screen.getByText('March Madness 2024')).toBeInTheDocument();
      expect(screen.getByText('NBA Playoffs 2024')).toBeInTheDocument();
      expect(screen.getByText('World Cup 2024')).toBeInTheDocument();
    });

    it('should render correct number of bracket options', () => {
      render(<LeaderboardFilters />);

      expect(screen.getByTestId('select-item-bracket-1')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-bracket-2')).toBeInTheDocument();
      expect(screen.getByTestId('select-item-bracket-3')).toBeInTheDocument();
    });

    it('should display tournament names from bracket.tournament.name', () => {
      render(<LeaderboardFilters />);

      mockBrackets.forEach((bracket) => {
        expect(screen.getByText(bracket.tournament.name)).toBeInTheDocument();
      });
    });
  });

  describe('Current bracket selection', () => {
    it('should set current bracketId as selected value', () => {
      mockUseParams.mockReturnValue({ bracketId: 'bracket-2' });

      render(<LeaderboardFilters />);

      const selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toHaveAttribute('data-value', 'bracket-2');
    });

    it('should handle undefined bracketId', () => {
      mockUseParams.mockReturnValue({ bracketId: undefined });

      render(<LeaderboardFilters />);

      const selectRoot = screen.getByTestId('select-root');
      expect(selectRoot).toBeInTheDocument();
    });
  });

  describe('Navigation on change', () => {
    it('should call navigate when bracket is changed', async () => {
      const user = userEvent.setup();
      render(<LeaderboardFilters />);

      const button = screen.getByRole('button');
      await user.click(button);

      expect(mockNavigate).toHaveBeenCalledWith({
        to: '/leaderboard/$bracketId',
        params: { bracketId: 'bracket-2' },
      });
    });

    it('should navigate with correct route structure', async () => {
      const user = userEvent.setup();
      render(<LeaderboardFilters />);

      const button = screen.getByRole('button');
      await user.click(button);

      expect(mockNavigate).toHaveBeenCalledTimes(1);
      const callArgs = mockNavigate.mock.calls[0][0];
      expect(callArgs.to).toBe('/leaderboard/$bracketId');
      expect(callArgs.params).toEqual({ bracketId: 'bracket-2' });
    });
  });

  describe('Loading state', () => {
    it('should return null when loading', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: [],
        isLoading: true,
      });

      const { container } = render(<LeaderboardFilters />);

      expect(container.firstChild).toBeNull();
    });

    it('should not render filters when loading', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: mockBrackets,
        isLoading: true,
      });

      render(<LeaderboardFilters />);

      expect(
        screen.queryByText('Select your tournament:')
      ).not.toBeInTheDocument();
    });
  });

  describe('Empty brackets state', () => {
    it('should return null when brackets array is empty', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: [],
        isLoading: false,
      });

      const { container } = render(<LeaderboardFilters />);

      expect(container.firstChild).toBeNull();
    });

    it('should return null when brackets is null', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: null,
        isLoading: false,
      });

      const { container } = render(<LeaderboardFilters />);

      expect(container.firstChild).toBeNull();
    });

    it('should return null when brackets is undefined', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
      });

      const { container } = render(<LeaderboardFilters />);

      expect(container.firstChild).toBeNull();
    });
  });

  describe('Single bracket', () => {
    it('should render correctly with only one bracket', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: [mockBrackets[0]],
        isLoading: false,
      });

      render(<LeaderboardFilters />);

      expect(screen.getByText('March Madness 2024')).toBeInTheDocument();
      expect(screen.queryByText('NBA Playoffs 2024')).not.toBeInTheDocument();
    });
  });

  describe('Label accessibility', () => {
    it('should have label with htmlFor attribute', () => {
      render(<LeaderboardFilters />);

      const label = screen.getByText('Select your tournament:');
      expect(label).toHaveAttribute('for', 'bracket-select');
    });

    it('should have label with correct styling classes', () => {
      render(<LeaderboardFilters />);

      const label = screen.getByText('Select your tournament:');
      expect(label).toHaveClass('text-sm', 'font-medium');
    });
  });

  describe('Integration with query hook', () => {
    it('should use default empty array when data is undefined', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
      });

      const { container } = render(<LeaderboardFilters />);

      // Should return null due to empty array check
      expect(container.firstChild).toBeNull();
    });

    it('should handle query hook returning data correctly', () => {
      mockUseGetBracketsQuery.mockReturnValue({
        data: mockBrackets,
        isLoading: false,
      });

      render(<LeaderboardFilters />);

      expect(screen.getByText('Select your tournament:')).toBeInTheDocument();
      expect(screen.getAllByTestId(/^select-item-/).length).toBe(3);
    });
  });
});
