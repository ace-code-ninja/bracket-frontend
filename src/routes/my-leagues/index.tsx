import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/my-leagues/')({
  loader: () => redirect({ to: '/my-leagues/all', throw: true }),
});
