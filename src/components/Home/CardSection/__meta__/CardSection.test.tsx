import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CardsSection } from '../index';
import type { CardProps } from '../types';
import { useCardsData } from '../useCardsData';

// Mock useCardsData hook
vi.mock('../useCardsData', () => ({
  useCardsData: vi.fn(),
}));

// Mock Card component to simplify testing
vi.mock('../Card', () => ({
  Card: ({ title, id }: CardProps) => (
    <div data-testid='card' data-bracket-id={id}>
      {title}
    </div>
  ),
}));

const mockUseCardsData = vi.mocked(useCardsData);

const createMockCardData = (overrides: Partial<CardProps> = {}): CardProps => ({
  id: 'bracket-1',
  title: 'Test Tournament',
  description: 'Test description',
  backgroundClass: 'bg-primary',
  imageUrl: 'https://example.com/image.jpg',
  ...overrides,
});

describe('CardsSection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders empty when no cards data', () => {
    mockUseCardsData.mockReturnValue([]);

    render(<CardsSection />);

    expect(screen.queryAllByTestId('card')).toHaveLength(0);
  });

  it('renders single card correctly', () => {
    const mockCard = createMockCardData({
      id: 'bracket-1',
      title: 'March Madness 2026',
    });

    mockUseCardsData.mockReturnValue([mockCard]);

    render(<CardsSection />);

    expect(screen.getByTestId('card')).toBeInTheDocument();
    expect(screen.getByText('March Madness 2026')).toBeInTheDocument();
  });

  it('renders multiple cards correctly', () => {
    const mockCards = [
      createMockCardData({ id: 'bracket-1', title: 'Tournament A' }),
      createMockCardData({ id: 'bracket-2', title: 'Tournament B' }),
      createMockCardData({ id: 'bracket-3', title: 'Tournament C' }),
    ];

    mockUseCardsData.mockReturnValue(mockCards);

    render(<CardsSection />);

    const cards = screen.getAllByTestId('card');
    expect(cards).toHaveLength(3);
    expect(screen.getByText('Tournament A')).toBeInTheDocument();
    expect(screen.getByText('Tournament B')).toBeInTheDocument();
    expect(screen.getByText('Tournament C')).toBeInTheDocument();
  });

  it('passes bracketId to Card component', () => {
    const mockCard = createMockCardData({
      id: 'test-bracket-id',
      title: 'Test',
    });

    mockUseCardsData.mockReturnValue([mockCard]);

    render(<CardsSection />);

    const card = screen.getByTestId('card');
    expect(card).toHaveAttribute('data-bracket-id', 'test-bracket-id');
  });

  it('renders container with correct styling classes', () => {
    mockUseCardsData.mockReturnValue([]);

    const { container } = render(<CardsSection />);

    const outerDiv = container.firstChild as HTMLElement;
    expect(outerDiv).toHaveClass(
      'py-8',
      'px-4',
      'md:py-12',
      'lg:px-8',
      'max-w-[950px]',
      'mx-auto'
    );
  });
});
