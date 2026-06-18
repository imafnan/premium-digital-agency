'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, helperText, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {label}
          </label>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border bg-zinc-950/50 text-zinc-100 placeholder-zinc-500 focus:outline-none transition-all',
            error
              ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
              : 'border-zinc-800/80 hover:border-zinc-700 focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981]/30',
            className
          )}
          {...props}
        />
        {error ? (
          <span className="text-xs text-red-400 font-medium mt-0.5">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-zinc-500 mt-0.5">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
