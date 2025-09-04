import * as React from "react"
import { cn } from "@/lib/utils"

function AnimatedCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        // Base styles
        "relative overflow-hidden rounded-xl bg-gradient-to-br",
        "from-slate-900/80 via-purple-900/80 to-slate-900/80",
        "border border-purple-500/30 backdrop-blur-sm",
        "p-6 transition-all duration-500 ease-out group",
        
        // Hover effects - removed scale
        "hover:shadow-xl hover:shadow-purple-500/25 hover:border-purple-400/50",
        
        // Animated background
        "before:absolute before:inset-0 before:-z-10",
        "before:bg-gradient-to-br before:from-purple-600/20 before:via-blue-600/20 before:to-pink-600/20",
        "before:opacity-0 before:transition-opacity before:duration-500",
        "hover:before:opacity-100",
        
        // Glow effect
        "after:absolute after:inset-0 after:-z-20",
        "after:bg-gradient-to-br after:from-purple-600/10 after:to-blue-600/10",
        "after:blur-xl after:opacity-0 after:transition-opacity after:duration-500",
        "hover:after:opacity-100",
        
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

function AnimatedCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative z-10 mb-4",
        className
      )}
      {...props}
    />
  )
}

function AnimatedCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "text-xl font-bold mb-2",
        "bg-gradient-to-r from-white via-purple-200 to-blue-200",
        "bg-clip-text text-transparent",
        "transition-all duration-300",
        "group-hover:from-purple-300 group-hover:via-blue-300 group-hover:to-pink-300",
        className
      )}
      {...props}
    />
  )
}

function AnimatedCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-white/70 text-sm leading-relaxed",
        "transition-colors duration-300",
        "group-hover:text-white/90",
        className
      )}
      {...props}
    />
  )
}

function AnimatedCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative z-10 text-white/80",
        "transition-colors duration-300",
        "group-hover:text-white/95",
        className
      )}
      {...props}
    />
  )
}

export {
  AnimatedCard,
  AnimatedCardHeader,
  AnimatedCardTitle,
  AnimatedCardDescription,
  AnimatedCardContent,
}
