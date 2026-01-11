'use client';

import Image from 'next/image';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
}

// Simple wrapper around Next.js Image component
// Note: Next.js Image will show a broken image icon if the image fails to load
// For production, ensure all images exist in the public/images directory
export default function ImageWithFallback({
  src,
  alt,
  fill,
  width,
  height,
  className = '',
  sizes,
  priority,
  quality,
  placeholder,
  blurDataURL,
}: ImageWithFallbackProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        sizes={sizes}
        priority={priority}
        quality={quality}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
      quality={quality}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
    />
  );
}
