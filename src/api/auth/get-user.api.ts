import { useQuery } from '@tanstack/react-query';

import { api } from '../api-client.config';
import { ProfileForm } from './profileForm.schema';

const getUserProfile = async (): Promise<ProfileForm> => api.get('/auth/me');

export const useGetUserProfileQuery = () => {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: getUserProfile,
  });
};
