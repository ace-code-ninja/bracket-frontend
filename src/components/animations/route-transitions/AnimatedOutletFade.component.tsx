import { Outlet, getRouterContext, useMatches } from '@tanstack/react-router';
import { motion, useIsPresent } from 'framer-motion';
import cloneDeep from 'lodash.clonedeep';
import { forwardRef, useContext, useRef } from 'react';

// These are the props that are passed to the motion component. You can customize the animations and timings as needed.
export const TransitionProps = {
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.5 },
  transition: {
    type: 'spring',
    bounce: 0.25,
  },
  style: {
    display: 'grid',
    alignSelf: 'stretch',
    justifySelf: 'stretch',
  },
} as const;

const AnimatedOutletFade = forwardRef<HTMLDivElement>(({ ...props }, ref) => {
  const isPresent = useIsPresent();

  const matches = useMatches();
  const prevMatches = useRef(matches);

  const RouterContext = getRouterContext();
  const routerContext = useContext(RouterContext);

  let renderedContext = routerContext;

  if (isPresent) {
    prevMatches.current = cloneDeep(matches);
  } else {
    renderedContext = cloneDeep(routerContext);
    renderedContext.__store.state.matches = [
      ...matches.map((m, i) => ({
        ...(prevMatches.current[i] || m),
        id: m.id,
      })),
      ...prevMatches.current.slice(matches.length),
    ];
  }

  return (
    <motion.div ref={ref} className="outlet" {...TransitionProps} {...props}>
      <RouterContext.Provider value={renderedContext}>
        <Outlet />
      </RouterContext.Provider>
    </motion.div>
  );
});

export default AnimatedOutletFade;
