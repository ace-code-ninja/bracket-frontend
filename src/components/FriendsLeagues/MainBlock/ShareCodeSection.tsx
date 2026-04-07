import { useNavigate } from '@tanstack/react-router';

import { ShareLeagueModal } from '@/components/FriendsLeagues/ShareLeagueModal.tsx';

import { useGTMPageViewTrack } from '@/hooks/GoogleAnalytics/useGTMPageViewTrack';

import { Route } from '@/routes/league.$code.tsx';

export const ShareCodeSection = () => {
  const params = Route.useParams();
  const navigate = useNavigate();
  const { code } = params;

  useGTMPageViewTrack();

  const onViewLeagueClick = () => {
    navigate({
      to: `/my-leagues`,
    });
  };

  return (
    <ShareLeagueModal code={code} onClose={onViewLeagueClick} isOpen={true} />
  );
};
