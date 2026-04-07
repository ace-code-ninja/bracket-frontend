import { jwtDecode } from 'jwt-decode';

import { useAuthStore } from '@/store/zustand/useAuth.store';

export const useJWT = () => {
  const { auth } = useAuthStore();

  const userId = auth?.accessToken
    ? jwtDecode<{ user_id: string }>(String(auth?.accessToken)).user_id
    : null;

  return { userId };
};
