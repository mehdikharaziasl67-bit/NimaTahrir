'use client';

import * as React from 'react';
import { motion, MotionProps } from 'framer-motion';

// Create typed wrappers for motion components
export const MotionDiv: React.FC<
  React.HTMLAttributes<HTMLDivElement> & MotionProps
> = motion.div;

export const MotionButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & MotionProps
> = motion.button;

export const MotionImg: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & MotionProps
> = motion.img;

// Export other motion components as needed
export const MotionSpan: React.FC<
  React.HTMLAttributes<HTMLSpanElement> & MotionProps
> = motion.span;

export const MotionSection: React.FC<
  React.HTMLAttributes<HTMLElement> & MotionProps
> = motion.section;