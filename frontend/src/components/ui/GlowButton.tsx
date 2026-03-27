"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface GlowButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
}

export function GlowButton({ className, children, ...props }: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn('glow-btn', className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
