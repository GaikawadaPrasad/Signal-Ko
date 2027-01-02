"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getInitials } from "@/lib/social";

interface CreatorAvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP: Record<
  NonNullable<CreatorAvatarProps["size"]>,
  { cls: string; px: number }
> = {
  sm: { cls: "h-8 w-8 text-[11px]", px: 32 },
  md: { cls: "h-11 w-11 text-xs", px: 44 },
  lg: { cls: "h-14 w-14 text-sm", px: 56 },
};

export function CreatorAvatar({
  name,
  src,
  size = "md",
  className = "",
}: CreatorAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [src]);

  const showImage = Boolean(src && src !== failedSrc);
  const initials = getInitials(name);
  const { cls, px } = SIZE_MAP[size];

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[rgba(244,240,232,0.18)] bg-[#1A1A20] font-display font-semibold uppercase tracking-[0.04em] text-[#F4F0E8] ${cls} ${className}`}
    >
      {showImage ? (
        <Image
          src={src ?? ""}
          alt={`${name.trim() || "Creator"} profile photo`}
          width={px}
          height={px}
          unoptimized
          onError={() => setFailedSrc(src ?? null)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}
