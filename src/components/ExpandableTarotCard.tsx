"use client";
import Image from "next/image";
import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Waves, Flame, Sword, Coins, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface TarotCardData {
  id: string;
  name: string;
  suit: string;
  number?: number;
  image: string;
  keywords: string[];
  meaning: string;
  reversedMeaning: string;
  description: string;
  fullDescription: string;
}

interface ExpandableTarotCardProps {
  cards: TarotCardData[];
  className?: string;
}

export function ExpandableTarotCard({ cards, className }: ExpandableTarotCardProps) {
  const [active, setActive] = useState<TarotCardData | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const id = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  const getCardImage = (cardId: string) => {
    const cardImages: Record<string, string> = {
      'fool': 'https://www.sacred-texts.com/tarot/pkt/img/ar00.jpg',
      'magician': 'https://www.sacred-texts.com/tarot/pkt/img/ar01.jpg',
      'high-priestess': 'https://www.sacred-texts.com/tarot/pkt/img/ar02.jpg',
      'empress': 'https://www.sacred-texts.com/tarot/pkt/img/ar03.jpg',
      'emperor': 'https://www.sacred-texts.com/tarot/pkt/img/ar04.jpg',
      'hierophant': 'https://www.sacred-texts.com/tarot/pkt/img/ar05.jpg',
      'lovers': 'https://www.sacred-texts.com/tarot/pkt/img/ar06.jpg',
      'chariot': 'https://www.sacred-texts.com/tarot/pkt/img/ar07.jpg',
      'strength': 'https://www.sacred-texts.com/tarot/pkt/img/ar08.jpg',
      'hermit': 'https://www.sacred-texts.com/tarot/pkt/img/ar09.jpg',
      'wheel-of-fortune': 'https://www.sacred-texts.com/tarot/pkt/img/ar10.jpg',
      'justice': 'https://www.sacred-texts.com/tarot/pkt/img/ar11.jpg',
      'hanged-man': 'https://www.sacred-texts.com/tarot/pkt/img/ar12.jpg',
      'death': 'https://www.sacred-texts.com/tarot/pkt/img/ar13.jpg',
      'temperance': 'https://www.sacred-texts.com/tarot/pkt/img/ar14.jpg',
      'devil': 'https://www.sacred-texts.com/tarot/pkt/img/ar15.jpg',
      'tower': 'https://www.sacred-texts.com/tarot/pkt/img/ar16.jpg',
      'star': 'https://www.sacred-texts.com/tarot/pkt/img/ar17.jpg',
      'moon': 'https://www.sacred-texts.com/tarot/pkt/img/ar18.jpg',
      'sun': 'https://www.sacred-texts.com/tarot/pkt/img/ar19.jpg',
      'judgement': 'https://www.sacred-texts.com/tarot/pkt/img/ar20.jpg',
      'world': 'https://www.sacred-texts.com/tarot/pkt/img/ar21.jpg',
    };
    
    return cardImages[cardId] || cardImages['fool'];
  };

  const getSuitIcon = (suit: string) => {
    switch (suit) {
      case 'major': return <Star className="w-4 h-4" />;
      case 'cups': return <Waves className="w-4 h-4" />;
      case 'wands': return <Flame className="w-4 h-4" />;
      case 'swords': return <Sword className="w-4 h-4" />;
      case 'pentacles': return <Coins className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getSuitColor = (suit: string) => {
    switch (suit) {
      case 'major': return 'from-purple-600 via-violet-600 to-purple-700';
      case 'cups': return 'from-blue-500 via-cyan-500 to-blue-600';
      case 'wands': return 'from-orange-500 via-amber-500 to-red-600';
      case 'swords': return 'from-gray-500 via-slate-500 to-gray-600';
      case 'pentacles': return 'from-green-500 via-emerald-500 to-green-600';
      default: return 'from-purple-600 via-violet-600 to-purple-700';
    }
  };

  const getSuitBadgeColor = (suit: string) => {
    switch (suit) {
      case 'major': return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-200';
      case 'cups': return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200';
      case 'wands': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-200';
      case 'swords': return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900 dark:text-gray-200';
      case 'pentacles': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 grid place-items-center z-[100] p-4">
            <motion.button
              key={`button-${active.name}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="flex absolute top-4 right-4 items-center justify-center bg-white dark:bg-gray-800 rounded-full h-8 w-8 shadow-lg z-[101]"
              onClick={() => setActive(null)}
            >
              <CloseIcon />
            </motion.button>
            
            <motion.div
              layoutId={`card-${active.name}-${id}`}
              ref={ref}
              className="w-full max-w-2xl h-full md:h-fit md:max-h-[90%] flex flex-col bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 dark:from-amber-900/20 dark:via-orange-900/20 dark:to-amber-900/20 rounded-3xl overflow-hidden shadow-2xl border border-amber-200/50 dark:border-amber-600/50"
            >
              {/* Header with card info */}
              <div className="p-6 border-b border-amber-200/50 bg-gradient-to-r from-amber-100/80 via-orange-100/80 to-amber-100/80 dark:from-amber-900/40 dark:via-orange-900/40 dark:to-amber-900/40">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    {getSuitIcon(active.suit)}
                    <Badge className={cn("text-sm font-bold border shadow-sm", getSuitBadgeColor(active.suit))}>
                      {active.suit.toUpperCase()}
                    </Badge>
                    {active.number && (
                      <span className={cn(
                        "text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent drop-shadow-sm",
                        getSuitColor(active.suit)
                      )}>
                        {active.number}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setIsReversed(!isReversed)}
                    className="flex items-center gap-2 px-3 py-1 bg-white/80 dark:bg-gray-800/80 rounded-full border border-amber-300/50 hover:bg-amber-100/80 dark:hover:bg-gray-700/80 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="text-sm">{isReversed ? 'Reversed' : 'Upright'}</span>
                  </button>
                </div>
                <motion.h3
                  layoutId={`title-${active.name}-${id}`}
                  className={cn(
                    "text-2xl font-bold mt-3 bg-gradient-to-r bg-clip-text text-transparent",
                    getSuitColor(active.suit)
                  )}
                >
                  {active.name}
                </motion.h3>
              </div>

              {/* Card image and content */}
              <div className="flex-1 flex flex-col md:flex-row">
                <motion.div 
                  layoutId={`image-${active.name}-${id}`}
                  className="md:w-1/3 p-6"
                >
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-amber-300/50">
                    <Image
                      src={getCardImage(active.id)}
                      alt={active.name}
                      fill
                      className={cn(
                        "object-cover transition-transform duration-500",
                        isReversed && "rotate-180"
                      )}
                      style={{ 
                        filter: isReversed 
                          ? 'brightness(0.85) sepia(0.15) saturate(1.1) contrast(1.05)' 
                          : 'brightness(1.05) contrast(1.1) saturate(1.1)'
                      }}
                      unoptimized={true}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-amber-100/10 pointer-events-none rounded-xl" />
                  </div>
                </motion.div>

                <div className="md:w-2/3 p-6 flex flex-col">
                  <div className="flex-1">
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className="space-y-4"
                    >
                      <div>
                        <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">
                          {isReversed ? 'Reversed Meaning' : 'Upright Meaning'}
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {isReversed ? active.reversedMeaning : active.meaning}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                          {active.keywords.map((keyword, i) => (
                            <span 
                              key={i}
                              className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 text-amber-800 dark:text-amber-200 rounded-full border border-amber-300/50 font-medium text-sm shadow-sm"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-200 mb-2">Description</h4>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                          {active.fullDescription}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <motion.div
            layoutId={`card-${card.name}-${id}`}
            key={`card-${card.name}-${id}`}
            onClick={() => setActive(card)}
            className="cursor-pointer group"
          >
            <Card className="p-4 hover:shadow-xl transition-all duration-300 border-amber-200/50 dark:border-amber-600/50 bg-gradient-to-br from-amber-50/50 via-orange-50/50 to-amber-50/50 dark:from-amber-900/10 dark:via-orange-900/10 dark:to-amber-900/10 hover:from-amber-100/70 hover:via-orange-100/70 hover:to-amber-100/70 dark:hover:from-amber-900/20 dark:hover:via-orange-900/20 dark:hover:to-amber-900/20">
              <div className="flex flex-col items-center space-y-3">
                <motion.div layoutId={`image-${card.name}-${id}`}>
                  <div className="relative w-20 h-28 rounded-lg overflow-hidden shadow-md border border-amber-300/50">
                    <Image
                      src={getCardImage(card.id)}
                      alt={card.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized={true}
                    />
                  </div>
                </motion.div>
                
                <div className="text-center space-y-1">
                  <div className="flex items-center justify-center space-x-2">
                    {getSuitIcon(card.suit)}
                    <Badge className={cn("text-xs", getSuitBadgeColor(card.suit))}>
                      {card.suit.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <motion.h3
                    layoutId={`title-${card.name}-${id}`}
                    className={cn(
                      "font-bold text-sm bg-gradient-to-r bg-clip-text text-transparent",
                      getSuitColor(card.suit)
                    )}
                  >
                    {card.name}
                  </motion.h3>
                  
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                    {card.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black dark:text-white"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};
