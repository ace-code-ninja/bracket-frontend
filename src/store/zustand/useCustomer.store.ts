import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Customer = {
  id: string;
  slug: string;
  logoDarkUrl: string;
  logoLightUrl: string;
  updatedAt: string;
};

interface CustomerStore {
  slug: string;
  customer: Customer | null;
  setSlug: (slug: string) => void;
  setCustomer: (customer: Customer | null) => void;
}
export const useCustomerStore = create<CustomerStore>()(
  persist(
    (set) => ({
      slug: '',
      setSlug: (slug: string) => {
        set({ slug });
      },
      customer: null,
      setCustomer: (customer) => {
        set({ customer });
      },
    }),
    {
      name: 'customer',
    }
  )
);
