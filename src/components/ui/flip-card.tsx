import * as React from "react"
import { cn } from "@/lib/utils"

interface FlipCardProps extends React.ComponentProps<"div"> {
  frontContent: React.ReactNode
  backContent: React.ReactNode
  flipOnHover?: boolean
}

function FlipCard({ 
  className, 
  frontContent, 
  backContent, 
  flipOnHover = false,
  ...props 
}: FlipCardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false)

  const handleFlip = () => {
    if (!flipOnHover) {
      setIsFlipped(!isFlipped)
    }
  }

  const handleMouseEnter = () => {
    if (flipOnHover) {
      setIsFlipped(true)
    }
  }

  const handleMouseLeave = () => {
    if (flipOnHover) {
      setIsFlipped(false)
    }
  }

  return (
    <div
      className={cn(
        "group w-full h-64 cursor-pointer relative overflow-hidden rounded-xl",
        "transition-all duration-300",
        className
      )}
      onClick={handleFlip}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {/* Front Side */}
      <div
        className={cn(
          "absolute inset-0 w-full h-full transition-opacity duration-500",
          "bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-indigo-900/50",
          "border border-purple-500/30 backdrop-blur-sm",
          "p-6 flex flex-col justify-center items-center text-center",
          "shadow-lg hover:shadow-xl",
          isFlipped ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        {frontContent}
      </div>

      {/* Back Side */}
      <div
        className={cn(
          "absolute inset-0 w-full h-full transition-opacity duration-500",
          "bg-gradient-to-br from-indigo-900/50 via-purple-900/50 to-pink-900/50",
          "border border-pink-500/30 backdrop-blur-sm",
          "p-6 flex flex-col justify-center items-center text-center",
          "shadow-lg",
          isFlipped ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        {backContent}
      </div>
    </div>
  )
}

function FlipCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "text-white space-y-3",
        className
      )}
      {...props}
    />
  )
}

function FlipCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "text-lg font-bold",
        "bg-gradient-to-r from-white via-purple-200 to-blue-200",
        "bg-clip-text text-transparent",
        className
      )}
      {...props}
    />
  )
}

function FlipCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-white/80 text-sm leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

export {
  FlipCard,
  FlipCardContent,
  FlipCardTitle,
  FlipCardDescription,
}
