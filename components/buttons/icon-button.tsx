'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

export interface IconButtonProps extends HTMLMotionProps<'button'> {
  icon: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export default function IconButton({
  icon,
  variant = 'outline',
  className,
  disabled,
  ...props
}: IconButtonProps) {
  const variantStyles = {
    primary: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-emerald-600 text-white hover:bg-emerald-500",
    outline: "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50",
    ghost: "bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100",
  };

  return (
    <motion.button
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      className={cn(
        "inline-flex items-center justify-center p-2.5 rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        variantStyles[variant],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {icon}
    </motion.button>
  );
}
