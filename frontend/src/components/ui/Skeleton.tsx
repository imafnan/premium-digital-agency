import React from 'react';
import { cn } from '@/lib/utils';

export const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-zinc-800/80', className)}
      {...props}
    />
  );
};

export const CardSkeleton = () => (
  <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-5 flex flex-col gap-4">
    <Skeleton className="h-48 w-full rounded-lg" />
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-full animate-pulse" />
    <Skeleton className="h-4 w-2/3" />
    <div className="flex justify-between items-center mt-2">
      <Skeleton className="h-8 w-24 rounded-full" />
      <Skeleton className="h-6 w-12" />
    </div>
  </div>
);

export const ServiceSkeleton = () => (
  <div className="rounded-xl border border-zinc-850 bg-zinc-900/20 p-6 flex flex-col gap-3">
    <Skeleton className="h-10 w-10 rounded-lg" />
    <Skeleton className="h-5 w-1/2 mt-2" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
  </div>
);

export const TeamSkeleton = () => (
  <div className="rounded-xl border border-zinc-850 bg-zinc-900/20 p-4 flex flex-col items-center gap-3">
    <Skeleton className="h-64 w-full rounded-lg" />
    <Skeleton className="h-5 w-2/3 mt-2" />
    <Skeleton className="h-4 w-1/2" />
  </div>
);

export const TableRowSkeleton = () => (
  <div className="flex items-center gap-4 py-3 border-b border-zinc-800/50">
    <Skeleton className="h-10 w-10 rounded" />
    <div className="flex-1 flex flex-col gap-2">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/4" />
    </div>
    <Skeleton className="h-8 w-16 rounded-lg" />
    <Skeleton className="h-8 w-8 rounded-lg" />
  </div>
);
