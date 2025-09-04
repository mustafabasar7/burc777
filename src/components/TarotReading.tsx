"use client";

import { useState, useCallback } from 'react';
import { TarotCard, TAROT_DECK } from './TarotCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Shuffle, RotateCcw, BookOpen, Sparkles, Eye } from 'lucide-react';

interface TarotCardType {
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

interface ReadingSpread {
  id: string;
  name: string;
  description: string;
  positions: {
    id: string;
    name: string;
    meaning: string;
    x: number;
    y: number;
    rotation?: number;
  }[];
}

const TAROT_SPREADS: ReadingSpread[] = [
  {
    id: 'three-card',
    name: 'Three Card Reading',
    description: 'Past, Present, Future - A simple yet powerful spread for general guidance.',
    positions: [
      { id: 'past', name: 'Past', meaning: 'Past influences and experiences', x: 20, y: 50 },
      { id: 'present', name: 'Present', meaning: 'Current situation and energies', x: 50, y: 50 },
      { id: 'future', name: 'Future', meaning: 'Potential outcomes and direction', x: 80, y: 50 }
    ]
  },
  {
    id: 'single-card',
    name: 'Daily Card',
    description: 'Single card for daily guidance and insight.',
    positions: [
      { id: 'daily', name: 'Daily Guidance', meaning: 'Your message for today', x: 50, y: 50 }
    ]
  },
  {
    id: 'celtic-cross',
    name: 'Celtic Cross',
    description: 'Comprehensive 10-card spread for deep insight into a situation.',
    positions: [
      { id: 'situation', name: 'Current Situation', meaning: 'The heart of the matter', x: 50, y: 60 },
      { id: 'challenge', name: 'Challenge', meaning: 'What crosses you', x: 50, y: 60, rotation: 90 },
      { id: 'distant-past', name: 'Distant Past', meaning: 'Foundation of the situation', x: 50, y: 80 },
      { id: 'possible-outcome', name: 'Possible Outcome', meaning: 'What may come to pass', x: 50, y: 40 },
      { id: 'recent-past', name: 'Recent Past', meaning: 'What is behind you', x: 30, y: 60 },
      { id: 'near-future', name: 'Near Future', meaning: 'What lies ahead', x: 70, y: 60 },
      { id: 'your-approach', name: 'Your Approach', meaning: 'How you approach the situation', x: 85, y: 80 },
      { id: 'external-influences', name: 'External Influences', meaning: 'How others see you', x: 85, y: 60 },
      { id: 'hopes-fears', name: 'Hopes & Fears', meaning: 'Your inner emotions', x: 85, y: 40 },
      { id: 'final-outcome', name: 'Final Outcome', meaning: 'The ultimate result', x: 85, y: 20 }
    ]
  }
];

interface TarotReadingProps {
  onCardSelect?: (card: TarotCardType, position: string) => void;
  className?: string;
}

export function TarotReading({ onCardSelect, className }: TarotReadingProps) {
  const [selectedSpread, setSelectedSpread] = useState<ReadingSpread>(TAROT_SPREADS[0]);
  const [shuffledDeck, setShuffledDeck] = useState<TarotCardType[]>([]);
  const [selectedCards, setSelectedCards] = useState<Map<string, TarotCardType>>(new Map());
  const [revealedPositions, setRevealedPositions] = useState<Set<string>>(new Set());
  const [isShuffling, setIsShuffling] = useState(false);
  const [readingComplete, setReadingComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState<'spread' | 'shuffle' | 'select' | 'reading'>('spread');

  const shuffleDeck = useCallback(() => {
    setIsShuffling(true);
    setSelectedCards(new Map());
    setRevealedPositions(new Set());
    setReadingComplete(false);
    
    // Create shuffled deck with some cards reversed
    const deck = [...TAROT_DECK].map(card => ({
      ...card,
      reversed: Math.random() < 0.3 // 30% chance of being reversed
    }));
    
    // Fisher-Yates shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    
    setTimeout(() => {
      setShuffledDeck(deck);
      setIsShuffling(false);
      setCurrentStep('select');
    }, 2000);
  }, []);

  const selectCardForPosition = useCallback((positionId: string) => {
    if (selectedCards.has(positionId) || shuffledDeck.length === 0) return;
    
    const card = shuffledDeck[selectedCards.size];
    const newSelectedCards = new Map(selectedCards);
    newSelectedCards.set(positionId, card);
    setSelectedCards(newSelectedCards);
    
    onCardSelect?.(card, positionId);
    
    // Check if all positions are filled
    if (newSelectedCards.size === selectedSpread.positions.length) {
      setCurrentStep('reading');
    }
  }, [selectedCards, shuffledDeck, selectedSpread.positions.length, onCardSelect]);

  const revealCard = useCallback((positionId: string) => {
    const newRevealed = new Set(revealedPositions);
    newRevealed.add(positionId);
    setRevealedPositions(newRevealed);
    
    if (newRevealed.size === selectedSpread.positions.length) {
      setReadingComplete(true);
    }
  }, [revealedPositions, selectedSpread.positions.length]);

  const resetReading = useCallback(() => {
    setSelectedCards(new Map());
    setRevealedPositions(new Set());
    setReadingComplete(false);
    setCurrentStep('spread');
  }, []);

  const getStepProgress = () => {
    switch (currentStep) {
      case 'spread': return 25;
      case 'shuffle': return 50;
      case 'select': return 75;
      case 'reading': return 100;
      default: return 0;
    }
  };

  return (
    <div className={cn("w-full max-w-6xl mx-auto space-y-6", className)}>
      {/* Progress Header */}
      <Card className="shadow-lg border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="w-6 h-6 text-purple-500" />
                Tarot Reading
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                {selectedSpread.name} - {selectedSpread.description}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={resetReading}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Progress</span>
              <span>{currentStep === 'reading' ? 'Reading Complete' : `Step ${getStepProgress() / 25} of 4`}</span>
            </div>
            <Progress value={getStepProgress()} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      <Tabs value={currentStep === 'reading' ? 'reading' : 'setup'} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="setup" className="flex items-center gap-2">
            <Shuffle className="w-4 h-4" />
            Setup Reading
          </TabsTrigger>
          <TabsTrigger value="reading" disabled={currentStep !== 'reading'} className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Your Reading
          </TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="space-y-6">
          {/* Spread Selection */}
          {currentStep === 'spread' && (
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Spread</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TAROT_SPREADS.map((spread) => (
                    <Card
                      key={spread.id}
                      className={cn(
                        "cursor-pointer transition-all hover:shadow-lg",
                        selectedSpread.id === spread.id && "ring-2 ring-primary ring-offset-2"
                      )}
                      onClick={() => setSelectedSpread(spread)}
                    >
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg mb-2">{spread.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{spread.description}</p>
                        <Badge variant="outline">
                          {spread.positions.length} card{spread.positions.length > 1 ? 's' : ''}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="flex justify-center mt-6">
                  <Button onClick={() => setCurrentStep('shuffle')} size="lg">
                    <Shuffle className="w-5 h-5 mr-2" />
                    Continue with {selectedSpread.name}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Shuffling */}
          {currentStep === 'shuffle' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Shuffling the Deck</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className={cn(
                    "text-6xl transition-transform duration-1000",
                    isShuffling && "animate-spin"
                  )}>
                    🃏
                  </div>
                </div>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Focus on your question while the cards are being shuffled. The universe is preparing your message...
                </p>
                {!isShuffling && (
                  <Button onClick={shuffleDeck} size="lg">
                    <Shuffle className="w-5 h-5 mr-2" />
                    Shuffle Cards
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Card Selection */}
          {currentStep === 'select' && (
            <Card>
              <CardHeader>
                <CardTitle>Select Your Cards</CardTitle>
                <p className="text-muted-foreground">
                  Click on each position to draw a card. Selected: {selectedCards.size}/{selectedSpread.positions.length}
                </p>
              </CardHeader>
              <CardContent>
                <div className="relative w-full min-h-[400px] bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-indigo-950/20 rounded-xl border-2 border-dashed border-purple-200 dark:border-purple-700 overflow-hidden">
                  {/* Responsive Grid Layout for Different Spreads */}
                  {selectedSpread.id === 'single-card' && (
                    <div className="flex items-center justify-center h-full min-h-[400px]">
                      <div onClick={() => selectCardForPosition(selectedSpread.positions[0].id)}>
                        {selectedCards.has(selectedSpread.positions[0].id) ? (
                          <TarotCard
                            card={selectedCards.get(selectedSpread.positions[0].id)!}
                            size="lg"
                            isSelected={true}
                            className="transform hover:scale-105 transition-all duration-300 shadow-xl"
                          />
                        ) : (
                          <div className="w-40 h-60 border-3 border-dashed border-purple-300 dark:border-purple-600 rounded-xl flex flex-col items-center justify-center bg-white/80 dark:bg-gray-800/80 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 cursor-pointer shadow-lg">
                            <Eye className="w-8 h-8 text-purple-400 mb-3" />
                            <span className="text-sm text-center text-purple-600 dark:text-purple-400 font-semibold">
                              {selectedSpread.positions[0].name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedSpread.id === 'three-card' && (
                    <div className="flex items-center justify-center h-full min-h-[400px] gap-6 px-4">
                      {selectedSpread.positions.map((position) => {
                        const hasCard = selectedCards.has(position.id);
                        return (
                          <div
                            key={position.id}
                            className="flex flex-col items-center gap-3"
                            onClick={() => selectCardForPosition(position.id)}
                          >
                            {hasCard ? (
                              <TarotCard
                                card={selectedCards.get(position.id)!}
                                size="md"
                                isSelected={true}
                                className="transform hover:scale-105 transition-all duration-300 shadow-lg"
                              />
                            ) : (
                              <div className="w-28 h-42 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-lg flex flex-col items-center justify-center bg-white/80 dark:bg-gray-800/80 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 cursor-pointer shadow-md">
                                <Eye className="w-6 h-6 text-purple-400 mb-2" />
                                <span className="text-xs text-center text-purple-600 dark:text-purple-400 font-medium px-2">
                                  {position.name}
                                </span>
                              </div>
                            )}
                            <div className="text-center">
                              <div className="text-sm font-medium text-purple-700 dark:text-purple-300">
                                {position.name}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {position.meaning}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {selectedSpread.id === 'celtic-cross' && (
                    <div className="relative w-full h-full min-h-[500px] p-6">
                      {/* Celtic Cross Layout - Responsive positioning */}
                      <div className="grid grid-cols-12 grid-rows-8 gap-2 h-full">
                        {selectedSpread.positions.map((position) => {
                          const hasCard = selectedCards.has(position.id);
                          let gridClass = '';
                          
                          // Responsive grid positioning for Celtic Cross
                          switch (position.id) {
                            case 'situation':
                              gridClass = 'col-start-5 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'challenge':
                              gridClass = 'col-start-5 col-span-2 row-start-4 row-span-2 rotate-90';
                              break;
                            case 'distant-past':
                              gridClass = 'col-start-5 col-span-2 row-start-6 row-span-2';
                              break;
                            case 'possible-outcome':
                              gridClass = 'col-start-5 col-span-2 row-start-2 row-span-2';
                              break;
                            case 'recent-past':
                              gridClass = 'col-start-2 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'near-future':
                              gridClass = 'col-start-8 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'your-approach':
                              gridClass = 'col-start-10 col-span-2 row-start-6 row-span-2';
                              break;
                            case 'external-influences':
                              gridClass = 'col-start-10 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'hopes-fears':
                              gridClass = 'col-start-10 col-span-2 row-start-2 row-span-2';
                              break;
                            case 'final-outcome':
                              gridClass = 'col-start-10 col-span-2 row-start-1 row-span-1';
                              break;
                          }
                          
                          return (
                            <div
                              key={position.id}
                              className={cn(
                                "flex items-center justify-center cursor-pointer",
                                gridClass
                              )}
                              onClick={() => selectCardForPosition(position.id)}
                            >
                              {hasCard ? (
                                <TarotCard
                                  card={selectedCards.get(position.id)!}
                                  size="sm"
                                  isSelected={true}
                                  className="transform hover:scale-110 transition-all duration-300"
                                />
                              ) : (
                                <div className="w-20 h-32 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-lg flex flex-col items-center justify-center bg-white/80 dark:bg-gray-800/80 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 text-center p-1">
                                  <Eye className="w-4 h-4 text-purple-400 mb-1" />
                                  <span className="text-xs text-purple-600 dark:text-purple-400 font-medium leading-tight">
                                    {position.name.split(' ').map((word, i) => (
                                      <div key={i}>{word}</div>
                                    ))}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Fallback for other spreads - Absolute positioning */}
                  {!['single-card', 'three-card', 'celtic-cross'].includes(selectedSpread.id) && (
                    <>
                      {selectedSpread.positions.map((position) => {
                        const hasCard = selectedCards.has(position.id);
                        return (
                          <div
                            key={position.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                            style={{
                              left: `${Math.min(Math.max(position.x, 15), 85)}%`,
                              top: `${Math.min(Math.max(position.y, 15), 85)}%`,
                              transform: `translate(-50%, -50%) rotate(${position.rotation || 0}deg)`
                            }}
                            onClick={() => selectCardForPosition(position.id)}
                          >
                            {hasCard ? (
                              <TarotCard
                                card={selectedCards.get(position.id)!}
                                size="sm"
                                isSelected={true}
                                className="transform hover:scale-110 transition-transform"
                              />
                            ) : (
                              <div className="w-24 h-36 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-lg flex flex-col items-center justify-center bg-background/50 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors">
                                <Eye className="w-6 h-6 text-purple-400 mb-2" />
                                <span className="text-xs text-center text-purple-600 dark:text-purple-400 font-medium">
                                  {position.name}
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="reading" className="space-y-6">
          {/* Reading Results */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Visual Spread */}
            <Card className="shadow-lg bg-card/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Your Spread
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative w-full min-h-[400px] bg-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20">
                  {/* Responsive Layout for Reading View */}
                  {selectedSpread.id === 'single-card' && (
                    <div className="flex items-center justify-center h-full min-h-[400px]">
                      {(() => {
                        const card = selectedCards.get(selectedSpread.positions[0].id);
                        const isRevealed = revealedPositions.has(selectedSpread.positions[0].id);
                        
                        if (!card) return null;
                        
                        return (
                          <TarotCard
                            card={card}
                            size="lg"
                            isRevealed={isRevealed}
                            isReversed={card.reversed}
                            onReveal={() => revealCard(selectedSpread.positions[0].id)}
                            showDetails={true}
                            className="transform hover:scale-105 transition-all duration-300 shadow-xl"
                          />
                        );
                      })()}
                    </div>
                  )}

                  {selectedSpread.id === 'three-card' && (
                    <div className="flex items-center justify-center h-full min-h-[400px] gap-6 px-4">
                      {selectedSpread.positions.map((position) => {
                        const card = selectedCards.get(position.id);
                        const isRevealed = revealedPositions.has(position.id);
                        
                        if (!card) return null;
                        
                        return (
                          <div key={position.id} className="flex flex-col items-center gap-3">
                            <TarotCard
                              card={card}
                              size="md"
                              isRevealed={isRevealed}
                              isReversed={card.reversed}
                              onReveal={() => revealCard(position.id)}
                              showDetails={true}
                              className="transform hover:scale-105 transition-all duration-300 shadow-lg"
                            />
                            <div className="text-center">
                              <div className="text-sm font-medium text-purple-700 dark:text-purple-300">
                                {position.name}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {position.meaning}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {selectedSpread.id === 'celtic-cross' && (
                    <div className="relative w-full h-full min-h-[500px] p-4">
                      <div className="grid grid-cols-12 grid-rows-8 gap-1 h-full">
                        {selectedSpread.positions.map((position) => {
                          const card = selectedCards.get(position.id);
                          const isRevealed = revealedPositions.has(position.id);
                          
                          if (!card) return null;
                          
                          let gridClass = '';
                          
                          switch (position.id) {
                            case 'situation':
                              gridClass = 'col-start-5 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'challenge':
                              gridClass = 'col-start-5 col-span-2 row-start-4 row-span-2 rotate-90';
                              break;
                            case 'distant-past':
                              gridClass = 'col-start-5 col-span-2 row-start-6 row-span-2';
                              break;
                            case 'possible-outcome':
                              gridClass = 'col-start-5 col-span-2 row-start-2 row-span-2';
                              break;
                            case 'recent-past':
                              gridClass = 'col-start-2 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'near-future':
                              gridClass = 'col-start-8 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'your-approach':
                              gridClass = 'col-start-10 col-span-2 row-start-6 row-span-2';
                              break;
                            case 'external-influences':
                              gridClass = 'col-start-10 col-span-2 row-start-4 row-span-2';
                              break;
                            case 'hopes-fears':
                              gridClass = 'col-start-10 col-span-2 row-start-2 row-span-2';
                              break;
                            case 'final-outcome':
                              gridClass = 'col-start-10 col-span-2 row-start-1 row-span-1';
                              break;
                          }
                          
                          return (
                            <div
                              key={position.id}
                              className={cn(
                                "flex items-center justify-center",
                                gridClass
                              )}
                            >
                              <TarotCard
                                card={card}
                                size="sm"
                                isRevealed={isRevealed}
                                isReversed={card.reversed}
                                onReveal={() => revealCard(position.id)}
                                showDetails={true}
                                className="transform hover:scale-110 transition-all duration-300"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Fallback for other spreads */}
                  {!['single-card', 'three-card', 'celtic-cross'].includes(selectedSpread.id) && (
                    <>
                      {selectedSpread.positions.map((position) => {
                        const card = selectedCards.get(position.id);
                        const isRevealed = revealedPositions.has(position.id);
                        
                        if (!card) return null;
                        
                        return (
                          <div
                            key={position.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: `${Math.min(Math.max(position.x, 15), 85)}%`,
                              top: `${Math.min(Math.max(position.y, 15), 85)}%`,
                              transform: `translate(-50%, -50%) rotate(${position.rotation || 0}deg)`
                            }}
                          >
                            <TarotCard
                              card={card}
                              size="sm"
                              isRevealed={isRevealed}
                              isReversed={card.reversed}
                              onReveal={() => revealCard(position.id)}
                              showDetails={true}
                              className="transform hover:scale-110 transition-transform"
                            />
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Detailed Interpretations */}
            <Card className="shadow-lg bg-card/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-500" />
                  Card Interpretations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[500px] overflow-y-auto">
                {selectedSpread.positions.map((position) => {
                  const card = selectedCards.get(position.id);
                  const isRevealed = revealedPositions.has(position.id);
                  
                  if (!card) return null;
                  
                  return (
                    <div key={position.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-lg flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                          {position.name}
                        </h4>
                        {!isRevealed && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => revealCard(position.id)}
                            className="hover:bg-purple-50 dark:hover:bg-purple-900/20"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Reveal
                          </Button>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground italic">{position.meaning}</p>
                      {isRevealed && (
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 rounded-lg p-4 space-y-3 border border-purple-200/50 dark:border-purple-700/50">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-purple-800 dark:text-purple-200">{card.name}</span>
                            {card.reversed && (
                              <Badge variant="secondary" className="text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                                <RotateCcw className="w-3 h-3 mr-1" />
                                Reversed
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {card.suit.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                            {card.reversed ? card.reversedMeaning : card.meaning}
                          </p>
                          <div className="space-y-2">
                            <div className="text-sm font-medium text-purple-700 dark:text-purple-300">Key Insights:</div>
                            <div className="flex flex-wrap gap-1">
                              {card.keywords.slice(0, 4).map((keyword, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs bg-white/80 dark:bg-gray-800/80">
                                  {keyword}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      <Separator className="my-4" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Reading Summary */}
          {readingComplete && (
            <Card className="border-2 border-purple-500/20 shadow-xl bg-card/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-800 dark:text-purple-200">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Reading Complete
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">Your {selectedSpread.name.toLowerCase()} reading is complete</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Take time to reflect on the messages revealed to you. The cards have spoken, offering guidance and insight into your current situation and potential paths forward.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={resetReading} variant="outline" className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      New Reading
                    </Button>
                    <Button variant="outline" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Save Reading
                    </Button>
                    <Button variant="outline" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Share Insights
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
