import { useEffect, useState } from 'react';

import { BracketBanner } from '@/api/banners/types';

import { cn } from '@/lib/utils';

import { addCacheBuster } from '@/utils/imageCache';

interface BannerDisplayProps {
  banners: BracketBanner[];
  placement: 'left' | 'right' | 'above';
  className?: string;
  rotationInterval?: number; // ms between rotations, default 5000
}

export const BannerDisplay = ({
  banners,
  placement,
  className,
  rotationInterval = 5000,
}: BannerDisplayProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const filteredBanners = banners.filter((b) => b.placement === placement);

  useEffect(() => {
    if (filteredBanners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredBanners.length);
    }, rotationInterval);

    return () => clearInterval(interval);
  }, [filteredBanners.length, rotationInterval]);

  if (filteredBanners.length === 0) return null;

  const currentBanner = filteredBanners[currentIndex];
  const bannerImageUrl =
    addCacheBuster(currentBanner.image, currentBanner.updatedAt) ??
    currentBanner.image;
  const isVertical = placement === 'left' || placement === 'right';

  // Skyscraper-style vertical banner (160x600 standard) - hidden on mobile/tablet
  if (isVertical) {
    return (
      <div
        className={cn(
          'hidden xl:flex flex-col items-center rounded-lg overflow-hidden shadow-lg',
          'bg-zinc-900 border border-zinc-800',
          'w-[160px] min-h-[500px]',
          className
        )}
      >
        {currentBanner.url ? (
          <a
            href={currentBanner.url}
            target='_blank'
            rel='noopener noreferrer'
            className='w-full h-full hover:opacity-90 transition-opacity'
          >
            <img
              src={bannerImageUrl}
              alt='Advertisement'
              className='w-full h-full object-cover'
            />
          </a>
        ) : (
          <img
            src={bannerImageUrl}
            alt='Advertisement'
            className='w-full h-full object-cover'
          />
        )}

        {/* Rotation indicators */}
        {filteredBanners.length > 1 && (
          <div className='absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5'>
            {filteredBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  idx === currentIndex
                    ? 'bg-primary'
                    : 'bg-black/30 dark:bg-white/30 '
                )}
                aria-label={`Go to banner ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Horizontal banner (above bracket) - responsive sizing
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center w-full py-2',
        className
      )}
    >
      {currentBanner.url ? (
        <a
          href={currentBanner.url}
          target='_blank'
          rel='noopener noreferrer'
          className='hover:opacity-90 transition-opacity max-w-full'
        >
          <img
            src={bannerImageUrl}
            alt='Advertisement'
            className='w-full max-h-[80px] sm:max-h-[100px] md:max-h-[120px] object-contain'
          />
        </a>
      ) : (
        <img
          src={bannerImageUrl}
          alt='Advertisement'
          className='w-full max-h-[80px] sm:max-h-[100px] md:max-h-[120px] object-contain'
        />
      )}

      {/* Rotation indicators */}
      {filteredBanners.length > 1 && (
        <div className='flex gap-1 mt-2'>
          {filteredBanners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={cn(
                'w-2 h-2 rounded-full transition-colors',
                idx === currentIndex
                  ? 'bg-primary'
                  : 'bg-black/30 dark:bg-white/30 '
              )}
              aria-label={`Go to banner ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
