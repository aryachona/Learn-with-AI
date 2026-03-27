"use client";

"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface AnimatedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'style'> {
  label?: string;
  icon?: React.ReactNode;
}

export function AnimatedInput({ className, label, icon, ...props }: AnimatedInputProps) {
  return (
    <div className="relative w-full">
      {label && (
        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1 ml-1">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3 text-[var(--text-secondary)] pointer-events-none">
            {icon}
          </div>
        )}
        <motion.input
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'input-glass',
            icon ? 'pl-10' : 'px-4',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}
