import { useNavigate, useParams } from '@tanstack/react-router';

export const ClickableWrapper = ({
  children,
  userId,
}: {
  children: React.ReactNode;
  userId: string;
}) => {
  const navigate = useNavigate();
  const { bracketId } = useParams({
    from: '/leaderboard/_leaderboardLayout/$bracketId',
  });

  const onRowClick = () => {
    navigate({
      to: '/bracket/$id/view',
      params: { id: bracketId },
      search: { user: userId },
    });
  };

  return (
    <button className='w-full text-left' onClick={onRowClick}>
      {children}
    </button>
  );
};
