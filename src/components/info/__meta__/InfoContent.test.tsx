import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useGetPageContentQuery } from '@/api/page/getPageContent';

import { useInfoStore } from '@/store/zustand/useInfo.store';

import { InfoContent } from '../InfoContent';

// Mock dependencies
vi.mock('@/api/page/getPageContent', () => ({
  useGetPageContentQuery: vi.fn(),
}));

vi.mock('@/store/zustand/useInfo.store', () => ({
  useInfoStore: vi.fn(),
}));

vi.mock('html-react-parser', () => ({
  default: (html: string) => <div data-testid='parsed-html'>{html}</div>,
}));

vi.mock('lucide-react', () => ({
  Loader2: () => <div data-testid='loader'>Loading...</div>,
}));

const mockUseGetPageContentQuery = vi.mocked(useGetPageContentQuery);
const mockUseInfoStore = vi.mocked(useInfoStore);

describe('InfoContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Default mocks
    mockUseInfoStore.mockReturnValue({
      activeTab: 'rules',
      setActiveTab: vi.fn(),
      selectedBracketId: 'bracket-1',
      setSelectedBracketId: vi.fn(),
    } as unknown as ReturnType<typeof useInfoStore>);
  });

  it('renders loading state when data is loading', () => {
    mockUseGetPageContentQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
    } as any);

    render(<InfoContent />);

    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });

  it('renders parsed HTML content when data is loaded', () => {
    mockUseGetPageContentQuery.mockReturnValue({
      data: { text: '<h1>Rules Content</h1>' },
      isLoading: false,
    } as any);

    render(<InfoContent />);

    expect(screen.getByTestId('parsed-html')).toBeInTheDocument();
    expect(screen.getByTestId('parsed-html')).toHaveTextContent(
      '<h1>Rules Content</h1>'
    );
  });

  it('renders fallback message when no content is available', () => {
    mockUseGetPageContentQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
    } as any);

    render(<InfoContent />);

    expect(screen.getByTestId('parsed-html')).toHaveTextContent(
      'rules not added'
    );
  });

  it('calls useGetPageContentQuery with activeTab and selectedBracketId', () => {
    mockUseGetPageContentQuery.mockReturnValue({
      data: { text: 'Content' },
      isLoading: false,
    } as any);

    render(<InfoContent />);

    expect(mockUseGetPageContentQuery).toHaveBeenCalledWith(
      'rules',
      'bracket-1'
    );
  });

  it('calls useGetPageContentQuery with undefined when selectedBracketId is null', () => {
    mockUseInfoStore.mockReturnValue({
      activeTab: 'prizes',
      setActiveTab: vi.fn(),
      selectedBracketId: null,
      setSelectedBracketId: vi.fn(),
    } as unknown as ReturnType<typeof useInfoStore>);

    mockUseGetPageContentQuery.mockReturnValue({
      data: { text: 'Content' },
      isLoading: false,
    } as any);

    render(<InfoContent />);

    expect(mockUseGetPageContentQuery).toHaveBeenCalledWith(
      'prizes',
      undefined
    );
  });

  it('renders different content for different tabs', () => {
    mockUseInfoStore.mockReturnValue({
      activeTab: 'how-to-play',
      setActiveTab: vi.fn(),
      selectedBracketId: 'bracket-2',
      setSelectedBracketId: vi.fn(),
    } as unknown as ReturnType<typeof useInfoStore>);

    mockUseGetPageContentQuery.mockReturnValue({
      data: { text: '<p>How to play instructions</p>' },
      isLoading: false,
    } as any);

    render(<InfoContent />);

    expect(mockUseGetPageContentQuery).toHaveBeenCalledWith(
      'how-to-play',
      'bracket-2'
    );
    expect(screen.getByTestId('parsed-html')).toHaveTextContent(
      '<p>How to play instructions</p>'
    );
  });
});
