import { useColorModeValue } from '@/components/ui/color-mode.tsx';

import { env } from '@/config/env.ts';

import { cn } from '@/lib/utils.ts';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { onImageError } from '@/utils/common.util.ts';
import { addCacheBuster } from '@/utils/imageCache';

export const Logo = ({
  className,
  variant,
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) => {
  const themeVariant = useColorModeValue<'light' | 'dark'>('dark', 'light');
  const resolvedVariant = variant ?? themeVariant;

  const { customer } = useCustomerStore();

  const logoName = `${customer?.slug}-${resolvedVariant}-logo.webp`;
  const baseLogoUrl = `${env.ASSETS_STORAGE_URL}/logos/${logoName}`;
  const logoThemedUrl = addCacheBuster(baseLogoUrl, customer?.updatedAt);

  return (
    <div className='flex items-center justify-center p-2 h-14'>
      <img
        src={logoThemedUrl || baseLogoUrl}
        alt='logo'
        onError={onImageError}
        className={cn('max-h-full', className)}
      />
    </div>
  );
};
