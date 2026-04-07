import { beforeEach, describe, expect, it } from 'vitest';

import { useCustomerStore } from '../useCustomer.store';

describe('useCustomerStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useCustomerStore.setState({ slug: '', customer: null });
  });

  describe('Initial state', () => {
    it('should have empty slug initially', () => {
      const { slug } = useCustomerStore.getState();
      expect(slug).toBe('');
    });

    it('should have null customer initially', () => {
      const { customer } = useCustomerStore.getState();
      expect(customer).toBeNull();
    });

    it('should have setSlug function', () => {
      const { setSlug } = useCustomerStore.getState();
      expect(setSlug).toBeDefined();
      expect(typeof setSlug).toBe('function');
    });

    it('should have setCustomer function', () => {
      const { setCustomer } = useCustomerStore.getState();
      expect(setCustomer).toBeDefined();
      expect(typeof setCustomer).toBe('function');
    });
  });

  describe('setSlug', () => {
    it('should set slug value', () => {
      const testSlug = 'test-customer';

      useCustomerStore.getState().setSlug(testSlug);

      const { slug } = useCustomerStore.getState();
      expect(slug).toBe(testSlug);
    });

    it('should update slug when called multiple times', () => {
      useCustomerStore.getState().setSlug('first-slug');
      expect(useCustomerStore.getState().slug).toBe('first-slug');

      useCustomerStore.getState().setSlug('second-slug');
      expect(useCustomerStore.getState().slug).toBe('second-slug');
    });

    it('should handle empty string slug', () => {
      useCustomerStore.getState().setSlug('test');
      useCustomerStore.getState().setSlug('');

      const { slug } = useCustomerStore.getState();
      expect(slug).toBe('');
    });

    it('should handle slug with special characters', () => {
      const specialSlug = 'test-customer_123';

      useCustomerStore.getState().setSlug(specialSlug);

      const { slug } = useCustomerStore.getState();
      expect(slug).toBe(specialSlug);
    });
  });

  describe('setCustomer', () => {
    it('should set customer object', () => {
      const mockCustomer = {
        id: 'customer-123',
        slug: 'test-customer',
        logoUrl: 'https://example.com/logo.png',
      };

      useCustomerStore.getState().setCustomer(mockCustomer);

      const { customer } = useCustomerStore.getState();
      expect(customer).toEqual(mockCustomer);
    });

    it('should update customer when called multiple times', () => {
      const firstCustomer = {
        id: 'customer-1',
        slug: 'customer-1',
        logoUrl: 'https://example.com/logo1.png',
      };
      const secondCustomer = {
        id: 'customer-2',
        slug: 'customer-2',
        logoUrl: 'https://example.com/logo2.png',
      };

      useCustomerStore.getState().setCustomer(firstCustomer);
      expect(useCustomerStore.getState().customer).toEqual(firstCustomer);

      useCustomerStore.getState().setCustomer(secondCustomer);
      expect(useCustomerStore.getState().customer).toEqual(secondCustomer);
    });

    it('should set customer to null', () => {
      const mockCustomer = {
        id: 'customer-123',
        slug: 'test-customer',
        logoUrl: 'https://example.com/logo.png',
      };

      useCustomerStore.getState().setCustomer(mockCustomer);
      expect(useCustomerStore.getState().customer).not.toBeNull();

      useCustomerStore.getState().setCustomer(null);

      const { customer } = useCustomerStore.getState();
      expect(customer).toBeNull();
    });

    it('should handle customer with empty strings', () => {
      const emptyCustomer = {
        id: '',
        slug: '',
        logoUrl: '',
      };

      useCustomerStore.getState().setCustomer(emptyCustomer);

      const { customer } = useCustomerStore.getState();
      expect(customer).toEqual(emptyCustomer);
    });
  });

  describe('State independence', () => {
    it('should allow independent updates of slug and customer', () => {
      useCustomerStore.getState().setSlug('test-slug');
      expect(useCustomerStore.getState().customer).toBeNull();

      const mockCustomer = {
        id: 'customer-123',
        slug: 'different-slug',
        logoUrl: 'https://example.com/logo.png',
      };

      useCustomerStore.getState().setCustomer(mockCustomer);
      expect(useCustomerStore.getState().slug).toBe('test-slug');
    });

    it('should maintain slug when customer is updated', () => {
      useCustomerStore.getState().setSlug('persistent-slug');

      useCustomerStore.getState().setCustomer({
        id: 'customer-1',
        slug: 'customer-slug',
        logoUrl: 'https://example.com/logo.png',
      });

      expect(useCustomerStore.getState().slug).toBe('persistent-slug');
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on slug change', () => {
      let notificationCount = 0;

      const unsubscribe = useCustomerStore.subscribe(() => {
        notificationCount++;
      });

      useCustomerStore.getState().setSlug('test-slug');
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify subscribers on customer change', () => {
      let notificationCount = 0;

      const unsubscribe = useCustomerStore.subscribe(() => {
        notificationCount++;
      });

      useCustomerStore.getState().setCustomer({
        id: 'customer-123',
        slug: 'test',
        logoUrl: 'https://example.com/logo.png',
      });
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useCustomerStore.subscribe(() => {
        notificationCount++;
      });

      useCustomerStore.getState().setSlug('test');
      expect(notificationCount).toBe(1);

      unsubscribe();

      useCustomerStore.getState().setSlug('another-test');
      expect(notificationCount).toBe(1);
    });
  });
});
