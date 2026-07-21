'use client';

import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ErrorMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  title = 'Ocorreu um erro',
  message,
  onRetry,
  className,
  ...props
}: ErrorMessageProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 border border-rose-100 rounded-2xl bg-rose-50/30 max-w-md mx-auto my-6",
        className
      )}
      {...props}
    >
      <div className="bg-rose-50 text-rose-600 p-3 rounded-xl border border-rose-100/50 mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>

      <h3 className="font-sans font-bold text-base text-slate-900">
        {title}
      </h3>
      
      <p className="mt-2 text-sm text-slate-500 leading-relaxed">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          type="button"
          className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Tentar novamente
        </button>
      )}
    </div>
  );
}
