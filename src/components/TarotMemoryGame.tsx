"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  RotateCcw, 
  Timer, 
  Star,
  Sparkles,
  Zap
} from "lucide-react";

interface GameCard {
  id: string;
  name: string;
  emoji: string;
  matched: boolean;
  flipped: boolean;
}

const tarotSymbols = [
  { name: "The Fool", emoji: "🃏" },
  { name: "The Magician", emoji: "🎩" },
  { name: "High Priestess", emoji: "🔮" },
  { name: "The Empress", emoji: "👸" },
  { name: "The Emperor", emoji: "👑" },
  { name: "The Hierophant", emoji: "⛪" },
  { name: "The Lovers", emoji: "💕" },
  { name: "The Chariot", emoji: "🏰" },
  { name: "Strength", emoji: "💪" },
  { name: "The Hermit", emoji: "🕯️" },
  { name: "Wheel of Fortune", emoji: "🎰" },
  { name: "Justice", emoji: "⚖️" }
];

export const TarotMemoryGame = () => {
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameTime, setGameTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("easy");

  const difficultySettings = {
    easy: { pairs: 6, cols: 4, name: "Kolay (6 çift)" },
    medium: { pairs: 8, cols: 4, name: "Orta (8 çift)" },
    hard: { pairs: 12, cols: 6, name: "Zor (12 çift)" }
  };

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameStarted && !gameCompleted) {
      interval = setInterval(() => {
        setGameTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameCompleted]);

  // Initialize game
  const initializeGame = () => {
    const pairCount = difficultySettings[difficulty].pairs;
    const selectedSymbols = tarotSymbols.slice(0, pairCount);
    
    const gameCards: GameCard[] = [];
    selectedSymbols.forEach((symbol) => {
      // Create two cards for each symbol
      gameCards.push(
        {
          id: `${symbol.name}-1`,
          name: symbol.name,
          emoji: symbol.emoji,
          matched: false,
          flipped: false
        },
        {
          id: `${symbol.name}-2`, 
          name: symbol.name,
          emoji: symbol.emoji,
          matched: false,
          flipped: false
        }
      );
    });

    // Shuffle cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setGameTime(0);
    setGameStarted(true);
    setGameCompleted(false);
  };

  // Handle card flip
  const flipCard = (cardId: string) => {
    if (flippedCards.length >= 2 || flippedCards.includes(cardId)) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Update card state
    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, flipped: true } : card
    ));

    // Check for match when 2 cards are flipped
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = cards.find(c => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.name === secondCard.name) {
        // Match found!
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === firstCardId || card.id === secondCardId 
              ? { ...card, matched: true, flipped: true }
              : card
          ));
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
          
          // Check if game completed
          if (matchedPairs + 1 === difficultySettings[difficulty].pairs) {
            setGameCompleted(true);
            setGameStarted(false);
          }
        }, 600);
      } else {
        // No match, flip back
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            card.id === firstCardId || card.id === secondCardId 
              ? { ...card, flipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameCompleted(false);
    setCards([]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreRating = () => {
    const efficiency = (difficultySettings[difficulty].pairs / moves) * 100;
    if (efficiency >= 90) return { rating: "Mükemmel!", color: "text-green-500", icon: "🏆" };
    if (efficiency >= 70) return { rating: "Harika!", color: "text-blue-500", icon: "⭐" };
    if (efficiency >= 50) return { rating: "İyi!", color: "text-yellow-500", icon: "👍" };
    return { rating: "Pratik Yap!", color: "text-orange-500", icon: "💪" };
  };

  if (!gameStarted && !gameCompleted) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent"
          >
            🎮 Tarot Hafıza Oyunu 🎮
          </motion.h2>
          <p className="text-lg text-muted-foreground">
            Tarot sembollerini eşleştir ve hafızanı test et!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(difficultySettings).map(([key, setting]) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 border-2 hover:shadow-xl border-violet-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-violet-500/10 ${
                  difficulty === key 
                    ? 'border-violet-500 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900 dark:to-purple-900' 
                    : 'hover:border-violet-400'
                }`}
                onClick={() => setDifficulty(key as typeof difficulty)}
              >
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">
                    {key === "easy" ? "🌟" : key === "medium" ? "⚡" : "🔥"}
                  </CardTitle>
                  <CardTitle className="text-lg">{setting.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center text-sm text-muted-foreground">
                    {setting.pairs} çift kart eşleştir
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              onClick={initializeGame}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg"
            >
              <Sparkles className="w-6 h-6 mr-2" />
              Oyunu Başlat
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Game Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-indigo-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-indigo-500/10">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Timer className="w-4 h-4" />
              <span className="text-sm font-medium">Süre</span>
            </div>
            <div className="text-2xl font-bold">{formatTime(gameTime)}</div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-purple-500/10">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Hamle</span>
            </div>
            <div className="text-2xl font-bold">{moves}</div>
          </CardContent>
        </Card>

        <Card className="border-violet-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-violet-500/10">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-4 h-4" />
              <span className="text-sm font-medium">Eşleşen</span>
            </div>
            <div className="text-2xl font-bold">
              {matchedPairs}/{difficultySettings[difficulty].pairs}
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-pink-500/10">
          <CardContent className="p-4 text-center">
            <Progress 
              value={(matchedPairs / difficultySettings[difficulty].pairs) * 100} 
              className="mb-2"
            />
            <div className="text-sm font-medium">
              %{Math.round((matchedPairs / difficultySettings[difficulty].pairs) * 100)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Game Completed Modal */}
      <AnimatePresence>
        {gameCompleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-background p-8 rounded-lg max-w-md w-full mx-4 space-y-6"
            >
              <div className="text-center space-y-4">
                <div className="text-6xl">{getScoreRating().icon}</div>
                <h3 className="text-3xl font-bold">Tebrikler!</h3>
                <p className={`text-xl font-semibold ${getScoreRating().color}`}>
                  {getScoreRating().rating}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Süre:</span>
                  <span className="font-semibold">{formatTime(gameTime)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hamle:</span>
                  <span className="font-semibold">{moves}</span>
                </div>
                <div className="flex justify-between">
                  <span>Verimlilik:</span>
                  <span className="font-semibold">
                    %{Math.round((difficultySettings[difficulty].pairs / moves) * 100)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={resetGame}
                  className="flex-1"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Ana Menü
                </Button>
                <Button
                  onClick={initializeGame}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Tekrar Oyna
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Board */}
      <div 
        className={`grid gap-3 ${
          difficultySettings[difficulty].cols === 4 ? 'grid-cols-4' : 'grid-cols-6'
        }`}
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: card.matched ? 1 : 1.05 }}
            whileTap={{ scale: card.matched ? 1 : 0.95 }}
          >
            <Card 
              className={`aspect-square cursor-pointer transition-all duration-300 border-violet-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-violet-500/10 ${
                card.matched 
                  ? 'bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 border-green-500' 
                  : card.flipped || flippedCards.includes(card.id)
                    ? 'bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900 dark:to-purple-900'
                    : 'bg-gradient-to-br from-gray-100 to-indigo-100 dark:from-gray-800 dark:to-indigo-900 hover:from-violet-50 hover:to-purple-50'
              } ${card.matched ? 'cursor-default' : ''}`}
              onClick={() => !card.matched && flipCard(card.id)}
            >
              <CardContent className="p-0 h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {(card.flipped || flippedCards.includes(card.id) || card.matched) ? (
                    <motion.div
                      key="front"
                      initial={{ rotateY: 180 }}
                      animate={{ rotateY: 0 }}
                      exit={{ rotateY: 180 }}
                      transition={{ duration: 0.3 }}
                      className="text-center"
                    >
                      <div className="text-4xl md:text-5xl mb-1">{card.emoji}</div>
                      <div className="text-xs font-semibold px-1 text-center leading-tight">
                        {card.name}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ rotateY: 0 }}
                      animate={{ rotateY: 0 }}
                      exit={{ rotateY: 180 }}
                      transition={{ duration: 0.3 }}
                      className="text-center"
                    >
                      <div className="text-4xl md:text-5xl">🔮</div>
                      <div className="text-xs font-semibold text-muted-foreground">
                        Tarot
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4">
        <Button
          variant="outline"
          onClick={resetGame}
          className="flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Ana Menü
        </Button>
        
        <Button
          variant="outline"
          onClick={initializeGame}
          className="flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Yeni Oyun
        </Button>
      </div>
    </div>
  );
};
