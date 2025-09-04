"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FigmaButton } from "@/components/ui/figma-button";
import { FocusCards } from "@/components/ui/focus-cards";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  RotateCcw, 
  Heart, 
  Star, 
  Moon, 
  Sun,
  Shuffle,
  Eye,
  Zap
} from "lucide-react";

interface TarotCard {
  id: string;
  name: string;
  image: string;
  keywords: string[];
  meaning: string;
  reversedMeaning: string;
  element: string;
  energy: "positive" | "neutral" | "negative";
  category: "love" | "career" | "spiritual" | "general";
}

const tarotDeck: TarotCard[] = [
  {
    id: "fool",
    name: "The Fool",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg",
    keywords: ["New beginnings", "Innocence", "Spontaneity", "Free spirit"],
    meaning: "Yeni başlangıçlar, masumiyet, kendiliğindenlik. Bilinmeze doğru cesur bir adım atmaya hazır olun. Hayat size sonsuz olasılıklar sunuyor.",
    reversedMeaning: "Pervasızlık, düşüncesizlik, kötü kararlar. Aceleci davranmaktan kaçının.",
    element: "Air",
    energy: "positive",
    category: "general"
  },
  {
    id: "magician",
    name: "The Magician", 
    image: "https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg",
    keywords: ["Manifestation", "Power", "Skill", "Concentration"],
    meaning: "Manifestasyon gücü, beceri, konsantrasyon. İhtiyacınız olan tüm araçlara sahipsiniz. Hedeflerinizi gerçekleştirme zamanı geldi.",
    reversedMeaning: "Manipülasyon, güç kaybı, beceri eksikliği. Kendinizi kandırıyor olabilirsiniz.",
    element: "Mercury",
    energy: "positive", 
    category: "career"
  },
  {
    id: "high-priestess",
    name: "The High Priestess",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/88/RWS_Tarot_02_High_Priestess.jpg",
    keywords: ["Intuition", "Mystery", "Subconscious", "Wisdom"],
    meaning: "Sezgi, gizem, bilinçaltı bilgelik. İç sesinizi dinleyin. Cevaplar içinizde saklı.",
    reversedMeaning: "Sezgilerini görmezden gelme, gizli bilgi kaybı, bağlantısızlık.",
    element: "Moon",
    energy: "neutral",
    category: "spiritual"
  },
  {
    id: "empress",
    name: "The Empress",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/RWS_Tarot_03_Empress.jpg",
    keywords: ["Fertility", "Femininity", "Beauty", "Nature"],
    meaning: "Bereket, kadınsılık, güzellik, doğa. Yaratıcı enerjiniz doruğunda. Aşk ve bolluk size akıyor.",
    reversedMeaning: "Yaratıcı blok, annelik sorunları, aşırı bağımlılık.",
    element: "Venus",
    energy: "positive",
    category: "love"
  },
  {
    id: "emperor",
    name: "The Emperor",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/RWS_Tarot_04_Emperor.jpg",
    keywords: ["Authority", "Structure", "Control", "Father figure"],
    meaning: "Otorite, yapı, kontrol, liderlik. Kaderinizin kontrolünü elinize alın. Disiplin ve kararlılık başarı getirecek.",
    reversedMeaning: "Tiranlık, kontrol kaybı, kaba güç, otorite problemleri.",
    element: "Aries",
    energy: "positive",
    category: "career"
  },
  {
    id: "lovers",
    name: "The Lovers",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/RWS_Tarot_06_Lovers.jpg",
    keywords: ["Love", "Union", "Relationships", "Choices"],
    meaning: "Aşk, birlik, ilişkiler, seçimler. Kalp ile akıl arasında uyum. Önemli bir karar verme zamanı.",
    reversedMeaning: "İlişki problemleri, yanlış seçimler, uyumsuzluk, güvensizlik.",
    element: "Gemini",
    energy: "positive",
    category: "love"
  },
  {
    id: "chariot",
    name: "The Chariot",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9b/RWS_Tarot_07_Chariot.jpg",
    keywords: ["Victory", "Determination", "Control", "Success"],
    meaning: "Zafer, kararlılık, kontrol, başarı. Odaklanmış çaba ile zafere ulaşacaksınız. İrade gücünüz güçlü.",
    reversedMeaning: "Kontrol kaybı, yönelim eksikliği, agresyon, başarısızlık.",
    element: "Cancer",
    energy: "positive",
    category: "general"
  },
  {
    id: "strength",
    name: "Strength",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/RWS_Tarot_08_Strength.jpg",
    keywords: ["Inner strength", "Courage", "Patience", "Compassion"],
    meaning: "İç güç, cesaret, sabır, merhamet. Nazik güç her şeyi yener. Kalbinizin gücüne güvenin.",
    reversedMeaning: "Güçsüzlük, korku, sabırsızlık, kaba güç.",
    element: "Leo",
    energy: "positive",
    category: "spiritual"
  },
  {
    id: "hermit",
    name: "The Hermit",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/RWS_Tarot_09_Hermit.jpg",
    keywords: ["Soul searching", "Seeking truth", "Inner guidance", "Solitude"],
    meaning: "Ruh arayışı, gerçek arama, iç rehberlik, yalnızlık. İçsel bilgelik arayışına çıkın. Cevaplar sessizlikte bulunur.",
    reversedMeaning: "İzolasyon, yalnızlık, rehberlik reddi, kaybolmuşluk.",
    element: "Virgo",
    energy: "neutral",
    category: "spiritual"
  }
];

