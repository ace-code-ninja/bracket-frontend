import { useEffect, useState } from 'react';

import { StorageKeysEnum } from '@/enums/storageKeys.enum';

import { useLocalStorage } from './useLocalStorage.hook';

export const useSettings = () => {
  const { value: lang } = useLocalStorage<string>(StorageKeysEnum.i18nextLng);

  // State for tracking viewport
  const [deviceType, setDeviceType] = useState({
    isDesktop: false,
    isMobile: false,
    isTablet: false,
  });

  useEffect(() => {
    const updateDeviceType = () => {
      const width = window.innerWidth;
      setDeviceType({
        isDesktop: width >= 1024, // Tailwind's lg breakpoint
        isTablet: width >= 768 && width < 1024, // Tailwind's md breakpoint
        isMobile: width < 768, // Tailwind's sm breakpoint
      });
    };

    updateDeviceType(); // Initial check
    window.addEventListener('resize', updateDeviceType);

    return () => window.removeEventListener('resize', updateDeviceType);
  }, []);

  return { ...deviceType, lang };
};
