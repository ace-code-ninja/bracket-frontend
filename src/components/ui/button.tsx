import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  // ! Space at the end of the row is important
  // base classes
  'inline-flex items-center justify-center whitespace-nowrap ring-offset-white transition-colors rounded-full ' +
    // font classes
    'font-bold text-sm capitalize ' +
    // focus-visible classes
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 ' +
    // disabled classes
    'disabled:pointer-events-none disabled:opacity-50 ' +
    // dark mode classes
    'dark:ring-offset-zinc-950 dark:focus-visible:ring-zinc-300',
  {
    variants: {
      variant: {
        // === PRIMARY BUTTONS (filled, high emphasis) ===
        // Primary: Black in light mode, white in dark mode, green on hover
        primary:
          'bg-black text-white border border-black ' +
          'hover:bg-success hover:border-success hover:text-black ' +
          'dark:bg-white dark:text-black dark:border-white ' +
          'dark:hover:bg-success dark:hover:text-black dark:hover:border-success',

        // === SECONDARY BUTTONS (outline, medium emphasis) ===
        // Secondary: Outline button with black border in light mode, white in dark mode
        secondary:
          'border-2 border-black bg-transparent text-black ' +
          'hover:border-success hover:text-success ' +
          'dark:border-white dark:bg-transparent dark:text-white ' +
          'dark:hover:border-success dark:hover:text-success',

        // === OUTLINE BUTTONS (additional variants) ===
        // Outline: Alternative outline variant
        outline:
          'border-2 border-button-primary bg-transparent text-button-primary ' +
          'hover:bg-button-primary/10 ',

        // === GHOST BUTTONS (minimal, low emphasis) ===
        // Ghost: Minimal button for light backgrounds
        ghost:
          'bg-transparent text-zinc-600 ' +
          'hover:bg-zinc-100 hover:text-zinc-900 ' +
          'dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white',

        // === SPECIAL VARIANTS ===
        // Link: Text-only button
        link:
          'text-button-primary underline-offset-4 hover:underline ' +
          'dark:text-button-primary',

        // Warning: For cautionary actions
        warning:
          'bg-warning text-white ' +
          'hover:bg-warning/90 ' +
          'dark:bg-warning dark:text-white dark:hover:bg-warning/90',

        // Danger: For destructive actions
        danger:
          'bg-error text-white ' +
          'hover:bg-error/90 ' +
          'dark:bg-error dark:text-white dark:hover:bg-error/90',

        // DiagramInteraction: For bracket diagram controls
        diagramInteraction:
          'bg-white gap-2 border-2 border-zinc-300 text-zinc-700 ' +
          'hover:bg-zinc-50 hover:border-zinc-400 ' +
          'dark:bg-zinc-800 dark:border-zinc-600 dark:text-white ' +
          'dark:hover:bg-zinc-700 dark:hover:border-zinc-500',

        // Default: Basic text
        default: 'text-zinc-900 dark:text-white',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
