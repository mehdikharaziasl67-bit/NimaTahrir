'use client';

import { motion, TargetAndTransition } from 'framer-motion';
import { ReactNode } from 'react';

interface MotionDivProps {
  children: ReactNode;
  className?: string;
  whileHover?: TargetAndTransition;
  transition?: object;
  [key: string]: any;
}

export const MotionDiv = ({ 
  children, 
  className, 
  whileHover, 
  transition,
  ...props 
}: MotionDivProps) => {
  return (
    <motion.div 
      className={className}
      whileHover={whileHover}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default MotionDiv;