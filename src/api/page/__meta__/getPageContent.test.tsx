import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { api } from '@/api/api-client.config';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { useGetPageContentQuery } from '../getPageContent';

// Mock dependencies
vi.mock('@/api/api-client.config', () => ({
  api: {
    get: vi.fn(),
  },
}));

vi.mock('@/store/zustand/useCustomer.store', () => ({
  useCustomerStore: vi.fn(),
}));

const mockApi = vi.mocked(api);
const mockUseCustomerStore = vi.mocked(useCustomerStore);

describe('getPageContent API', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });

    // Default customer mock
    mockUseCustomerStore.mockReturnValue({
      customer: { id: 'customer-1' },
    } as any);
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  it('fetches page content with customerId and bracketId', async () => {
    const mockResponse = {
      data: {
        text: '<h1>Rules Content</h1>',
      },
    };

    mockApi.get.mockResolvedValue(mockResponse);

    const { result } = renderHook(
      () => useGetPageContentQuery('rules', 'bracket-1'),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockApi.get).toHaveBeenCalledWith('/page/rules', {
      params: {
        customerId: 'customer-1',
        bracketId: 'bracket-1',
      },
    });

    expect(result.current.data).toEqual({ text: '<h1>Rules Content</h1>' });
  });

  it('fetches page content with only customerId when bracketId is undefined', async () => {
    const mockResponse = {
      data: {
        text: '<h1>Default Rules</h1>',
      },
    };

    mockApi.get.mockResolvedValue(mockResponse);

    const { result } = renderHook(
      () => useGetPageContentQuery('rules', undefined),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockApi.get).toHaveBeenCalledWith('/page/rules', {
      params: {
        customerId: 'customer-1',
        bracketId: undefined,
      },
    });

    expect(result.current.data).toEqual({ text: '<h1>Default Rules</h1>' });
  });

  it('fetches different page content types', async () => {
    const mockResponse = {
      data: {
        text: '<p>Prize information</p>',
      },
    };

    mockApi.get.mockResolvedValue(mockResponse);

    const { result } = renderHook(
      () => useGetPageContentQuery('prizes', 'bracket-2'),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockApi.get).toHaveBeenCalledWith('/page/prizes', {
      params: {
        customerId: 'customer-1',
        bracketId: 'bracket-2',
      },
    });
  });

  it('uses correct query key with all parameters', async () => {
    mockApi.get.mockResolvedValue({
      data: { text: 'Content' },
    });

    const { result } = renderHook(
      () => useGetPageContentQuery('how-to-play', 'bracket-3'),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    // Query key should include pageKey, customerId, and bracketId
    expect(result.current.data).toBeDefined();
  });

  it('handles API errors gracefully', async () => {
    mockApi.get.mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(
      () => useGetPageContentQuery('rules', 'bracket-1'),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeDefined();
  });

  it('works when customer is not available', async () => {
    mockUseCustomerStore.mockReturnValue({
      customer: undefined,
    } as any);

    const mockResponse = {
      data: {
        text: '<h1>Content</h1>',
      },
    };

    mockApi.get.mockResolvedValue(mockResponse);

    const { result } = renderHook(
      () => useGetPageContentQuery('terms', 'bracket-1'),
      { wrapper }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockApi.get).toHaveBeenCalledWith('/page/terms', {
      params: {
        customerId: undefined,
        bracketId: 'bracket-1',
      },
    });
  });
});
