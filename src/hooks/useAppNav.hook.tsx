import { useCallback, useMemo } from 'react';

import { useLocation } from '@tanstack/react-router';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { hasMarchMadnessFinished } from '@/utils/constants.ts';

export interface NavItem {
  disabled?: boolean;
  label: string;
  isSelected: boolean;
  isPrivateRoute: boolean;
  linkData: {
    to: string;
  };
  type?: 'accordion' | 'link';
  subItems?: NavItem[];
}

export const useAppNav = () => {
  const { pathname } = useLocation({});
  const { clearAuth } = useAuthStore();

  const { data: brackets = [] } = useGetBracketsQuery();

  const bracketLink = useCallback(
    (path: string, bracketId: string, label: string): NavItem => ({
      label,
      isSelected: false,
      isPrivateRoute: false,
      linkData: {
        to: `${path}?type=${bracketId}`,
      },
    }),
    []
  );

  const bracketSubItems = useMemo(
    () => brackets.map((b) => bracketLink('/bracket', b?.id, b.name)),
    [bracketLink, brackets]
  );

  const leaderboardSubItems = useMemo(
    () => brackets.map((b) => bracketLink('/leaderboard', b?.id, b.name)),
    [bracketLink, brackets]
  );

  const headerNav = useMemo<NavItem[]>(
    () => [
      {
        label: 'Home',
        isSelected: pathname === '/',
        isPrivateRoute: false,
        linkData: {
          to: '/',
        },
      },
      {
        label: 'Bracket',
        isSelected: pathname.includes('/bracket'),
        isPrivateRoute: !hasMarchMadnessFinished,
        linkData: {
          to: '/bracket',
        },
        type: 'link',
        subItems: bracketSubItems,
      },
      {
        label: 'Leaderboard',
        isSelected: pathname.includes('/leaderboard'),
        isPrivateRoute: false,
        linkData: {
          to: `/leaderboard`,
        },
        type: 'link',
        subItems: leaderboardSubItems,
      },
      // {
      //   label: 'My Pools',
      //   // icon: MyLeaguesIcon,
      //   isSelected:
      //     pathname.includes('/my-leagues') || pathname.includes('/league'),
      //   isPrivateRoute: true,
      //   linkData: {
      //     to: '/my-leagues',
      //   },
      // },
      {
        label: 'Information',
        // icon: HelpIcon,
        isSelected: pathname.includes('/info'),
        isPrivateRoute: false,
        linkData: {
          to: '/info',
        },
        // type: 'accordion',
        // subItems: [
        //   {
        //     label: 'How to play',
        //     isSelected: false,
        //     isPrivateRoute: false,
        //     linkData: {
        //       to: '/info#howtoplay',
        //     },
        //   },
        //   {
        //     label: 'Rules',
        //     isSelected: false,
        //     isPrivateRoute: false,
        //     linkData: {
        //       to: '/info#rules',
        //     },
        //   },
        //   // {
        //   //   label: 'Prizes',
        //   //   isSelected: false,
        //   //   isPrivateRoute: false,
        //   //   linkData: {
        //   //     to: '/info#prizes',
        //   //   },
        //   // },
        //   {
        //     label: 'Terms',
        //     isSelected: false,
        //     isPrivateRoute: false,
        //     linkData: {
        //       to: '/info#terms',
        //     },
        //   },
        // ],
      },
    ],
    [bracketSubItems, leaderboardSubItems, pathname]
  );

  const logout = useMemo(
    () => ({
      label: 'Log out',
      // icon: <LogoutIcon />,
      handle: () => {
        clearAuth();
        window.location.href = `/`;
      },
    }),
    [clearAuth]
  );

  return { headerNav, logout };
};
