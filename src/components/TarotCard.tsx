"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Sparkles, Eye, RotateCcw, Star, Moon, Sun, Flame, Waves, Sword, Coins, Crown, Heart, Zap, Shield } from 'lucide-react';
import { createNoise2D } from 'simplex-noise';

interface TarotCard {
  id: string;
  name: string;
  meaning: string;
  reversedMeaning: string;
  suit: 'major' | 'cups' | 'wands' | 'swords' | 'pentacles';
  number?: number;
  keywords: string[];
  element?: 'fire' | 'water' | 'air' | 'earth';
  image: string;
  description: string;
  reversed?: boolean;
}

interface TarotCardProps {
  card: TarotCard;
  isRevealed?: boolean;
  isSelected?: boolean;
  isReversed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: (card: TarotCard) => void;
  onReveal?: () => void;
  className?: string;
  showDetails?: boolean;
}

export function TarotCard({ 
  card, 
  isRevealed = false, 
  isSelected = false, 
  isReversed = false,
  size = 'md',
  onClick, 
  onReveal,
  className,
  showDetails = false 
}: TarotCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Dinamik arka plan için Simplex Noise
  const noisePattern = useMemo(() => {
    const noise = createNoise2D();
    const pattern = [];
    const size = 20; // Desen boyutu
    
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        const value = noise(x * 0.1, y * 0.1);
        pattern.push({
          x: (x / size) * 100,
          y: (y / size) * 100,
          opacity: (value + 1) * 0.3, // 0-0.6 arası opacity
          scale: 0.8 + (value + 1) * 0.2 // 0.8-1.2 arası scale
        });
      }
    }
    return pattern;
  }, []);

  // Kart türüne göre dinamik renk paleti
  const getCardColors = () => {
    const suit = card.suit?.toLowerCase();
    switch (suit) {
      case 'cups':
        return {
          primary: 'from-blue-600/20 via-cyan-500/15 to-blue-800/20',
          accent: 'text-cyan-400',
          glow: 'shadow-cyan-500/25'
        };
      case 'wands':
        return {
          primary: 'from-red-600/20 via-orange-500/15 to-red-800/20',
          accent: 'text-orange-400',
          glow: 'shadow-orange-500/25'
        };
      case 'swords':
        return {
          primary: 'from-gray-600/20 via-slate-500/15 to-gray-800/20',
          accent: 'text-slate-400',
          glow: 'shadow-slate-500/25'
        };
      case 'pentacles':
        return {
          primary: 'from-green-600/20 via-emerald-500/15 to-green-800/20',
          accent: 'text-emerald-400',
          glow: 'shadow-emerald-500/25'
        };
      default:
        return {
          primary: 'from-purple-600/20 via-violet-500/15 to-purple-800/20',
          accent: 'text-violet-400',
          glow: 'shadow-violet-500/25'
        };
    }
  };

  const colors = getCardColors();

  const handleClick = () => {
    if (!isRevealed) {
      setIsFlipped(true);
      setTimeout(() => {
        onReveal?.();
      }, 800);
    }
    onClick?.(card);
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

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'w-20 h-32';
      case 'lg': return 'w-40 h-60';
      default: return 'w-28 h-42';
    }
  };

  const getCardImage = (cardId: string) => {
    // Using high-quality card imagery URLs from sacred-texts (public domain Rider-Waite-Smith deck)
    const cardImages: Record<string, string> = {
      'fool': 'https://www.sacred-texts.com/tarot/pkt/img/ar00.jpg',
      'magician': 'https://www.sacred-texts.com/tarot/pkt/img/ar01.jpg',
      'high-priestess': 'https://www.sacred-texts.com/tarot/pkt/img/ar02.jpg',
      'empress': 'https://www.sacred-texts.com/tarot/pkt/img/ar03.jpg',
      'emperor': 'https://www.sacred-texts.com/tarot/pkt/img/ar04.jpg',
      'lovers': 'https://www.sacred-texts.com/tarot/pkt/img/ar06.jpg',
      'chariot': 'https://www.sacred-texts.com/tarot/pkt/img/ar07.jpg',
      'strength': 'https://www.sacred-texts.com/tarot/pkt/img/ar08.jpg',
      'star': 'https://www.sacred-texts.com/tarot/pkt/img/ar17.jpg',
      'moon': 'https://www.sacred-texts.com/tarot/pkt/img/ar18.jpg',
      'sun': 'https://www.sacred-texts.com/tarot/pkt/img/ar19.jpg',
      'world': 'https://www.sacred-texts.com/tarot/pkt/img/ar21.jpg',
    };
    
    return cardImages[cardId] || cardImages['fool'];
  };

  const getCardSymbol = (cardId: string) => {
    const symbols: Record<string, React.ReactNode> = {
      'fool': <Zap className="w-12 h-12 text-yellow-400" />,
      'magician': <Star className="w-12 h-12 text-purple-400" />,
      'high-priestess': <Moon className="w-12 h-12 text-blue-400" />,
      'empress': <Crown className="w-12 h-12 text-pink-400" />,
      'emperor': <Shield className="w-12 h-12 text-red-400" />,
      'lovers': <Heart className="w-12 h-12 text-rose-400" />,
      'chariot': <Zap className="w-12 h-12 text-orange-400" />,
      'strength': <Shield className="w-12 h-12 text-green-400" />,
      'star': <Star className="w-12 h-12 text-yellow-400" />,
      'moon': <Moon className="w-12 h-12 text-indigo-400" />,
      'sun': <Sun className="w-12 h-12 text-amber-400" />,
      'world': <Sparkles className="w-12 h-12 text-emerald-400" />,
    };
    return symbols[cardId] || <Star className="w-12 h-12 text-purple-400" />;
  };

  const cardContent = isRevealed || isFlipped ? card : null;
  const displayMeaning = isReversed ? card.reversedMeaning : card.meaning;

  return (
    <HoverCard openDelay={300} closeDelay={100}>
      <HoverCardTrigger asChild>
        <div 
          className={cn(
            "relative cursor-pointer transition-all duration-500",
            "hover:scale-105 hover:-translate-y-2",
            isSelected && "scale-105 -translate-y-2",
            isHovered && "transform rotate-1",
            getSizeClasses(),
            className
          )}
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ perspective: '1000px' }}
        >
          <div 
            className={cn(
              "relative w-full h-full transition-transform duration-800 ease-out",
              "transform-style-preserve-3d",
              (isRevealed || isFlipped) && "rotate-y-180"
            )}
          >
            {/* Card Back */}
            <Card className={cn(
              "absolute inset-0 w-full h-full rounded-xl overflow-hidden",
              "border-2 border-gradient shadow-xl hover:shadow-2xl",
              "bg-gradient-to-br from-indigo-900/95 via-purple-900/95 to-violet-900/95",
              "backdrop-blur-sm border-purple-500/20",
              isSelected && "ring-2 ring-purple-400 ring-offset-2 ring-offset-background",
            )} style={{ backfaceVisibility: 'hidden' }}>
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Intricate Mystical Pattern Background */}
                <div className="absolute inset-0 opacity-40">
                  {/* Corner mystical symbols */}
                  <div className="absolute top-2 left-2">
                    <Star className="w-3 h-3 text-yellow-300 animate-pulse" />
                  </div>
                  <div className="absolute top-2 right-2">
                    <Moon className="w-3 h-3 text-blue-300 animate-pulse" style={{ animationDelay: '0.5s' }} />
                  </div>
                  <div className="absolute bottom-2 left-2">
                    <Sun className="w-3 h-3 text-amber-300 animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>
                  <div className="absolute bottom-2 right-2">
                    <Sparkles className="w-3 h-3 text-pink-300 animate-pulse" style={{ animationDelay: '1.5s' }} />
                  </div>
                  
                  {/* Central Mandala-like Pattern */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    {/* Outer Ring */}
                    <div className="w-20 h-20 border-2 border-amber-200/30 rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '30s' }}>
                      {/* Middle Ring */}
                      <div className="w-14 h-14 border border-amber-200/50 rounded-full flex items-center justify-center relative">
                        {/* Inner Ring */}
                        <div className="w-8 h-8 border border-amber-200/70 rounded-full flex items-center justify-center">
                          <div className="w-3 h-3 bg-amber-200/90 rounded-full animate-pulse"></div>
                        </div>
                        
                        {/* Small decorative dots around middle ring */}
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-1 h-1 bg-amber-200/60 rounded-full"
                            style={{
                              top: '50%',
                              left: '50%',
                              transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-12px)`
                            }}
                          />
                        ))}
                      </div>
                      
                      {/* Outer decorative elements */}
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-3 bg-gradient-to-t from-amber-200/40 to-transparent rounded-full"
                          style={{
                            top: '50%',
                            left: '50%',
                            transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-16px)`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Decorative border lines */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-1 h-6 bg-gradient-to-b from-amber-200/40 to-transparent rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-1 h-6 bg-gradient-to-t from-amber-200/40 to-transparent rounded-full"></div>
                  </div>
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <div className="h-1 w-6 bg-gradient-to-r from-amber-200/40 to-transparent rounded-full"></div>
                  </div>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="h-1 w-6 bg-gradient-to-l from-amber-200/40 to-transparent rounded-full"></div>
                  </div>
                </div>
                
                {/* Center Content */}
                <div className="text-center text-amber-100 z-10">
                  <div className="mb-2">
                    <div className="w-10 h-10 mx-auto bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <Star className="w-5 h-5 text-amber-100 animate-pulse" />
                    </div>
                  </div>
                  <div className="text-xs font-bold tracking-wider mb-1">MYSTICAL</div>
                  <div className="text-xs opacity-90 font-light tracking-widest">TAROT</div>
                  
                  {/* Decorative Lines */}
                  <div className="mt-2 flex justify-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="w-1 h-1 bg-amber-200/60 rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Multiple gradient overlays for depth - Modern Tech Stack Upgrade */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-tr from-transparent via-amber-100/5 to-transparent pointer-events-none"
                )} />
                
                {/* Kart türüne göre dinamik gradient */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-bl pointer-events-none",
                  colors.primary
                )} />
                
                {/* Simplex noise tabanlı dinamik desenler */}
                <div className="absolute inset-0 pointer-events-none">
                  {noisePattern.map((dot, i) => (
                    <div
                      key={i}
                      className={cn(
                        "absolute w-1 h-1 rounded-full animate-pulse",
                        colors.accent.replace('text-', 'bg-').replace('/400', '/20')
                      )}
                      style={{
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                        opacity: dot.opacity,
                        transform: `scale(${dot.scale})`,
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '3s'
                      }}
                    />
                  ))}
                </div>
                
                {/* Glow effect */}
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none",
                  colors.glow
                )} />
              </div>
            </Card>

            {/* Card Front */}
            <Card className={cn(
              "absolute inset-0 w-full h-full rounded-xl overflow-hidden",
              "border-2 shadow-xl hover:shadow-2xl",
              "bg-card/95 backdrop-blur-sm relative",
              "border-amber-300/50 dark:border-amber-600/30",
              isSelected && "ring-2 ring-amber-400 ring-offset-2 ring-offset-background",
            )} style={{ 
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden'
            }}>
              {/* Dinamik arka plan deseni - Ön yüz */}
              <div className="absolute inset-0 pointer-events-none">
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-10",
                  colors.primary
                )} />
                
                {/* Subtle noise pattern */}
                <div className="absolute inset-0">
                  {noisePattern.slice(0, 50).map((dot, i) => (
                    <div
                      key={`front-${i}`}
                      className={cn(
                        "absolute w-0.5 h-0.5 rounded-full",
                        colors.accent.replace('text-', 'bg-').replace('/400', '/10')
                      )}
                      style={{
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                        opacity: dot.opacity * 0.3,
                        transform: `scale(${dot.scale * 0.5})`
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="w-full h-full flex flex-col relative">
                {/* Ornate Header */}
                <div className="p-2 flex justify-between items-center border-b border-amber-300/30 bg-card/80 backdrop-blur-sm relative">
                  {/* Decorative corner elements */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-amber-400/50"></div>
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-amber-400/50"></div>
                  
                  <div className="flex items-center space-x-1">
                    {getSuitIcon(card.suit)}
                    <Badge className={cn("text-xs font-bold border shadow-sm", getSuitBadgeColor(card.suit))}>
                      {card.suit.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    {card.number && (
                      <span className={cn(
                        "text-lg font-bold bg-gradient-to-r bg-clip-text text-transparent drop-shadow-sm",
                        getSuitColor(card.suit)
                      )}>
                        {card.number}
                      </span>
                    )}
                    {isReversed && (
                      <RotateCcw className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    )}
                  </div>
                </div>

                {/* Card Image/Symbol */}
                <div className="flex-1 flex items-center justify-center p-2 relative overflow-hidden">
                  {/* Vintage paper texture overlay */}
                  <div className="absolute inset-0 bg-card/20 backdrop-blur-sm"></div>
                  
                  <div className={cn(
                    "text-center transition-transform duration-500 w-full h-full flex flex-col items-center justify-center relative z-10",
                    isReversed && "transform rotate-180"
                  )}>
                    {/* Show actual tarot card image for better visual appeal */}
                    <div className="relative w-full h-full max-w-[110px] max-h-[140px] rounded-lg overflow-hidden shadow-lg border border-amber-400/30">
                      <Image
                        src={getCardImage(card.id)}
                        alt={card.name}
                        width={110}
                        height={140}
                        className="w-full h-full object-cover rounded-lg"
                        style={{ 
                          filter: isReversed 
                            ? 'brightness(0.85) sepia(0.15) saturate(1.1) contrast(1.05)' 
                            : 'brightness(1.05) contrast(1.1) saturate(1.1)'
                        }}
                        unoptimized={true}
                        onError={(e) => {
                          // Fallback to symbol if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && parent.parentElement) {
                            const fallbackDiv = document.createElement('div');
                            fallbackDiv.className = 'w-full h-full flex flex-col items-center justify-center bg-card/80 backdrop-blur-sm border border-amber-300/30 rounded-lg';
                            fallbackDiv.innerHTML = `
                              <div class="mb-2 flex justify-center">${getCardSymbol(card.id)}</div>
                              <div class="text-4xl filter drop-shadow-sm">${card.image}</div>
                            `;
                            parent.parentElement.appendChild(fallbackDiv);
                            parent.remove();
                          }
                        }}
                      />
                      
                      {/* Antique vignette effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-amber-100/10 pointer-events-none rounded-lg" />
                      
                      {/* Vintage frame effect */}
                      <div className="absolute inset-0 border border-amber-400/40 rounded-lg pointer-events-none" 
                           style={{
                             boxShadow: 'inset 0 0 0 1px rgba(251, 191, 36, 0.2), inset 0 0 15px rgba(180, 83, 9, 0.1)'
                           }} />
                      
                      {/* Corner ornaments */}
                      <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-amber-500/60"></div>
                      <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-amber-500/60"></div>
                      <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-amber-500/60"></div>
                      <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-amber-500/60"></div>
                    </div>
                  </div>
                </div>

                {/* Card Name & Keywords */}
                <div className="p-2 text-center border-t border-amber-300/30 bg-card/80 backdrop-blur-sm relative">
                  {/* Decorative bottom corner elements */}
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-amber-400/50"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-amber-400/50"></div>
                  
                  <h3 className={cn(
                    "font-bold text-xs mb-1 bg-gradient-to-r bg-clip-text text-transparent drop-shadow-sm",
                    getSuitColor(card.suit)
                  )}>
                    {card.name}
                  </h3>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {card.keywords.slice(0, 2).map((keyword, index) => (
                      <span 
                        key={index}
                        className="text-xs px-1.5 py-0.5 bg-card/90 text-amber-800 dark:text-amber-200 rounded-full border border-amber-300/30 font-medium shadow-sm backdrop-blur-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Ornate Corner Decorations */}
                <div className="absolute top-1 left-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500/70" />
                </div>
                <div className="absolute top-1 right-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500/70" />
                </div>
                <div className="absolute bottom-1 left-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500/70" />
                </div>
                <div className="absolute bottom-1 right-1">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500/70" />
                </div>
                
                {/* Antique paper texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-card/10 to-card/20 pointer-events-none rounded-xl backdrop-blur-sm" />
              </div>
            </Card>
          </div>

          {/* Selection Indicator */}
          {isSelected && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center z-20 ring-2 ring-amber-100 shadow-lg">
              <Eye className="w-3 h-3 text-amber-100" />
            </div>
          )}
        </div>
      </HoverCardTrigger>

      {/* Hover Card Details */}
      {showDetails && cardContent && (
        <HoverCardContent 
          className="w-80 bg-background/95 backdrop-blur-sm border border-border/50 shadow-xl"
          side="right"
          align="center"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getCardSymbol(cardContent.id)}
                <CardTitle className="text-lg font-bold text-foreground">
                  {cardContent.name}
                </CardTitle>
              </div>
              <Badge className={getSuitBadgeColor(cardContent.suit)}>
                {cardContent.suit}
              </Badge>
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <div className="text-sm font-medium text-foreground flex items-center gap-2">
                {isReversed ? <RotateCcw className="w-4 h-4" /> : <Star className="w-4 h-4" />}
                {isReversed ? 'Reversed Meaning:' : 'Upright Meaning:'}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {displayMeaning}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-foreground">Description:</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cardContent.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1">
              {cardContent.keywords.map((keyword, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {keyword}
                </Badge>
              ))}
            </div>

            {cardContent.element && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4" />
                <span>Element: {cardContent.element}</span>
              </div>
            )}
          </div>
        </HoverCardContent>
      )}
    </HoverCard>
  );
}

// Tarot deck data
export const TAROT_DECK: TarotCard[] = [
  // Major Arcana
  {
    id: 'fool',
    name: 'The Fool',
    meaning: 'New beginnings, innocence, spontaneity, free spirit',
    reversedMeaning: 'Recklessness, taken advantage of, inconsideration',
    suit: 'major',
    number: 0,
    keywords: ['New beginnings', 'Innocence', 'Adventure', 'Freedom'],
    image: '🃏',
    description: 'The Fool represents the beginning of a spiritual journey, embracing new experiences with an open heart and mind.'
  },
  {
    id: 'magician',
    name: 'The Magician',
    meaning: 'Manifestation, resourcefulness, power, inspired action',
    reversedMeaning: 'Manipulation, poor planning, untapped talents',
    suit: 'major',
    number: 1,
    keywords: ['Manifestation', 'Power', 'Skill', 'Concentration'],
    image: '🎩',
    description: 'The Magician symbolizes the power to manifest desires into reality through focused will and action.'
  },
  {
    id: 'high-priestess',
    name: 'The High Priestess',
    meaning: 'Intuition, sacred knowledge, divine feminine, subconscious mind',
    reversedMeaning: 'Secrets, disconnected from intuition, withdrawal',
    suit: 'major',
    number: 2,
    keywords: ['Intuition', 'Mystery', 'Spirituality', 'Inner voice'],
    image: '🌙',
    description: 'The High Priestess represents inner wisdom, psychic abilities, and the mystical connection to the divine feminine.'
  },
  {
    id: 'empress',
    name: 'The Empress',
    meaning: 'Femininity, beauty, nature, nurturing, abundance',
    reversedMeaning: 'Creative block, dependence on others',
    suit: 'major',
    number: 3,
    keywords: ['Abundance', 'Nurturing', 'Fertility', 'Mother'],
    image: '👑',
    description: 'The Empress embodies creative abundance, maternal energy, and the fertile power of nature.'
  },
  {
    id: 'emperor',
    name: 'The Emperor',
    meaning: 'Authority, establishment, structure, father figure',
    reversedMeaning: 'Domination, excessive control, lack of discipline',
    suit: 'major',
    number: 4,
    keywords: ['Authority', 'Structure', 'Control', 'Father'],
    image: '⚔️',
    description: 'The Emperor represents leadership, structure, and the establishment of order through discipline and authority.'
  },
  {
    id: 'lovers',
    name: 'The Lovers',
    meaning: 'Love, harmony, relationships, values alignment',
    reversedMeaning: 'Disharmony, imbalance, misalignment of values',
    suit: 'major',
    number: 6,
    keywords: ['Love', 'Choice', 'Relationships', 'Values'],
    image: '💕',
    description: 'The Lovers card represents deep connections, important choices, and the alignment of values in relationships.'
  },
  {
    id: 'chariot',
    name: 'The Chariot',
    meaning: 'Control, willpower, success, determination',
    reversedMeaning: 'Lack of control, lack of direction, aggression',
    suit: 'major',
    number: 7,
    keywords: ['Victory', 'Willpower', 'Success', 'Control'],
    image: '🏇',
    description: 'The Chariot symbolizes triumph through determination, self-control, and focused direction.'
  },
  {
    id: 'strength',
    name: 'Strength',
    meaning: 'Strength, courage, persuasion, influence, compassion',
    reversedMeaning: 'Inner strength, self-doubt, low energy',
    suit: 'major',
    number: 8,
    keywords: ['Courage', 'Strength', 'Influence', 'Compassion'],
    image: '🦁',
    description: 'Strength represents inner courage, gentle control, and the power of compassion over force.'
  },
  {
    id: 'star',
    name: 'The Star',
    meaning: 'Hope, faith, purpose, renewal, spirituality',
    reversedMeaning: 'Lack of faith, despair, self-trust, disconnection',
    suit: 'major',
    number: 17,
    keywords: ['Hope', 'Faith', 'Purpose', 'Spirituality'],
    image: '⭐',
    description: 'The Star brings hope, healing, and spiritual guidance, illuminating the path forward with divine light.'
  },
  {
    id: 'moon',
    name: 'The Moon',
    meaning: 'Illusion, fear, anxiety, subconscious, intuition',
    reversedMeaning: 'Release of fear, repressed emotion, inner confusion',
    suit: 'major',
    number: 18,
    keywords: ['Mystery', 'Illusion', 'Intuition', 'Dreams'],
    image: '🌛',
    description: 'The Moon reveals hidden truths, subconscious fears, and the mysterious realm of dreams and intuition.'
  },
  {
    id: 'sun',
    name: 'The Sun',
    meaning: 'Positivity, fun, warmth, success, vitality',
    reversedMeaning: 'Inner child, feeling down, overly optimistic',
    suit: 'major',
    number: 19,
    keywords: ['Joy', 'Success', 'Positivity', 'Vitality'],
    image: '☀️',
    description: 'The Sun radiates pure joy, success, and vitality, bringing warmth and positive energy to all endeavors.'
  },
  {
    id: 'world',
    name: 'The World',
    meaning: 'Completion, accomplishment, travel, success',
    reversedMeaning: 'Incomplete, no closure, lack of achievement',
    suit: 'major',
    number: 21,
    keywords: ['Completion', 'Success', 'Fulfillment', 'Achievement'],
    image: '🌍',
    description: 'The World represents completion, fulfillment, and the successful end of a major life cycle or project.'
  },
];
