import { useEffect } from 'react';

import {
  createFileRoute,
  useLocation,
  useNavigate,
} from '@tanstack/react-router';
import { z } from 'zod';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets';
import { PageContentKey } from '@/api/page/getPageContent.ts';
import { useGetPagesListQuery } from '@/api/page/getPagesList';

import { DesktopContainer } from '@/components/Layout/DesktopContainer.tsx';
import { InfoContent } from '@/components/info/InfoContent.tsx';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs.tsx';

import { cn } from '@/lib/utils.ts';

import { useInfoStore } from '@/store/zustand/useInfo.store.ts';

const infoSearchParamsSchema = z.object({
  bracketId: z.string().optional(),
});

export const Route = createFileRoute('/info/')({
  component: RouteComponent,
  validateSearch: (search) => infoSearchParamsSchema.parse(search),
});

function RouteComponent() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { bracketId } = Route.useSearch();

  const { activeTab, setActiveTab, selectedBracketId, setSelectedBracketId } =
    useInfoStore();

  const { data: pagesList = [], isLoading } = useGetPagesListQuery();
  const { data: brackets = [] } = useGetBracketsQuery();

  const tabs =
    pagesList
      .filter((page) => page.id)
      .map((page) => ({
        label: page.label,
        value: page.key as PageContentKey,
      })) || [];

  const onTabChange = (value: PageContentKey) => {
    setActiveTab(value);
  };

  useEffect(() => {
    if (isLoading) return;

    if (hash) {
      setActiveTab(hash as PageContentKey);
    } else {
      setActiveTab(tabs[0]?.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, setActiveTab, isLoading]);

  useEffect(() => {
    if (bracketId) {
      setSelectedBracketId(bracketId);
    } else if (brackets.length > 0 && !selectedBracketId) {
      setSelectedBracketId(brackets[0].id);
    }
  }, [bracketId, brackets, selectedBracketId, setSelectedBracketId]);

  const handleBracketChange = (newBracketId: string) => {
    setSelectedBracketId(newBracketId);
    navigate({
      to: '/info',
      search: { bracketId: newBracketId },
      hash: activeTab,
    });
  };

  return (
    <Tabs className='w-full space-y-3' value={activeTab}>
      <div className={cn('flex justify-center bg-black text-white')}>
        <TabsList className={cn(`flex`, tabs.length === 1 && 'grid-cols-1')}>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              onClick={() => onTabChange(tab.value)}
              className={cn(
                'rounded-none uppercase border-b-4 border-t-4 border-t-transparent transition-colors ease-in-out h-12',
                tab.value === activeTab
                  ? 'border-b-select text-select'
                  : 'border-black'
              )}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Tab content container */}
      <DesktopContainer>
        {/* Bracket Selector */}
        {brackets.length > 1 && (
          <div className='flex items-center justify-center flex-col md:flex-row gap-2 px-4 md:py-4'>
            <Label className='text-sm min-w-[120px]'>
              Viewing {activeTab} for:
            </Label>
            <Select
              value={selectedBracketId || ''}
              onValueChange={(e) => handleBracketChange(e)}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select a bracket' />
              </SelectTrigger>
              <SelectContent>
                {brackets.map((bracket) => (
                  <SelectItem key={bracket.id} value={bracket.id}>
                    {bracket.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className='py-2'>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <InfoContent />
            </TabsContent>
          ))}
        </div>
      </DesktopContainer>
    </Tabs>
  );
}
