import * as React from "react"
import { cn } from "@/lib/utils"

function ModernCard({ className, variant = "glass", ...props }: React.ComponentProps<"div"> & {
  variant?: "glass" | "gradient" | "neon" | "mystic"
}) {
  const variants = {
    glass: [
      "bg-white/10 backdrop-blur-md border border-white/20",
      "shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]",
      "hover:bg-white/15 hover:border-white/30",
      "transition-all duration-300 ease-in-out",
      "relative overflow-hidden group"
    ],
    gradient: [
      "bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-indigo-600/20",
      "border border-purple-500/30 backdrop-blur-sm",
      "shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)]",
      "hover:shadow-[0_20px_50px_rgba(147,_51,_234,_0.7)]",
      "transition-all duration-300",
      "relative overflow-hidden group"
    ],
    neon: [
      "bg-slate-900/50 border border-cyan-500/50 backdrop-blur-sm",
      "shadow-[0_0_20px_rgba(6,182,212,0.3)]",
      "hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]",
      "hover:border-cyan-400 transition-all duration-300",
      "relative overflow-hidden group"
    ],
    mystic: [
      "bg-gradient-to-br from-indigo-900/30 via-purple-900/30 to-pink-900/30",
      "border border-purple-500/30 backdrop-blur-md",
      "shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]",
      "hover:shadow-[0_25px_50px_-12px_rgba(147,51,234,0.25)]",
      "relative overflow-hidden group",
      "before:absolute before:inset-0 before:bg-gradient-to-br before:from-purple-600/10 before:to-pink-600/10",
      "before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300"
    ]
  }

  return (
    <div
      className={cn(
        "rounded-xl p-6 text-white relative",
        ...variants[variant],
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20 pointer-events-none" />
      <div className="relative z-10">
        {props.children}
      </div>
    </div>
  )
}

function ModernCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-2 pb-4",
        className
      )}
      {...props}
    />
  )
}

function ModernCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "text-xl font-bold leading-none tracking-tight",
        "bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent",
        "drop-shadow-lg",
        className
      )}
      {...props}
    />
  )
}

function ModernCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-sm text-white/70 leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

function ModernCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pt-4",
        className
      )}
      {...props}
    />
  )
}

function ModernCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center pt-4 border-t border-white/10",
        className
      )}
      {...props}
    />
  )
}

export {
  ModernCard,
  ModernCardHeader,
  ModernCardTitle,
  ModernCardDescription,
  ModernCardContent,
  ModernCardFooter,
}
