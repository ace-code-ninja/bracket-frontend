import { BracketWithDetails } from '@/api/brackets/types';

export type CardProps = {
  title: string;
  description: string;
  descriptionLine2?: string;
  backgroundClass: string;
  imageUrl: string;
  id: string;
} & Partial<BracketWithDetails>;