const readingTypes = [
  {
    id: "single",
    name: "Tek Kart Okuma",
    description: "Günlük rehberlik için tek kart",
    cardCount: 1,
    icon: <Star className="w-5 h-5" />
  },
  {
    id: "three-card", 
    name: "Üç Kart Spread",
    description: "Geçmiş, Şimdi, Gelecek",
    cardCount: 3,
    icon: <Moon className="w-5 h-5" />
  },
  {
    id: "love",
    name: "Aşk Okuma",
    description: "İlişki durumunuz için özel okuma",
    cardCount: 2,
    icon: <Heart className="w-5 h-5" />
  },
  {
    id: "career",
    name: "Kariyer Okuma",
    description: "Profesyonel yaşamınız için rehberlik",
    cardCount: 2,
    icon: <Sun className="w-5 h-5" />
  }
];

export const InteractiveTarotReading = () => {
  const [selectedReading, setSelectedReading] = useState<typeof readingTypes[0] | null>(null);
  const [drawnCards, setDrawnCards] = useState<TarotCard[]>([]);
  const [selectedCards, setSelectedCards] = useState<TarotCard[]>([]); // New state for Focus Cards selection
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  const resetReading = () => {
    setSelectedReading(null);
    setDrawnCards([]);
    setSelectedCards([]);
    setRevealedCards([]);
    setReadingProgress(0);
    setShowMeaning(false);
  };

  const getCardPositionName = (index: number, readingType: string) => {
    switch (readingType) {
      case "three-card":
        return ["Geçmiş", "Şimdi", "Gelecek"][index];
      case "love":
        return ["Siz", "Partner/Durum"][index];
      case "career":
        return ["Mevcut Durum", "Eylem Planı"][index];
      default:
        return "Rehberlik";
    }
  };

  const getEnergyColor = (energy: string) => {
    switch (energy) {
      case "positive": return "text-green-500";
      case "negative": return "text-red-500";
      default: return "text-blue-500";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "love": return <Heart className="w-4 h-4" />;
      case "career": return <Sun className="w-4 h-4" />;
      case "spiritual": return <Moon className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent"
        >
          Mistik Tarot Okuma
        </motion.h1>
        <p className="text-lg text-muted-foreground">
          Kartlar size rehberlik etsin, geleceğinizi keşfedin
        </p>
      </div>

      {!selectedReading ? (
        /* Reading Type Selection */
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {readingTypes.map((type, index) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card 
                className="cursor-pointer h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-500/60 border-purple-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-purple-500/10"
                onClick={() => setSelectedReading(type)}
              >
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-amber-100">
                      {type.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{type.name}</CardTitle>
                  <CardDescription className="text-sm">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="w-full justify-center">
                    {type.cardCount} Kart
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        /* Reading Interface */
        <div className="space-y-8">
          {/* Reading Header */}
          <div className="text-center space-y-4">
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl font-bold"
            >
              {selectedReading.name}
            </motion.h2>
            <p className="text-muted-foreground">{selectedReading.description}</p>
            
            {readingProgress > 0 && (
              <div className="max-w-md mx-auto space-y-2">
                <Progress value={readingProgress} className="w-full" />
                <p className="text-sm text-muted-foreground">
                  Kartlar açılıyor... {Math.round(readingProgress)}%
                </p>
              </div>
            )}
          </div>

          {/* Card Selection with FocusCards */}
          {drawnCards.length === 0 && selectedReading && selectedCards.length < selectedReading.cardCount && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-amber-100">
                  Kartlarınızı Seçin
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {selectedReading.cardCount} kart seçmek için kartlara tıklayın
                </p>
              </div>
              
              <FocusCards 
                cards={tarotDeck.slice(0, 22).map(card => ({
                  title: card.name,
                  src: card.image
                }))}
                showCardBacks={true}
                onCardClick={(index) => {
                  if (selectedCards.length < selectedReading.cardCount && typeof index === 'number') {
                    const newSelectedCards = [...selectedCards, tarotDeck[index]];
                    setSelectedCards(newSelectedCards);
                    
                    if (newSelectedCards.length === selectedReading.cardCount) {
                      setDrawnCards(newSelectedCards);
                      setTimeout(() => {
                        setRevealedCards(Array.from({ length: selectedReading.cardCount }, (_, i) => i));
                      }, 500);
                    }
                  }
                }}
              />
              
              {selectedCards.length > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {selectedCards.length}/{selectedReading.cardCount} kart seçildi
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center mt-2">
                    {selectedCards.map((card, index) => (
                      <Badge key={index} variant="default" className="text-xs">
                        {card.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Drawn Cards */}
          {drawnCards.length > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className={`grid gap-8 ${
                drawnCards.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 
                drawnCards.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                'grid-cols-1 md:grid-cols-3'
              }`}>
                {drawnCards.map((card, index) => (
                  <motion.div
                    key={`${card.id}-${index}`}
                    initial={{ rotateY: 180, scale: 0.8 }}
                    animate={{ 
                      rotateY: revealedCards.includes(index) ? 0 : 180,
                      scale: revealedCards.includes(index) ? 1 : 0.8
                    }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Card className="h-full overflow-hidden border-2 hover:border-indigo-500/60 transition-all duration-300 border-indigo-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-indigo-500/10">
                      <CardHeader className="text-center space-y-4">
                        <Badge variant="outline" className="w-fit mx-auto">
                          {getCardPositionName(index, selectedReading.id)}
                        </Badge>
                        <CardTitle className="text-xl">{card.name}</CardTitle>
                        <div className="flex justify-center items-center gap-2">
                          {getCategoryIcon(card.category)}
                          <span className={`text-sm font-semibold ${getEnergyColor(card.energy)}`}>
                            {card.element}
                          </span>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div className="aspect-[2/3] relative overflow-hidden rounded-lg">
                          <motion.img
                            src={card.image}
                            alt={card.name}
                            className="w-full h-full object-contain bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex flex-wrap gap-1">
                            {card.keywords.map((keyword, idx) => (
                              <Badge 
                                key={idx} 
                                variant="secondary" 
                                className="text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100"
                              >
                                {keyword}
                              </Badge>
                            ))}
                          </div>
                          
                          <AnimatePresence>
                            {showMeaning && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-3"
                              >
                                <div className="p-4 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-lg">
                                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    Anlam
                                  </h4>
                                  <p className="text-sm leading-relaxed">{card.meaning}</p>
                                </div>
                                
                                <div className="p-4 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-lg">
                                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                                    <Zap className="w-4 h-4" />
                                    Ters Anlam
                                  </h4>
                                  <p className="text-sm leading-relaxed">{card.reversedMeaning}</p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              {revealedCards.length === drawnCards.length && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <FigmaButton
                    variant="ghost"
                    onClick={() => setShowMeaning(!showMeaning)}
                    className="flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    {showMeaning ? "Hide Mystical Meanings" : "Reveal Hidden Truths"}
                  </FigmaButton>
                  
                  <FigmaButton
                    variant="ghost"
                    onClick={() => {
                      // Reset to allow new card selection
                      setSelectedCards([]);
                      setDrawnCards([]);
                      setRevealedCards([]);
                      setShowMeaning(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    <Shuffle className="w-4 h-4" />
                    Shuffle Destiny
                  </FigmaButton>
                  
                  <FigmaButton
                    variant="ghost"
                    onClick={resetReading}
                    className="flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    New Cosmic Journey
                  </FigmaButton>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
