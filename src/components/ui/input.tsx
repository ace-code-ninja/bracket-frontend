import * as React from 'react';

import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const inputVariants = cva(
  'flex h-10 w-full rounded-md px-3 py-2 text-sm ' +
    'file:border-0 file:bg-transparent file:text-sm file:font-medium ' +
    'placeholder:text-zinc-400 ' +
    'focus-visible:outline-none focus-visible:ring-play-card-green-selected focus-visible:ring-offset-2 ' +
    'disabled:cursor-not-allowed disabled:opacity-50 ',
  {
    variants: {
      variant: {
        default:
          'border border-input bg-input text-black ' +
          'dark:border dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
        secondary: 'text-center bg-input placeholder:text-grey font-bold',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
