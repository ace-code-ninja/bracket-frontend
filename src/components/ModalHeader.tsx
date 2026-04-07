import { ReactNode } from 'react';

import { Logo } from '@/components/Logo.tsx';
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx';

interface ModalHeaderProps {
  title: string | ReactNode;
  description: string;
  logo?: ReactNode;
}
export const ModalHeader = ({ title, description, logo }: ModalHeaderProps) => (
  <DialogHeader>
    {logo || <Logo className='mx-auto mb-4' />}

    <DialogTitle className='uppercase text-2xl text-center'>
      {title}
    </DialogTitle>
    <DialogDescription className='font-bold text-base text-center'>
      {description}
    </DialogDescription>
  </DialogHeader>
);
