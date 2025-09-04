"use client";

import { cn } from "@/lib/utils";
import React, { useRef, useState, useEffect } from "react";

interface LensProps {
  children: React.ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  position?: { x: number; y: number };
  isStatic?: boolean;
  isFocusing?: () => void;
  hovering?: boolean;
  setHovering?: (hovering: boolean) => void;
  className?: string;
}

export const Lens = ({
  children,
  zoomFactor = 1.5,
  lensSize = 170,
  position = { x: 200, y: 150 },
  isStatic = false,
  hovering,
  setHovering,
  className,
}: LensProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [localHovering, setLocalHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const isHovering = hovering !== undefined ? hovering : localHovering;
  const setIsHovering = setHovering || setLocalHovering;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    if (isHovering && !isStatic) {
      document.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isHovering, isStatic]);

  const lensPosition = isStatic ? position : mousePosition;

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {children}
      
      {isHovering && (
        <div
          className="absolute pointer-events-none rounded-full border-2 border-gray-300 bg-amber-100/10 backdrop-blur-sm"
          style={{
            width: lensSize,
            height: lensSize,
            left: lensPosition.x - lensSize / 2,
            top: lensPosition.y - lensSize / 2,
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-full"
            style={{
              transform: `scale(${zoomFactor})`,
              transformOrigin: "center",
            }}
          >
            <div
              style={{
                transform: `translate(${-lensPosition.x * zoomFactor + lensSize / 2}px, ${
                  -lensPosition.y * zoomFactor + lensSize / 2
                }px)`,
              }}
            >
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
