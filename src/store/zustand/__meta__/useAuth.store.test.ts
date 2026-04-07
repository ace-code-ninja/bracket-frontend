import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useAuthStore } from '../useAuth.store';

// Mock localStorage functions
vi.mock('@/lib/localStorage.ts', () => ({
  getStorageItem: vi.fn(() => null),
  removeStorageItem: vi.fn(),
  setStorageItem: vi.fn(),
}));

describe('useAuthStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useAuthStore.setState({ auth: null, jwt: null });
    vi.clearAllMocks();
  });

  describe('Initial state', () => {
    it('should have null auth initially', () => {
      const { auth } = useAuthStore.getState();
      expect(auth).toBeNull();
    });

    it('should have null jwt initially', () => {
      const { jwt } = useAuthStore.getState();
      expect(jwt).toBeNull();
    });

    it('should have setAuth function', () => {
      const { setAuth } = useAuthStore.getState();
      expect(setAuth).toBeDefined();
      expect(typeof setAuth).toBe('function');
    });

    it('should have login function', () => {
      const { login } = useAuthStore.getState();
      expect(login).toBeDefined();
      expect(typeof login).toBe('function');
    });

    it('should have clearAuth function', () => {
      const { clearAuth } = useAuthStore.getState();
      expect(clearAuth).toBeDefined();
      expect(typeof clearAuth).toBe('function');
    });
  });

  describe('setAuth', () => {
    it('should set auth object', () => {
      const mockAuth = {
        accessToken: 'test-token',
        refreshToken: 'refresh-token',
        expiresIn: 3600,
      };

      useAuthStore.getState().setAuth(mockAuth);

      const { auth } = useAuthStore.getState();
      expect(auth).toEqual(mockAuth);
    });

    it('should update auth object when called multiple times', () => {
      const firstAuth = { accessToken: 'token-1' };
      const secondAuth = { accessToken: 'token-2' };

      useAuthStore.getState().setAuth(firstAuth);
      expect(useAuthStore.getState().auth).toEqual(firstAuth);

      useAuthStore.getState().setAuth(secondAuth);
      expect(useAuthStore.getState().auth).toEqual(secondAuth);
    });

    it('should handle empty auth object', () => {
      useAuthStore.getState().setAuth({});

      const { auth } = useAuthStore.getState();
      expect(auth).toEqual({});
    });

    it('should handle complex auth object', () => {
      const complexAuth = {
        user: {
          id: '123',
          email: 'test@example.com',
          name: 'Test User',
        },
        tokens: {
          access: 'access-token',
          refresh: 'refresh-token',
        },
        metadata: {
          loginTime: Date.now(),
        },
      };

      useAuthStore.getState().setAuth(complexAuth);

      const { auth } = useAuthStore.getState();
      expect(auth).toEqual(complexAuth);
    });
  });

  describe('login', () => {
    it('should set jwt token', () => {
      const testJwt = 'test-jwt-token';

      useAuthStore.getState().login(testJwt);

      const { jwt } = useAuthStore.getState();
      expect(jwt).toBe(testJwt);
    });

    it('should update jwt when called multiple times', () => {
      useAuthStore.getState().login('first-token');
      expect(useAuthStore.getState().jwt).toBe('first-token');

      useAuthStore.getState().login('second-token');
      expect(useAuthStore.getState().jwt).toBe('second-token');
    });

    it('should handle empty string jwt', () => {
      useAuthStore.getState().login('');

      const { jwt } = useAuthStore.getState();
      expect(jwt).toBe('');
    });

    it('should handle long jwt strings', () => {
      const longJwt = 'a'.repeat(1000);

      useAuthStore.getState().login(longJwt);

      const { jwt } = useAuthStore.getState();
      expect(jwt).toBe(longJwt);
    });
  });

  describe('clearAuth', () => {
    it('should clear both auth and jwt', () => {
      // Set initial values
      useAuthStore.getState().setAuth({ accessToken: 'token' });
      useAuthStore.getState().login('jwt-token');

      expect(useAuthStore.getState().auth).not.toBeNull();
      expect(useAuthStore.getState().jwt).not.toBeNull();

      // Clear auth
      useAuthStore.getState().clearAuth();

      const { auth, jwt } = useAuthStore.getState();
      expect(auth).toBeNull();
      expect(jwt).toBeNull();
    });

    it('should work when auth is already null', () => {
      useAuthStore.getState().clearAuth();

      const { auth, jwt } = useAuthStore.getState();
      expect(auth).toBeNull();
      expect(jwt).toBeNull();
    });

    it('should clear auth even if only jwt was set', () => {
      useAuthStore.getState().login('jwt-token');

      useAuthStore.getState().clearAuth();

      const { auth, jwt } = useAuthStore.getState();
      expect(auth).toBeNull();
      expect(jwt).toBeNull();
    });

    it('should clear jwt even if only auth was set', () => {
      useAuthStore.getState().setAuth({ accessToken: 'token' });

      useAuthStore.getState().clearAuth();

      const { auth, jwt } = useAuthStore.getState();
      expect(auth).toBeNull();
      expect(jwt).toBeNull();
    });
  });

  describe('State persistence', () => {
    it('should maintain state across multiple operations', () => {
      const mockAuth = { accessToken: 'test-token' };
      const mockJwt = 'jwt-token';

      useAuthStore.getState().setAuth(mockAuth);
      useAuthStore.getState().login(mockJwt);

      const state = useAuthStore.getState();
      expect(state.auth).toEqual(mockAuth);
      expect(state.jwt).toBe(mockJwt);
    });

    it('should allow independent updates of auth and jwt', () => {
      useAuthStore.getState().setAuth({ accessToken: 'auth-token' });
      expect(useAuthStore.getState().jwt).toBeNull();

      useAuthStore.getState().login('jwt-token');
      expect(useAuthStore.getState().auth).toEqual({ accessToken: 'auth-token' });
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on state change', () => {
      let notificationCount = 0;

      const unsubscribe = useAuthStore.subscribe(() => {
        notificationCount++;
      });

      useAuthStore.getState().login('test-token');
      expect(notificationCount).toBe(1);

      useAuthStore.getState().setAuth({ accessToken: 'token' });
      expect(notificationCount).toBe(2);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useAuthStore.subscribe(() => {
        notificationCount++;
      });

      useAuthStore.getState().login('test-token');
      expect(notificationCount).toBe(1);

      unsubscribe();

      useAuthStore.getState().login('another-token');
      expect(notificationCount).toBe(1);
    });
  });
});
