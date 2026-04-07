import { useCallback } from 'react';

import { useSettings } from '@/hooks/useSettings.hook.ts';

// This is a hook used to translate data we need any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useTranslateData = <T extends Record<string, any>>() => {
  const { lang } = useSettings();

  return useCallback(
    (data: T, field: string) => {
      if (!data) return '...';
      return data[`${field}_${lang || 'en'}`] || data[field];
    },
    [lang]
  );
};
