import React from 'react';
import { AnimatePresence, motion, type HTMLMotionProps, type Transition } from 'motion/react';

const springTransition: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 32,
  mass: 0.72,
};

const panelVariants = {
  initial: { opacity: 0, scale: 0.94, y: -6, filter: 'blur(4px)' },
  animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 0.96, y: -4, filter: 'blur(3px)' },
};

export interface FluidPopoverProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  open: boolean;
  children: React.ReactNode;
  /** Stable key so AnimatePresence can track enter/exit. */
  presenceKey?: string;
}

/**
 * Shared enter/exit shell for dropdowns, menus, and popovers.
 * Built on Motion (already in the project) — spring scale + fade + soft blur.
 */
export const FluidPopover: React.FC<FluidPopoverProps> = ({
  open,
  children,
  presenceKey = 'fluid-popover',
  className = '',
  style,
  ...rest
}) => {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key={presenceKey}
          className={className}
          style={{ transformOrigin: 'top right', ...style }}
          variants={panelVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={springTransition}
          {...rest}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
