import { useQuery } from '@tanstack/react-query';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { api } from '../api-client.config';
import { Bracket } from './types';

const getBrackets = (customerId: string): Promise<{ data: Bracket[] }> => {
  return Promise.resolve({
    data: [
      {
        id: '1ae21135-a3e3-41b7-8615-ed135383e36c',
        name: 'New Test MM 0504',
        description: '',
        status: 'active',
        opensAt: '2026-03-02T02:38:00.000Z',
        closesAt: '2026-04-12T01:38:00.000Z',
        tournamentStart: '2026-03-03T02:38:00.000Z',
        tournamentEnd: '2026-04-26T01:38:00.000Z',
        createdAt: '2026-04-05T13:56:51.680Z',
        updatedAt: '2026-04-06T08:11:05.436Z',
        customer: {
          id: '1c3ba714-6493-43c0-9e36-22da11f84be9',
          slug: '',
          name: '',
          isActive: true,
          createdAt: '2026-03-12T00:01:19.113Z',
          updatedAt: '2026-03-12T00:01:19.114Z',
          logoDarkUrl: '',
          logoLightUrl: '',
        },
        tournament: {
          id: '68496020-05d4-4525-b753-18a32da80d72',
          name: 'Test MM',
          startDate: '2026-04-11T01:38:21.210Z',
          endDate: '2026-04-18T01:38:21.210Z',
          status: 'active',
          createdAt: '2026-04-04T01:38:50.978Z',
          updatedAt: '2026-04-04T01:38:50.978Z',
          tournamentType: 'MarchMadness',
          description: '',
          opensAt: '2026-04-05T01:38:21.210Z',
          closesAt: '2026-04-09T01:38:21.210Z',
        },
        roundPoints: [
          {
            id: '2f90dc4d-a6c7-47e4-9145-9abdb9e7ae5d',
            tournamentId: '68496020-05d4-4525-b753-18a32da80d72',
            roundId: 1,
            points: 2,
            createdAt: '2026-04-07T10:21:00.799164+00:00',
            updatedAt: '2026-04-07T10:21:00.799164+00:00',
          },
        ],
        template: {
          id: 'cb8dfa20-4846-4ef8-9b92-f43f0eb9f570',
          name: 'Template 2026-04-05T13:56:50.985Z',
          description: '',
          bracketSize: 64,
          points: 10,
          tiebreakerQuestion:
            'Predict the total combined score of the championship game',
          tiebreakerAnswer: '',
          createdAt: '2026-04-06T08:11:05.421Z',
          updatedAt: '2026-04-06T08:11:05.419Z',
        },
        theme: {
          id: 'aca6b0b0-d793-446c-8bb0-21074fb8a814',
          name: 'Theme 2026-04-06T08:11:05.427Z',
          themeMode: 'dark',
          primaryColor: '#e86a4a',
          logoUrl: null,
          backgroundUrl: null,
          createdAt: '2026-04-06T08:11:05.429Z',
          updatedAt: '2026-04-06T08:11:05.427Z',
        },
      },
      {
        id: '13f1c3c2-3b67-40c9-b57b-21d2d580739b',
        name: "Man's March Mania 2026",
        description: 'Enjoy the madness',
        status: 'active',
        opensAt: '2026-03-15T23:00:00.000Z',
        closesAt: '2026-03-19T16:10:00.000Z',
        tournamentStart: '2026-03-19T17:00:00.000Z',
        tournamentEnd: '2026-04-06T04:00:00.000Z',
        createdAt: '2026-03-12T00:01:58.652Z',
        updatedAt: '2026-04-07T03:27:02.692Z',
        customer: {
          id: '1c3ba714-6493-43c0-9e36-22da11f84be9',
          slug: '',
          name: '',
          isActive: true,
          createdAt: '2026-03-12T00:01:19.113Z',
          updatedAt: '2026-03-12T00:01:19.114Z',
          logoDarkUrl: '',
          logoLightUrl: '',
        },
        tournament: {
          id: '411f566b-f130-4d81-8aec-61e052afb4a6',
          name: "Men's March Mania 2026",
          startDate: '2026-03-19T16:15:00.000Z',
          endDate: '2026-04-06T04:00:00.000Z',
          status: 'active',
          createdAt: '2026-02-26T16:51:00.196Z',
          updatedAt: '2026-04-05T08:12:28.536Z',
          tournamentType: 'MarchMadness',
          description: 'Enjoy the madness',
          opensAt: '2026-03-15T23:00:00.000Z',
          closesAt: '2026-03-19T16:10:00.000Z',
        },
        roundPoints: [
          {
            id: '3e8828df-9b44-4123-8bfd-cecb8c6da872',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 1,
            points: 10,
            createdAt: '2026-04-05T01:18:08.107644+00:00',
            updatedAt: '2026-04-05T01:18:47.08+00:00',
          },
          {
            id: 'c2a51fb4-4541-4ffb-a9fd-954f326e80c8',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 2,
            points: 10,
            createdAt: '2026-04-05T01:18:08.960313+00:00',
            updatedAt: '2026-04-05T01:18:48.444+00:00',
          },
          {
            id: '31e022bb-2e3b-4e9a-9f78-675fd97731a3',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 3,
            points: 10,
            createdAt: '2026-04-05T01:18:09.760283+00:00',
            updatedAt: '2026-04-05T01:20:10.131+00:00',
          },
          {
            id: '5c2e341a-6e7f-42a2-9b82-fbe9dfdc8d6a',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 4,
            points: 10,
            createdAt: '2026-04-05T01:18:11.160311+00:00',
            updatedAt: '2026-04-05T01:20:14.11+00:00',
          },
          {
            id: '68ca71b9-a92a-4eab-af8f-5c37befcfef8',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 5,
            points: 10,
            createdAt: '2026-04-05T01:18:12.560405+00:00',
            updatedAt: '2026-04-05T01:20:12.182+00:00',
          },
          {
            id: '19edd8b4-36f0-463d-8862-e10afbc85dd5',
            tournamentId: '411f566b-f130-4d81-8aec-61e052afb4a6',
            roundId: 6,
            points: 10,
            createdAt: '2026-04-05T01:18:13.872251+00:00',
            updatedAt: '2026-04-05T01:20:13.023+00:00',
          },
        ],
        template: {
          id: 'ca0fef2d-1917-4975-804b-559823bd96cc',
          name: 'Template 2026-03-12T00:01:58.564Z',
          description: '',
          bracketSize: 64,
          points: 10,
          tiebreakerQuestion:
            'Predict the total combined score of the championship game',
          tiebreakerAnswer: '132',
          createdAt: '2026-04-07T03:27:02.485Z',
          updatedAt: '2026-04-07T03:27:02.484Z',
        },
        theme: {
          id: 'bd47cf24-e89a-4c83-819e-8360da45f4d0',
          name: 'Theme 2026-04-07T03:27:02.594Z',
          themeMode: 'light',
          primaryColor: '#C0E700',
          logoUrl: '',
          backgroundUrl: '',
          createdAt: '2026-04-07T03:27:02.596Z',
          updatedAt: '2026-04-07T03:27:02.594Z',
        },
      },
    ],
  });
};

export const useGetBracketsQuery = () => {
  const { customer } = useCustomerStore();

  return useQuery({
    queryKey: ['brackets', customer?.id],
    queryFn: () => getBrackets(customer?.id || ''),
    enabled: !!customer?.id,
    select: (data) => data.data,
  });
};
