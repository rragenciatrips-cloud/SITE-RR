import { useLayoutEffect, useRef, useState } from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer bg-slate-200/80 ${className}`}
    />
  );
}

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  skeletonClassName?: string;
  fallback?: React.ReactNode;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export function SkeletonImage({
  src,
  alt,
  className = '',
  skeletonClassName = '',
  fallback,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  referrerPolicy = 'no-referrer',
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setStatus('loaded');
      } else {
        setStatus('error');
      }
    } else {
      setStatus('loading');
    }
  }, [src]);

  if (status === 'error') {
    return (
      <>
        {fallback ?? (
          <div className="w-full h-full bg-gradient-to-br from-[#052858] to-[#0B3C7D]" />
        )}
      </>
    );
  }

  return (
    <>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full z-10 bg-slate-200/50 transition-opacity duration-200 pointer-events-none ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy={referrerPolicy}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${className} transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

export function DestinationCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[4/3] bg-slate-200/75 skeleton-shimmer">
          <div className="absolute inset-x-4 bottom-3 space-y-1.5">
            <div className="h-3 w-16 rounded bg-white/55" />
            <div className="h-5 w-32 rounded bg-white/75" />
          </div>
        </div>

        <div className="p-5 space-y-2.5">
          <div className="flex items-center gap-2">
            <Skeleton className="w-3.5 h-3.5 rounded-full shrink-0" />
            <Skeleton className="h-3.5 w-32 rounded-md" />
          </div>
          <div className="space-y-1.5 pt-1">
            <Skeleton className="h-3.5 w-full rounded-md" />
            <Skeleton className="h-3.5 w-5/6 rounded-md" />
            <Skeleton className="h-3.5 w-2/3 rounded-md" />
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function FeaturedTestimonialSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mb-8 rounded-3xl bg-[#F3F5F6] border border-slate-200/80 p-5 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center shadow-xs"
    >
      <div className="lg:col-span-5">
        <Skeleton className="rounded-2xl aspect-[4/3] w-full" />
        <Skeleton className="h-3.5 w-4/5 rounded-md mt-2.5" />
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-48 rounded-md" />
              <Skeleton className="h-5 w-56 rounded-md" />
              <Skeleton className="h-3.5 w-44 rounded-md" />
            </div>
            <Skeleton className="h-4 w-24 rounded-md" />
          </div>

          <div className="mt-5 space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-11/12 rounded-md" />
            <Skeleton className="h-4 w-4/5 rounded-md" />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-4 w-52 rounded-md" />
          <Skeleton className="h-4 w-40 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function TestimonialCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-[88%] sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start rounded-2xl bg-[#F3F5F6] border border-slate-200/80 p-6 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-32 rounded-md" />
            <Skeleton className="h-3 w-36 rounded-md" />
          </div>
          <Skeleton className="h-3.5 w-20 rounded-md" />
        </div>

        <div className="mt-5 space-y-2">
          <Skeleton className="h-3.5 w-full rounded-md" />
          <Skeleton className="h-3.5 w-11/12 rounded-md" />
          <Skeleton className="h-3.5 w-5/6 rounded-md" />
          <Skeleton className="h-3.5 w-2/3 rounded-md" />
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
        <Skeleton className="h-3.5 w-32 rounded-md" />
        <Skeleton className="h-3.5 w-24 rounded-md" />
      </div>
    </div>
  );
}

export function GalleryCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-[#F3F5F6] border border-slate-200/80 overflow-hidden"
    >
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="p-3.5 space-y-1.5">
        <Skeleton className="h-4 w-44 rounded-md" />
        <Skeleton className="h-3 w-56 rounded-md" />
      </div>
    </div>
  );
}
