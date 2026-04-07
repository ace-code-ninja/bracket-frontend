export type BracketBanner = {
  id: string;
  placement: 'left' | 'right' | 'above';
  image: string;
  url: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};
