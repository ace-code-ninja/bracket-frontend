import { useSearch } from '@tanstack/react-router';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useGetCustomerQuery } from '@/api/customer/getCustomerBySlug';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { CustomerProvider } from '../Customer.provider';

// Mock dependencies
vi.mock('@tanstack/react-router', () => ({
  useSearch: vi.fn(),
}));

vi.mock('@/api/customer/getCustomerBySlug', () => ({
  useGetCustomerQuery: vi.fn(),
}));

vi.mock('@/store/zustand/useCustomer.store', () => ({
  useCustomerStore: vi.fn(),
}));

vi.mock('@/utils/logger', () => ({
  logger: {
    info: vi.fn(),
  },
}));

const mockUseSearch = vi.mocked(useSearch);
const mockUseGetCustomerQuery = vi.mocked(useGetCustomerQuery);
const mockUseCustomerStore = vi.mocked(useCustomerStore);

describe('CustomerProvider', () => {
  const mockSetSlug = vi.fn();
  const mockSetCustomer = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    // Default mocks
    mockUseSearch.mockReturnValue({ slug: '' });

    mockUseCustomerStore.mockReturnValue({
      slug: '',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    mockUseGetCustomerQuery.mockReturnValue({
      data: undefined,
      isError: false,
    } as unknown as ReturnType<typeof useGetCustomerQuery>);

    // Mock window.location
    Object.defineProperty(window, 'location', {
      value: {
        host: 'localhost:3000',
        search: '',
        pathname: '/',
      },
      writable: true,
    });

    // Mock window.history.replaceState
    window.history.replaceState = vi.fn();
  });

  it('renders loading state when slug is not set', () => {
    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(screen.getByText('Loading')).toBeInTheDocument();
    expect(
      screen.getByText('Please wait while we set things up...')
    ).toBeInTheDocument();
    expect(screen.queryByText('Child Content')).not.toBeInTheDocument();
  });

  it('renders loading state when slug is set but no customer data', () => {
    mockUseCustomerStore.mockReturnValue({
      slug: 'test-customer',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(screen.getByText('Loading')).toBeInTheDocument();
    expect(screen.queryByText('Child Content')).not.toBeInTheDocument();
  });

  it('renders error state when isError is true', () => {
    mockUseCustomerStore.mockReturnValue({
      slug: 'test-customer',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    mockUseGetCustomerQuery.mockReturnValue({
      data: undefined,
      isError: true,
    } as unknown as ReturnType<typeof useGetCustomerQuery>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
    expect(
      screen.getByText(/We couldn't find the content you're looking for/)
    ).toBeInTheDocument();
    expect(screen.getByText('Error 404')).toBeInTheDocument();
    expect(screen.queryByText('Child Content')).not.toBeInTheDocument();
  });

  it('renders children when slug is set and customer data exists', () => {
    mockUseCustomerStore.mockReturnValue({
      slug: 'test-customer',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    mockUseGetCustomerQuery.mockReturnValue({
      data: { id: '1', name: 'Test Customer' },
      isError: false,
    } as unknown as ReturnType<typeof useGetCustomerQuery>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(screen.getByText('Child Content')).toBeInTheDocument();
    expect(screen.queryByText('Loading')).not.toBeInTheDocument();
    expect(screen.queryByText('Page Not Found')).not.toBeInTheDocument();
  });

  it('extracts slug from hostname in production', () => {
    Object.defineProperty(window, 'location', {
      value: {
        host: 'acme.example.com',
        search: '',
        pathname: '/',
      },
      writable: true,
    });

    mockUseCustomerStore.mockReturnValue({
      slug: '',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(mockSetSlug).toHaveBeenCalledWith('acme');
  });

  it('extracts slug from query param in development', () => {
    mockUseSearch.mockReturnValue({ slug: 'dev-customer' });

    Object.defineProperty(window, 'location', {
      value: {
        host: 'localhost:3000',
        search: '?customer=dev-customer',
        pathname: '/',
      },
      writable: true,
    });

    mockUseCustomerStore.mockReturnValue({
      slug: '',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(mockSetSlug).toHaveBeenCalledWith('dev-customer');
  });

  it('calls setCustomer when customer data is available', () => {
    const customerData = { id: '1', name: 'Test Customer', slug: 'test' };

    mockUseCustomerStore.mockReturnValue({
      slug: 'test-customer',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    mockUseGetCustomerQuery.mockReturnValue({
      data: customerData,
      isError: false,
    } as unknown as ReturnType<typeof useGetCustomerQuery>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(mockSetCustomer).toHaveBeenCalledWith(customerData);
  });

  it('cleans up URL query params in development mode', () => {
    mockUseSearch.mockReturnValue({ slug: 'dev-customer' });

    Object.defineProperty(window, 'location', {
      value: {
        host: 'localhost:3000',
        search: '?customer=dev-customer&other=param',
        pathname: '/some-path',
      },
      writable: true,
    });

    mockUseCustomerStore.mockReturnValue({
      slug: '',
      setSlug: mockSetSlug,
      setCustomer: mockSetCustomer,
    } as unknown as ReturnType<typeof useCustomerStore>);

    render(
      <CustomerProvider>
        <div>Child Content</div>
      </CustomerProvider>
    );

    expect(window.history.replaceState).toHaveBeenCalled();
  });
});
