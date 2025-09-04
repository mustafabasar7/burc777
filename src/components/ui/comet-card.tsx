import * as React from "react"
import { cn } from "@/lib/utils"

interface CometCardProps extends React.ComponentProps<"div"> {
  backgroundImage?: string
  children: React.ReactNode
}

function CometCard({ 
  className, 
  backgroundImage,
  children,
  ...props 
}: CometCardProps) {
  const [isHovered, setIsHovered] = React.useState(false)

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl",
        "transition-all duration-300 ease-out hover:shadow-xl hover:shadow-purple-500/20",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {/* Background Image or Gradient */}
      <div 
        className={cn(
          "absolute inset-0",
          backgroundImage ? "bg-cover bg-center" : "bg-gradient-to-br from-purple-900/80 via-blue-900/80 to-indigo-900/80"
        )}
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
      />
      
      {/* Overlay with glassmorphism effect */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      
      {/* Hover overlay effect */}
      <div 
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300",
          "bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20",
          isHovered && "opacity-100"
        )}
      />
      
      {/* Border glow */}
      <div 
        className={cn(
          "absolute inset-0 rounded-xl border transition-all duration-300",
          "border-purple-500/30",
          isHovered && "border-purple-400/60 shadow-lg shadow-purple-500/25"
        )}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full p-6">
        {children}
      </div>
    </div>
  )
}

function CometCardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col space-y-2 mb-4",
        className
      )}
      {...props}
    />
  )
}

function CometCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "text-xl font-bold leading-none tracking-tight text-white",
        "drop-shadow-lg",
        className
      )}
      {...props}
    />
  )
}

function CometCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-sm text-white/80 leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

function CometCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "text-white/90",
        className
      )}
      {...props}
    />
  )
}

function CometCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center mt-4 pt-4 border-t border-white/20",
        className
      )}
      {...props}
    />
  )
}

export {
  CometCard,
  CometCardHeader,
  CometCardTitle,
  CometCardDescription,
  CometCardContent,
  CometCardFooter,
}
