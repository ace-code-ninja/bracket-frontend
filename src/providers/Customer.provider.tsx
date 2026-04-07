import { PropsWithChildren, useEffect, useState } from 'react';

import { useSearch } from '@tanstack/react-router';
import { AlertCircle, Loader2 } from 'lucide-react';

import { useGetCustomerQuery } from '@/api/customer/getCustomerBySlug';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { logger } from '@/utils/logger';

export const CustomerProvider = ({ children }: PropsWithChildren) => {
  const { slug: searchSlug = '' } = useSearch({
    from: '__root__',
  }) as { slug?: string };

  const { slug, setSlug, setCustomer } = useCustomerStore();
  const [isSlugSet, setIsSlugSet] = useState(!!slug);

  const { data: customerData, isError } = useGetCustomerQuery();

  // Consolidate slug detection to run once on mount
  useEffect(() => {
    const host = window.location.host;
    let detectedSlug = '';

    if (!host.includes('localhost')) {
      // Production: extract slug from hostname
      detectedSlug = host.split('.')[0];
    } else if (searchSlug) {
      // Development: extract slug from query param
      detectedSlug = searchSlug;
      // Clean up URL
      const searchParams = new URLSearchParams(window.location.search);
      searchParams.delete('customer');
      window.history.replaceState(
        {},
        '',
        `${window.location.pathname}?${searchParams.toString()}`
      );
    }

    if (detectedSlug) {
      logger.info('Setting customer slug:', detectedSlug);
      setSlug(detectedSlug);
      setIsSlugSet(true);
    }
  }, [searchSlug, setSlug]);

  // Update customer data when query returns
  useEffect(() => {
    if (customerData) {
      logger.info('Update customer data:', customerData);
      setCustomer(customerData);
    }
  }, [customerData, setCustomer]);

  if (isError) {
    return (
      <div className='fixed z-[99999] inset-0 flex h-screen w-screen items-center justify-center bg-gradient-to-br from-zinc-900 to-black'>
        <div className='flex flex-col items-center gap-6 p-8 max-w-md text-center'>
          <div className='w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center'>
            <AlertCircle className='w-10 h-10 text-red-500' />
          </div>
          <div className='space-y-2'>
            <h1 className='text-2xl font-bold text-white'>Page Not Found</h1>
            <p className='text-zinc-400'>
              We couldn't find the content you're looking for. Please check the
              URL and try again.
            </p>
          </div>
          <div className='text-zinc-600 text-sm'>Error 404</div>
        </div>
      </div>
    );
  }

  if (!isSlugSet || (isSlugSet && !customerData)) {
    return (
      <div className='fixed z-[99999] inset-0 flex h-screen w-screen items-center justify-center bg-gradient-to-br from-zinc-900 to-black'>
        <div className='flex flex-col items-center gap-6'>
          <Loader2 className='w-12 h-12 text-white animate-spin' />
          <div className='space-y-2 text-center'>
            <p className='text-white font-medium text-lg'>Loading</p>
            <p className='text-zinc-500 text-sm'>
              Please wait while we set things up...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return children;
};
