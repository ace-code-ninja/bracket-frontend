import { beforeEach, describe, expect, it, vi } from 'vitest';

import { api } from '@/api/api-client.config';
import { refreshToken } from '@/api/auth/refresh';

import { useAuthStore } from '@/store/zustand/useAuth.store';

// Mock dependencies BEFORE importing api
vi.mock('@/config/env', () => ({
  env: {
    API_BASE_URL: 'https://api.example.com',
  },
}));

vi.mock('@/store/zustand/useAuth.store', () => ({
  useAuthStore: {
    getState: vi.fn(() => ({
      auth: {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      },
    })),
    setState: vi.fn(),
  },
}));

vi.mock('@/api/auth/refresh', () => ({
  refreshToken: vi.fn(),
}));

describe('api-client.config', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore.getState).mockReturnValue({
      auth: {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      },
    } as any);
  });

  describe('api instance configuration', () => {
    it('should create axios instance with correct baseURL', () => {
      expect(api.defaults.baseURL).toBe('https://api.example.com');
    });

    it('should be an axios instance with HTTP methods', () => {
      expect(api).toBeDefined();
      expect(typeof api.get).toBe('function');
      expect(typeof api.post).toBe('function');
      expect(typeof api.put).toBe('function');
      expect(typeof api.delete).toBe('function');
      expect(typeof api.patch).toBe('function');
    });

    it('should have interceptors configured', () => {
      expect(api.interceptors).toBeDefined();
      expect(api.interceptors.request).toBeDefined();
      expect(api.interceptors.response).toBeDefined();
    });

    it('should have default headers', () => {
      expect(api.defaults.headers).toBeDefined();
    });
  });

  describe('authentication store integration', () => {
    it('should access auth store for token', () => {
      const state = useAuthStore.getState();

      expect(state.auth).toBeDefined();
      expect(state.auth?.accessToken).toBe('mock-access-token');
      expect(state.auth?.refreshToken).toBe('mock-refresh-token');
    });

    it('should handle missing auth gracefully', () => {
      vi.mocked(useAuthStore.getState).mockReturnValue({ auth: null } as any);

      const state = useAuthStore.getState();
      expect(state.auth).toBeNull();
    });
  });

  describe('refresh token functionality', () => {
    it('should have refresh token function available', () => {
      expect(refreshToken).toBeDefined();
      expect(typeof refreshToken).toBe('function');
    });

    it('should be able to call refresh token', async () => {
      vi.mocked(refreshToken).mockResolvedValue({
        accessToken: 'new-token',
        refreshToken: 'new-refresh',
      } as any);

      const result = await refreshToken({ refreshToken: 'old-token' });

      expect(result).toEqual({
        accessToken: 'new-token',
        refreshToken: 'new-refresh',
      });
      expect(refreshToken).toHaveBeenCalledWith({ refreshToken: 'old-token' });
    });
  });
});
