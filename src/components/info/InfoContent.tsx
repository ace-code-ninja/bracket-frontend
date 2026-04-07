import parse from 'html-react-parser';
import { Loader2 } from 'lucide-react';

import { useGetPageContentQuery } from '@/api/page/getPageContent.ts';

import { useInfoStore } from '@/store/zustand/useInfo.store.ts';

export const InfoContent = () => {
  const { activeTab, selectedBracketId } = useInfoStore();

  const { data, isLoading } = useGetPageContentQuery(
    activeTab,
    selectedBracketId || undefined
  );

  const prizesHTML = parse(data?.text ?? `${activeTab} not added`);

  if (isLoading)
    return (
      <div className='flex justify-center items-center min-h-40'>
        <Loader2 className='h-10 w-10 animate-spin' />
      </div>
    );

  return <div className='p-4 space-y-4 min-h-10'>{prizesHTML}</div>;
};
