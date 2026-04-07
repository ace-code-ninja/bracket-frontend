import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as dateUtils from '@/utils/date.utils';

import { Card } from '../index';

// Mock child components
vi.mock('../TimerContent', () => ({
  TimerContent: ({
    openSelectionsUtc,
    closeSelectionsUtc,
  }: {
    openSelectionsUtc?: string;
    closeSelectionsUtc?: string;
  }) => (
    <div data-testid='timer-content'>
      Timer: {openSelectionsUtc} - {closeSelectionsUtc}
    </div>
  ),
}));

vi.mock('../ButtonsBlock', () => ({
  ButtonsBlock: ({
    competition,
    openSelectionsUtc,
    closeSelectionsUtc,
  }: {
    competition: string;
    openSelectionsUtc: string;
    closeSelectionsUtc: string;
  }) => (
    <div data-testid='buttons-block'>
      Buttons: {competition} | {openSelectionsUtc} - {closeSelectionsUtc}
    </div>
  ),
}));

// Mock date utils
vi.mock('@/utils/date.utils', () => ({
  isDateBeforeNow: vi.fn(),
}));

const createMockCardProps = (overrides: any = {}) => ({
  id: 'bracket-1',
  title: 'March Madness 2026',
  description: 'Make your picks!',
  descriptionLine2: 'Win prizes!',
  backgroundClass: 'bg-primary',
  imageUrl: 'https://example.com/image.jpg',
  opensAt: '2026-03-01T00:00:00Z',
  closesAt: '2026-04-01T00:00:00Z',
  name: 'Test Bracket',
  status: 'active' as const,
  tournamentStart: '2026-03-15T00:00:00Z',
  tournamentEnd: '2026-04-15T00:00:00Z',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-15T00:00:00Z',
  theme: {
    id: 'theme-1',
    themeMode: 'dark' as const,
    primaryColor: '#FF0000',
    logoUrl: null,
    backgroundUrl: null,
  },
  tournament: {
    id: 'tournament-1',
    name: 'Tournament',
    description: '',
    bracketSize: 64,
    teams: [],
    brackets: [],
    tournamentStart: '',
    tournamentEnd: '',
    createdAt: '',
    updatedAt: '',
    twoSided: false,
    rounds: [],
  },
  customer: null,
  template: {
    id: 'template-1',
    name: 'Template',
    description: '',
    twoSided: false,
    bracketSize: 64,
    points: 100,
    tiebreakerQuestion: '',
    tiebreakerAnswer: null,
  },
  ...overrides,
});

describe('Card', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders card with title and image', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    render(<Card {...createMockCardProps()} />);

    expect(screen.getByText('March Madness 2026')).toBeInTheDocument();
    expect(screen.getByAltText('March Madness 2026')).toHaveAttribute(
      'src',
      'https://example.com/image.jpg'
    );
  });

  it('renders description when selections are not closed', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    render(<Card {...createMockCardProps()} />);

    expect(screen.getByText(/Make your picks!/)).toBeInTheDocument();
  });

  it('hides description when selections are closed', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(true);

    render(<Card {...createMockCardProps()} />);

    expect(screen.queryByText(/Make your picks!/)).not.toBeInTheDocument();
  });

  it('renders TimerContent with correct props', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    render(<Card {...createMockCardProps()} />);

    expect(screen.getByTestId('timer-content')).toBeInTheDocument();
    expect(screen.getByTestId('timer-content')).toHaveTextContent(
      '2026-03-01T00:00:00Z'
    );
    expect(screen.getByTestId('timer-content')).toHaveTextContent(
      '2026-04-01T00:00:00Z'
    );
  });

  it('renders ButtonsBlock with correct props', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    render(<Card {...createMockCardProps()} />);

    expect(screen.getByTestId('buttons-block')).toBeInTheDocument();
    expect(screen.getByTestId('buttons-block')).toHaveTextContent('bracket-1');
  });

  it('applies background class correctly', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    const { container } = render(
      <Card {...createMockCardProps({ backgroundClass: 'bg-custom-color' })} />
    );

    expect(container.firstChild).toHaveClass('bg-custom-color');
  });

  it('renders without descriptionLine2 when not provided', () => {
    vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

    render(<Card {...createMockCardProps({ descriptionLine2: undefined })} />);

    expect(screen.getByText(/Make your picks!/)).toBeInTheDocument();
  });

  describe('Card structure and layout', () => {
    it('renders card with correct ID attribute', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      expect(container.querySelector('#card-bracket-1')).toBeInTheDocument();
    });

    it('applies flex layout classes for proper structure', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('flex');
      expect(card).toHaveClass('flex-col');
    });

    it('applies rounded corners and shadow', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('rounded-2xl');
      expect(card).toHaveClass('shadow-xl');
    });

    it('has minimum width constraint', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const card = container.firstChild as HTMLElement;
      expect(card).toHaveClass('min-w-[300px]');
    });
  });

  describe('Image rendering', () => {
    it('renders image with correct height', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const imageContainer = container.querySelector('.h-\\[150px\\]');
      expect(imageContainer).toBeInTheDocument();
    });

    it('does not render image when imageUrl is empty', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      render(<Card {...createMockCardProps({ imageUrl: '' })} />);

      expect(
        screen.queryByAltText('March Madness 2026')
      ).not.toBeInTheDocument();
    });

    it('renders image with object-cover class', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      render(<Card {...createMockCardProps()} />);

      const image = screen.getByAltText('March Madness 2026');
      expect(image).toHaveClass('object-cover');
    });
  });

  describe('Content layout', () => {
    it('renders title with heading-2 class', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const title = container.querySelector('h2');
      expect(title).toHaveClass('heading-2');
      expect(title).toHaveTextContent('March Madness 2026');
    });

    it('renders description container with fixed height', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const descContainer = container.querySelector('.h-10');
      expect(descContainer).toBeInTheDocument();
    });

    it('renders spacer for flex layout', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const spacer = container.querySelector('.flex-grow');
      expect(spacer).toBeInTheDocument();
    });

    it('renders buttons block with flex-shrink-0', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      const { container } = render(<Card {...createMockCardProps()} />);

      const buttonsContainer = container.querySelector('.flex-shrink-0');
      expect(buttonsContainer).toBeInTheDocument();
      expect(buttonsContainer).toContainElement(
        screen.getByTestId('buttons-block')
      );
    });
  });

  describe('Edge cases', () => {
    it('handles missing opensAt gracefully', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      render(<Card {...createMockCardProps({ opensAt: undefined })} />);

      expect(screen.getByTestId('buttons-block')).toHaveTextContent(
        'bracket-1'
      );
      expect(screen.getByTestId('buttons-block')).toHaveTextContent(
        '2026-04-01T00:00:00Z'
      );
    });

    it('handles missing closesAt gracefully', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      render(<Card {...createMockCardProps({ closesAt: undefined })} />);

      expect(screen.getByTestId('buttons-block')).toBeInTheDocument();
    });

    it('renders without description when not provided', () => {
      vi.mocked(dateUtils.isDateBeforeNow).mockReturnValue(false);

      render(<Card {...createMockCardProps({ description: '' })} />);

      expect(screen.queryByText(/Make your picks!/)).not.toBeInTheDocument();
    });
  });
});
