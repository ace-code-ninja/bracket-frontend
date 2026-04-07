import {
  getRouterContext,
  Outlet,
  useMatch,
  useMatches,
} from "@tanstack/react-router";
import { motion, MotionProps, useIsPresent } from "framer-motion";
import cloneDeep from "lodash.clonedeep";
import { forwardRef, useContext, useRef } from "react";
// Variants
import { RouteTransitionVariants } from "./utils.animations";

export type Direction = "left" | "right" | "up" | "down";

type AnimatedOutletProps = MotionProps & {
  direction?: Direction;
};

// These are the props that are passed to the motion component. You can customize the animations and timings as needed.
export const TransitionProps = {
  variants: RouteTransitionVariants,
  initial: "initial",
  animate: "animate",
  exit: "exit",
  transition: {
    type: "spring",
    bounce: 0.15,
  },
  style: {
    display: "grid",
    alignSelf: "stretch",
    justifySelf: "stretch",
  },
} as const;

const AnimatedOutlet = forwardRef<HTMLDivElement, AnimatedOutletProps>(
  ({ direction, ...props }, ref) => {
    const isPresent = useIsPresent();

    const matches = useMatches();
    const prevMatches = useRef(matches);
    const match = useMatch({ strict: false });
    const nextMatchIndex = matches.findIndex((d) => d.id === match.id) + 1;
    const nextMatch = matches[nextMatchIndex];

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
      <motion.div
        key={nextMatch?.pathname}
        ref={ref}
        className="outlet"
        custom={direction}
        {...TransitionProps}
        {...props}
      >
        <RouterContext.Provider value={renderedContext}>
          <Outlet />
        </RouterContext.Provider>
      </motion.div>
    );
  },
);

export default AnimatedOutlet;
