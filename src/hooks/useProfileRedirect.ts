import { useEffect } from 'react';

import { useGetUserProfileQuery } from '@/api/auth/get-user.api';

import { useModals } from '@/hooks/useModals';

export const useProfileRedirect = () => {
  const { isProfileRedirectModalOpen, setIsProfileRedirectModalOpen } =
    useModals();
  const { data: userProfile, isLoading } = useGetUserProfileQuery();

  useEffect(() => {
    if (!isLoading && userProfile) {
      const hasEmptyName = !userProfile.firstName || !userProfile.lastName;

      if (hasEmptyName && !isProfileRedirectModalOpen) {
        setIsProfileRedirectModalOpen(true);
      }
    }
  }, [
    userProfile,
    isLoading,
    isProfileRedirectModalOpen,
    setIsProfileRedirectModalOpen,
  ]);

  return {
    isProfileRedirectModalOpen,
    setIsProfileRedirectModalOpen,
  };
};
