"use client";

import { useState } from "react";
import Placeholder from "@/components/common/Placeholder";

interface ImageWithFallbackProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackType?: "thumbnail" | "pdp-full" | "component";
  componentName?: string;
  status?: "original" | "generated" | "missing";
}

export default function ImageWithFallback({
  src,
  alt,
  fallbackType = "component",
  componentName,
  status,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <Placeholder
        type={fallbackType}
        componentName={componentName}
        status={status}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
