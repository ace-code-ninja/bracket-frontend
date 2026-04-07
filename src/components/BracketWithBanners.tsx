import { cn } from '@/lib/utils';

import { useGetBracketBannersQuery } from '../api/banners/getBracketBanners';
import { BannerDisplay } from './BannerDisplay';

interface BracketWithBannersProps {
  bracketId: string;
  children: React.ReactNode;
  className?: string;
}

export const BracketWithBanners = ({
  bracketId,
  children,
  className,
}: BracketWithBannersProps) => {
  const { banners = [] } = useGetBracketBannersQuery(bracketId);

  const hasLeftBanners = banners.some((b) => b.placement === 'left');
  const hasRightBanners = banners.some((b) => b.placement === 'right');
  const hasAboveBanners = banners.some((b) => b.placement === 'above');

  return (
    <div
      data-testid='bracket-with-banners'
      className={cn('flex flex-col', className)}
    >
      {/* Above bracket banner */}
      {hasAboveBanners && (
        <div className='w-full flex justify-center mb-4'>
          <BannerDisplay banners={banners} placement='above' />
        </div>
      )}

      {/* Main content with side banners - use relative positioning instead of flex */}
      <div className='relative w-full'>
        {/* Left banner - absolutely positioned outside main flow */}
        {hasLeftBanners && (
          <div className='hidden xl:block absolute right-full top-0 mr-4 sticky-banner'>
            <div className='sticky top-24'>
              <BannerDisplay banners={banners} placement='left' />
            </div>
          </div>
        )}

        {/* Bracket content - takes full width, unaffected by banners */}
        <>{children}</>

        {/* Right banner - absolutely positioned outside main flow */}
        {hasRightBanners && (
          <div className='hidden xl:block absolute left-full top-0 ml-4 sticky-banner'>
            <div className='sticky top-24'>
              <BannerDisplay banners={banners} placement='right' />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
