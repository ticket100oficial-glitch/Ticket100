'use client';

import React from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

export interface SearchButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  showArrow?: boolean;
}

export default function SearchButton({
  children = 'Buscar Eventos',
  showArrow = true,
  className,
  disabled,
  ...props
}: SearchButtonProps) {
  return (
    <motion.button
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      className={cn(
        "bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl sm:rounded-full px-7 py-3 flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/10 hover:shadow-lg hover:shadow-emerald-600/20 shrink-0 text-sm cursor-pointer",
        className
      )}
      disabled={disabled}
      {...props}
    >
      <Search className="w-4 h-4" />
      <span>{children}</span>
      {showArrow && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
    </motion.button>
  );
}
