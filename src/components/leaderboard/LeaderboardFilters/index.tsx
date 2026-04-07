import { useNavigate, useParams } from '@tanstack/react-router';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export const LeaderboardFilters = () => {
  const navigate = useNavigate();
  const { bracketId } = useParams({ strict: false });
  const { data: brackets = [], isLoading } = useGetBracketsQuery();

  const handleBracketChange = (newBracketId: string) => {
    navigate({
      to: '/leaderboard/$bracketId',
      params: { bracketId: newBracketId },
    });
  };

  if (isLoading || !brackets || brackets.length === 0) {
    return null;
  }

  return (
    <div className='mb-4 flex flex-col md:flex-row items-center gap-4'>
      <label htmlFor='bracket-select' className='text-sm font-medium'>
        Select your tournament:
      </label>
      <Select value={bracketId} onValueChange={handleBracketChange}>
        <SelectTrigger id='bracket-select' className='w-[250px]'>
          <SelectValue placeholder='Select bracket' />
        </SelectTrigger>
        <SelectContent>
          {brackets.map((bracket) => (
            <SelectItem key={bracket.id} value={bracket.id}>
              {bracket.tournament.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
