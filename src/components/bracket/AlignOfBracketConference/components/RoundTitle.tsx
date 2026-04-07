import { useBracketSettings } from '@/hooks/useBracketSettings';

import { roundTitleOffsetTop } from '@/utils/bracket.util.ts';

import { MatchType } from '@/@types/api.types.ts';

export const RoundTitle = ({
  matches,
  top = '0px',
}: {
  matches: MatchType[] | undefined;
  top?: string | false;
}) => {
  const { primaryColor } = useBracketSettings();
  return (
    <div
      className='absolute left-0 py-[8px] w-full z-10 border-b-2'
      style={{
        borderColor: primaryColor,
        top: top || roundTitleOffsetTop[Number(matches?.length)],
      }}
    >
      <p className='pl-2 text-sm font-semibold w-full'>
        {matches?.[0]?.roundName}
      </p>
    </div>
  );
};
