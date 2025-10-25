'use client';

import { motion } from 'framer-motion';

export const AnimatedSection = ({ 
  children, 
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) => {
  return (
    <motion.div 
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};