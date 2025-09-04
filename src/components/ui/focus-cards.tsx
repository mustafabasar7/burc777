"use client";

import { cn } from "@/lib/utils";
import React, { useState } from "react";
import Image from "next/image";

interface Card {
  title: string;
  src: string;
}

interface FocusCardsProps {
  cards: Card[];
  onCardClick?: (index: number) => void;
  showCardBacks?: boolean;
}

export const FocusCards = ({ cards, onCardClick, showCardBacks = true }: FocusCardsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const handleCardClick = (index: number) => {
    if (showCardBacks && !flippedCards.has(index)) {
      setFlippedCards(prev => new Set([...prev, index]));
      setTimeout(() => {
        onCardClick?.(index);
      }, 300);
    } else {
      onCardClick?.(index);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
          onCardClick={handleCardClick}
          showBack={showCardBacks && !flippedCards.has(index)}
        />
      ))}
    </div>
  );
};

interface CardProps {
  card: Card;
  index: number;
  hovered: number | null;
  setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  onCardClick?: (index: number) => void;
  showBack?: boolean;
}

const Card = ({ card, index, hovered, setHovered, onCardClick, showBack = false }: CardProps) => {
  return (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      onClick={() => onCardClick?.(index)}
      className={cn(
        "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out cursor-pointer perspective-1000",
        // Only apply blur and scale effects when cards are showing their backs (during selection)
        showBack && hovered !== null && hovered !== index && "blur-sm scale-[0.98]",
        showBack && hovered === index && "scale-[1.02]"
      )}
    >
      <div className={cn(
        "relative w-full h-full transition-transform duration-500 ease-out transform-style-preserve-3d",
        !showBack && "rotate-y-180"
      )}>
        {/* Card Back */}
        <div 
          className="absolute inset-0 w-full h-full rounded-lg backface-hidden overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop&crop=center"
            alt="Tarot Card Back"
            fill
            className="object-contain rounded-lg"
            style={{
              filter: 'brightness(0.8) contrast(1.2) saturate(1.3)'
            }}
          />
          {/* Mystical overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-indigo-900/20 to-violet-900/40 rounded-lg" />
          
          {/* Central mystical symbol overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 border-2 border-gold/60 rounded-full flex items-center justify-center bg-black/30 backdrop-blur-sm">
              <div className="w-12 h-12 border border-gold/80 rounded-full flex items-center justify-center">
                <span className="text-gold text-xl">✦</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card Front */}
        <div 
          className="absolute inset-0 w-full h-full rounded-lg rotate-y-180 backface-hidden"
        >
          <Image
            src={card.src}
            alt={card.title}
            fill
            className="object-contain rounded-lg"
          />
          <div 
            className={cn(
              "absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end py-6 px-4 transition-all duration-300 rounded-lg",
              hovered === index ? "opacity-100 from-black/95" : "opacity-80"
            )}
          >
            <div className="text-lg md:text-xl font-semibold text-amber-100 drop-shadow-lg">
              {card.title}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
