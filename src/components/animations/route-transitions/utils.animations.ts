import type { Variants } from 'framer-motion';

import type { Direction } from './AnimatedOutlet.component';

const OFFSET: Record<Direction, 1 | -1> = {
  left: 1,
  right: -1,
  up: 1,
  down: -1,
};

const AXIS: Record<Direction, 'x' | 'y'> = {
  left: 'x',
  right: 'x',
  up: 'y',
  down: 'y',
};

// This is where you define the variants for the route transitions. You can customize the animations and timings as needed.
export const RouteTransitionVariants: Variants = {
  initial: (direction: Direction = 'left') => ({
    [AXIS[direction]]: `${OFFSET[direction] * 100}vw`,
    opacity: 0,
  }),
  animate: (direction: Direction = 'left') => ({
    [AXIS[direction]]: 0,
    opacity: 1,
  }),
  exit: (direction: Direction = 'left') => ({
    [AXIS[direction]]: `${OFFSET[direction] * -100}vw`,
    opacity: 0,
  }),
};
