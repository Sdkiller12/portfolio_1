"use client";

import React from "react";
import { useTheme } from "@/lib/theme-context";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
  animation?: "pulse" | "wave" | "none";
}

export default function Skeleton({
  className = "",
  variant = "rectangular",
  width,
  height,
  animation = "pulse",
}: SkeletonProps) {
  const { isDark } = useTheme();

  const baseStyles = {
    backgroundColor: isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
    width: width || "100%",
    height: height || (variant === "text" ? "1em" : "100%"),
  };

  const variantStyles = {
    text: { borderRadius: "4px" },
    circular: { borderRadius: "50%" },
    rectangular: { borderRadius: "8px" },
  };

  const animationClass = animation === "pulse" ? "animate-pulse" : "";

  return (
    <div
      className={`${animationClass} ${className}`}
      style={{
        ...baseStyles,
        ...variantStyles[variant],
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="space-y-4 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
      <Skeleton height={200} />
      <Skeleton height={24} width="60%" />
      <Skeleton height={16} width="80%" />
      <Skeleton height={16} width="90%" />
      <div className="flex gap-2 mt-4">
        <Skeleton height={32} width={80} />
        <Skeleton height={32} width={80} />
        <Skeleton height={32} width={80} />
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          height={16}
          width={i === lines - 1 ? "70%" : "100%"}
        />
      ))}
    </div>
  );
}
