import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useGetUserProfileQuery } from '@/api/auth/get-user.api';

import { useModals } from '@/hooks/useModals';

import { useProfileRedirect } from '../useProfileRedirect';

// Mock the dependencies
vi.mock('@/api/auth/get-user.api', () => ({
  useGetUserProfileQuery: vi.fn(),
}));

vi.mock('@/hooks/useModals', () => ({
  useModals: vi.fn(),
}));

describe('useProfileRedirect', () => {
  const mockSetIsProfileRedirectModalOpen = vi.fn();
  const mockModalsHook = {
    isProfileRedirectModalOpen: false,
    setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useModals as any).mockReturnValue(mockModalsHook);
  });

  describe('Loading state', () => {
    it('should not open modal while loading user profile', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: null,
        isLoading: true,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();
    });

    it('should not open modal if no user profile data', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: null,
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();
    });
  });

  describe('Profile with complete name', () => {
    it('should not open modal when user has both firstName and lastName', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();
    });
  });

  describe('Profile with missing name', () => {
    it('should open modal when firstName is missing', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: '',
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });

    it('should open modal when lastName is missing', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: 'John',
          lastName: '',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });

    it('should open modal when both firstName and lastName are missing', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: '',
          lastName: '',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });

    it('should open modal when firstName is null', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: null,
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });

    it('should open modal when lastName is null', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: 'John',
          lastName: null,
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });
  });

  describe('Modal already open', () => {
    it('should not open modal if already open', () => {
      const modalsHookWithOpenModal = {
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      };
      (useModals as any).mockReturnValue(modalsHookWithOpenModal);

      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: '',
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      renderHook(() => useProfileRedirect());

      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();
    });
  });

  describe('Hook return value', () => {
    it('should return isProfileRedirectModalOpen state', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      const { result } = renderHook(() => useProfileRedirect());

      expect(result.current.isProfileRedirectModalOpen).toBe(
        mockModalsHook.isProfileRedirectModalOpen
      );
    });

    it('should return setIsProfileRedirectModalOpen function', () => {
      (useGetUserProfileQuery as any).mockReturnValue({
        data: {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
        },
        isLoading: false,
      });

      const { result } = renderHook(() => useProfileRedirect());

      expect(typeof result.current.setIsProfileRedirectModalOpen).toBe(
        'function'
      );
      expect(result.current.setIsProfileRedirectModalOpen).toBe(
        mockSetIsProfileRedirectModalOpen
      );
    });
  });

  describe('Profile data updates', () => {
    it('should respond to profile data changes', () => {
      const { rerender } = renderHook(
        ({ data, isLoading }: any) => {
          (useGetUserProfileQuery as any).mockReturnValue({ data, isLoading });
          return useProfileRedirect();
        },
        {
          initialProps: {
            data: { firstName: 'John', lastName: 'Doe' },
            isLoading: false,
          },
        }
      );

      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();

      // Update to missing name
      rerender({
        data: { firstName: '', lastName: 'Doe' },
        isLoading: false,
      });

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(true);
    });
  });
});
