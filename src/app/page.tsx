"use client";

import { useState } from 'react';
import { StarMap, UserProfile, GameificationPanel } from '@/components';
import { InteractiveTarotReading } from '@/components/InteractiveTarotReading';
import { TarotMemoryGame } from '@/components/TarotMemoryGame';
import { ExpandableTarotCard } from '@/components/ExpandableTarotCard';
import { FloatingDock } from '@/components/ui/floating-dock';
import { ModernCard, ModernCardHeader, ModernCardTitle, ModernCardDescription, ModernCardContent } from '@/components/ui/modern-card';
import { AnimatedCard, AnimatedCardHeader, AnimatedCardTitle, AnimatedCardDescription, AnimatedCardContent } from '@/components/ui/animated-card';
import { FlipCard, FlipCardContent, FlipCardTitle, FlipCardDescription } from '@/components/ui/flip-card';
import { CometCard, CometCardHeader, CometCardTitle, CometCardDescription, CometCardContent } from '@/components/ui/comet-card';
import { CardSpotlight, CardSpotlightHeader, CardSpotlightTitle, CardSpotlightDescription, CardSpotlightContent, CardSpotlightFooter } from '@/components/ui/card-spotlight';
import { Badge } from '@/components/ui/badge';
import { FigmaButton } from '@/components/ui/figma-button';
import { Vortex } from '@/components/ui/vortex';
import { Star, User, Trophy, Sparkles, Grid3X3, Gamepad2, CreditCard } from 'lucide-react';
import type { Star as StarType, Achievement } from '@/types';

export default function Home() {
  const [userId] = useState('user-001'); // In real app, would come from auth
  const [selectedView, setSelectedView] = useState<'dashboard' | 'tarot' | 'expandable' | 'game' | 'profile' | 'achievements' | 'cards'>('dashboard');

  const handleStarClick = (star: StarType) => {
    console.log('Star clicked:', star);
  };

  const handleAchievementClick = (achievement: Achievement) => {
    console.log('Achievement clicked:', achievement);
  };

  return (
    <Vortex 
      className="min-h-screen"
      containerClassName="min-h-screen"
      backgroundColor="hsla(220,30%,8%,0.9)"
      particleCount={500}
      baseHue={200}
      baseSpeed={0.2}
      rangeSpeed={2.0}
      baseRadius={1.5}
      rangeRadius={3}
    >
      <div className="min-h-screen bg-gradient-to-br from-slate-50/5 via-blue-50/5 to-indigo-100/5 dark:from-slate-900/10 dark:via-purple-900/10 dark:to-slate-900/10">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0 px-4">
            <div className="flex gap-6 md:gap-10">
              <div className="flex items-center space-x-2">
                <Star className="h-6 w-6 text-yellow-500" />
                <span className="inline-block font-bold text-xl">
                  AstroMap
                </span>
              </div>
            </div>
          
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-1">
              <FigmaButton
                variant={selectedView === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('dashboard')}
              >
                <Star className="h-4 w-4 mr-2" />
                Star Map
              </FigmaButton>
              <FigmaButton
                variant={selectedView === 'tarot' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('tarot')}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Tarot
              </FigmaButton>
              <FigmaButton
                variant={selectedView === 'expandable' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('expandable')}
              >
                <Grid3X3 className="h-4 w-4 mr-2" />
                Tarot Cards
              </FigmaButton>

              <FigmaButton
                variant={selectedView === 'cards' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('cards')}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Modern Cards
              </FigmaButton>

              <FigmaButton
                variant={selectedView === 'game' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('game')}
              >
                <Gamepad2 className="h-4 w-4 mr-2" />
                Oyun
              </FigmaButton>
              <FigmaButton
                variant={selectedView === 'profile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('profile')}
              >
                <User className="h-4 w-4 mr-2" />
                Profile
              </FigmaButton>
              <FigmaButton
                variant={selectedView === 'achievements' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedView('achievements')}
              >
                <Trophy className="h-4 w-4 mr-2" />
                Achievements
              </FigmaButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-4 sm:p-6 space-y-6">
        {/* Welcome Section */}
        <div className="text-center space-y-4 py-12">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Unlock the Mysteries of the Universe
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Journey through celestial realms, decode ancient wisdom, and discover your cosmic destiny with our immersive astrology experience.
          </p>
        </div>

        {/* Content based on selected view */}
        {selectedView === 'dashboard' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Star Map - Takes up most space */}
            <div className="xl:col-span-2">
              <StarMap 
                onStarClick={handleStarClick}
                className="w-full"
              />
            </div>
            
            {/* Quick Stats & Mini Achievement Panel */}
            <div className="space-y-4">
              <CometCard className="shadow-lg h-auto" backgroundImage="https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1200&auto=format&fit=crop">
                <CometCardHeader>
                  <CometCardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-400" />
                    Quick Stats
                  </CometCardTitle>
                  <CometCardDescription>
                    Your astronomical journey so far
                  </CometCardDescription>
                </CometCardHeader>
                <CometCardContent>
                  <GameificationPanel 
                    userId={userId}
                    onAchievementClick={handleAchievementClick}
                    compact={true}
                  />
                </CometCardContent>
              </CometCard>
            </div>
          </div>
        )}

        {selectedView === 'tarot' && (
          <div className="max-w-7xl mx-auto">
            <InteractiveTarotReading />
          </div>
        )}

        {selectedView === 'expandable' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
                Interactive Tarot Cards
              </h2>
              <p className="text-muted-foreground mb-8">
                Click on any card to explore its deeper meaning and symbolism
              </p>
            </div>
            
            <ExpandableTarotCard
              cards={[
                {
                  id: "fool",
                  name: "The Fool",
                  suit: "major",
                  number: 0,
                  image: "fool",
                  keywords: ["New beginnings", "Spontaneity", "Innocence"],
                  meaning: "The Fool represents new beginnings, having faith in the future, being inexperienced, not knowing what to expect, having beginner's luck, improvisation and believing in the universe.",
                  reversedMeaning: "When reversed, The Fool suggests recklessness, carelessness, or poor judgment.",
                  description: "A young person stands at the edge of a cliff, ready to step into the unknown.",
                  fullDescription: "The Fool is the first card of the Major Arcana, representing infinite possibilities and new adventures waiting to unfold."
                },
                {
                  id: "ace-cups",
                  name: "Ace of Cups",
                  suit: "cups",
                  number: 1,
                  image: "cuac",
                  keywords: ["Love", "Intuition", "Spiritual growth"],
                  meaning: "The Ace of Cups represents new relationships, compassion, creativity and going with your heart.",
                  reversedMeaning: "Blocked emotions, lack of love, or creative blocks.",
                  description: "A chalice overflows with divine love and spiritual energy.",
                  fullDescription: "The Ace of Cups signals the beginning of emotional fulfillment and spiritual awakening."
                },
                {
                  id: "ten-swords",
                  name: "Ten of Swords",
                  suit: "swords",
                  number: 10,
                  image: "sw10",
                  keywords: ["Endings", "Betrayal", "Rock bottom"],
                  meaning: "The Ten of Swords represents painful endings, deep wounds, betrayal, loss, and crisis.",
                  reversedMeaning: "Recovery, regeneration, resisting an inevitable end.",
                  description: "A figure lies defeated with ten swords piercing their back.",
                  fullDescription: "Though painful, the Ten of Swords represents the darkest hour before dawn."
                },
                {
                  id: "three-wands",
                  name: "Three of Wands",
                  suit: "wands",
                  number: 3,
                  image: "wa03",
                  keywords: ["Expansion", "Foresight", "Overseas opportunities"],
                  meaning: "The Three of Wands represents expansion, foresight, overseas opportunities and leadership.",
                  reversedMeaning: "Playing small, lack of foresight, unexpected delays.",
                  description: "A figure stands looking out over the sea, planning future endeavors.",
                  fullDescription: "The Three of Wands encourages you to expand your horizons and think bigger."
                },
                {
                  id: "seven-pentacles",
                  name: "Seven of Pentacles",
                  suit: "pentacles",
                  number: 7,
                  image: "pe07",
                  keywords: ["Assessment", "Reward", "Perseverance"],
                  meaning: "The Seven of Pentacles represents assessment of progress, perseverance, and investment for the future.",
                  reversedMeaning: "Lack of reward for efforts, impatience with slow progress.",
                  description: "A gardener pauses to assess the growth of their crops.",
                  fullDescription: "The Seven of Pentacles reminds us that patience and persistence lead to reward."
                },
                {
                  id: "death",
                  name: "Death",
                  suit: "major",
                  number: 13,
                  image: "death",
                  keywords: ["Transformation", "Endings", "Change"],
                  meaning: "Death represents transformation, endings, change, and transition.",
                  reversedMeaning: "Resistance to change, stagnation, or decay.",
                  description: "The figure of Death rides forth, bringing transformation to all.",
                  fullDescription: "Death is not about physical death, but about transformation and new beginnings."
                }
              ]}
            />
          </div>
        )}

        {selectedView === 'cards' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-500 bg-clip-text text-transparent mb-4">
                Modern Card Showcase
              </h2>
              <p className="text-muted-foreground mb-8">
                Explore different modern card designs with interactive effects
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Comet Card Demo */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Comet Card</h3>
                <CometCard 
                  className="h-64"
                  backgroundImage="https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=1200&auto=format&fit=crop"
                >
                  <CometCardHeader>
                    <CometCardTitle>3D Perspective Effect</CometCardTitle>
                  </CometCardHeader>
                  <CometCardContent>
                    <CometCardDescription>
                      Elegant cosmic design with glassmorphism effect and gentle hover glow. Perfect for hero sections and featured content.
                    </CometCardDescription>
                  </CometCardContent>
                </CometCard>
              </div>

              {/* Animated Card Demo */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Animated Card</h3>
                <AnimatedCard className="group h-64">
                  <AnimatedCardHeader>
                    <AnimatedCardTitle>Smooth Animations</AnimatedCardTitle>
                  </AnimatedCardHeader>
                  <AnimatedCardContent>
                    <p className="text-sm leading-relaxed">
                      Smooth shadow and glow effects on hover. Great for interactive dashboards and feature cards.
                    </p>
                  </AnimatedCardContent>
                </AnimatedCard>
              </div>

              {/* Flip Card Demo */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Flip Card</h3>
                <FlipCard 
                  flipOnHover={false}
                  className="h-64"
                  frontContent={
                    <FlipCardContent>
                      <FlipCardTitle>Click to Flip</FlipCardTitle>
                      <FlipCardDescription>
                        This card has two sides. Click to reveal the back side with smooth fade transition.
                      </FlipCardDescription>
                    </FlipCardContent>
                  }
                  backContent={
                    <FlipCardContent>
                      <FlipCardTitle>Back Side</FlipCardTitle>
                      <FlipCardDescription>
                        Perfect for cards that need to show additional information with smooth opacity transitions.
                      </FlipCardDescription>
                    </FlipCardContent>
                  }
                />
              </div>

              {/* Modern Glass Card */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Glass Card</h3>
                <ModernCard variant="glass" className="h-64">
                  <ModernCardHeader>
                    <ModernCardTitle>Glassmorphism Effect</ModernCardTitle>
                  </ModernCardHeader>
                  <ModernCardContent>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Elegant frosted glass effect with backdrop blur. Modern and clean design approach.
                    </p>
                  </ModernCardContent>
                </ModernCard>
              </div>

              {/* Modern Gradient Card */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Gradient Card</h3>
                <ModernCard variant="gradient" className="h-64">
                  <ModernCardHeader>
                    <ModernCardTitle>Dynamic Gradients</ModernCardTitle>
                  </ModernCardHeader>
                  <ModernCardContent>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Beautiful gradient backgrounds with smooth hover transitions and subtle shadow effects.
                    </p>
                  </ModernCardContent>
                </ModernCard>
              </div>

              {/* Modern Neon Card */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Neon Card</h3>
                <ModernCard variant="neon" className="h-64">
                  <ModernCardHeader>
                    <ModernCardTitle>Neon Glow Effect</ModernCardTitle>
                  </ModernCardHeader>
                  <ModernCardContent>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Cyberpunk-inspired design with glowing borders and neon effects.
                    </p>
                  </ModernCardContent>
                </ModernCard>
              </div>

              {/* Card Spotlight Demo */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Spotlight Card</h3>
                <CardSpotlight 
                  className="h-64"
                  radius={250}
                  color="#1a1a1a"
                >
                  <CardSpotlightHeader>
                    <CardSpotlightTitle>Interactive Spotlight</CardSpotlightTitle>
                  </CardSpotlightHeader>
                  <CardSpotlightContent>
                    <CardSpotlightDescription>
                      Move your mouse over this card to reveal a dynamic radial gradient spotlight effect. Perfect for drawing attention to important content.
                    </CardSpotlightDescription>
                  </CardSpotlightContent>
                </CardSpotlight>
              </div>

              {/* Card Spotlight with Cosmic Theme */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Cosmic Spotlight</h3>
                <CardSpotlight 
                  className="h-64"
                  radius={300}
                  color="#4c1d95"
                >
                  <CardSpotlightHeader>
                    <CardSpotlightTitle>✨ Mystical Aura</CardSpotlightTitle>
                  </CardSpotlightHeader>
                  <CardSpotlightContent>
                    <CardSpotlightDescription>
                      A purple cosmic spotlight effect that matches your tarot theme perfectly. Great for mystical content and spiritual features.
                    </CardSpotlightDescription>
                  </CardSpotlightContent>
                </CardSpotlight>
              </div>

              {/* Card Spotlight with Golden Theme */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">Golden Spotlight</h3>
                <CardSpotlight 
                  className="h-64"
                  radius={280}
                  color="#d97706"
                >
                  <CardSpotlightHeader>
                    <CardSpotlightTitle>🌟 Divine Light</CardSpotlightTitle>
                  </CardSpotlightHeader>
                  <CardSpotlightContent>
                    <CardSpotlightDescription>
                      A warm golden spotlight effect reminiscent of celestial bodies. Perfect for highlighting achievements and important milestones.
                    </CardSpotlightDescription>
                  </CardSpotlightContent>
                </CardSpotlight>
              </div>
            </div>
          </div>
        )}



        {selectedView === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <ModernCard variant="gradient" className="shadow-lg">
              <ModernCardHeader>
                <ModernCardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-400" />
                  User Profile
                </ModernCardTitle>
                <ModernCardDescription>
                  Manage your personal information and preferences
                </ModernCardDescription>
              </ModernCardHeader>
              <ModernCardContent>
                <UserProfile userId={userId} />
              </ModernCardContent>
            </ModernCard>
          </div>
        )}

        {selectedView === 'achievements' && (
          <div className="max-w-6xl mx-auto">
            <AnimatedCard className="shadow-lg">
              <AnimatedCardHeader>
                <AnimatedCardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" />
                  Achievements & Progress
                </AnimatedCardTitle>
                <AnimatedCardDescription>
                  Track your astronomical discoveries and milestones
                </AnimatedCardDescription>
              </AnimatedCardHeader>
              <AnimatedCardContent>
                <GameificationPanel 
                  userId={userId}
                  onAchievementClick={handleAchievementClick}
                />
              </AnimatedCardContent>
            </AnimatedCard>
          </div>
        )}

        {selectedView === 'game' && (
          <div className="max-w-7xl mx-auto">
            <TarotMemoryGame />
          </div>
        )}

        {/* Feature Highlights - Modern Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {/* Comet Card with cosmic background */}
          <CometCard 
            className="h-64"
            backgroundImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop"
          >
            <CometCardHeader>
              <CometCardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                Interactive Star Map
              </CometCardTitle>
            </CometCardHeader>
            <CometCardContent>
              <CometCardDescription>
                Navigate through a photorealistic cosmic canvas with intuitive zoom controls and dynamic constellation mapping.
              </CometCardDescription>
            </CometCardContent>
          </CometCard>

          {/* Animated Gradient Card */}
          <AnimatedCard className="group h-64">
            <AnimatedCardHeader>
              <AnimatedCardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                Tarot Reading
              </AnimatedCardTitle>
            </AnimatedCardHeader>
            <AnimatedCardContent>
              <p className="text-sm leading-relaxed">
                Immerse yourself in mystical divination with our AI-enhanced tarot system featuring interactive card spreads and detailed interpretations.
              </p>
            </AnimatedCardContent>
          </AnimatedCard>

          {/* Flip Card */}
          <FlipCard 
            flipOnHover={true}
            className="h-64"
            frontContent={
              <FlipCardContent>
                <FlipCardTitle className="flex items-center gap-2 justify-center">
                  <User className="h-5 w-5 text-blue-400" />
                  Personal Profile
                </FlipCardTitle>
                <FlipCardDescription>
                  Hover to discover more...
                </FlipCardDescription>
              </FlipCardContent>
            }
            backContent={
              <FlipCardContent>
                <FlipCardTitle>Your Cosmic Blueprint</FlipCardTitle>
                <FlipCardDescription>
                  Create detailed birth chart analysis, zodiac compatibility insights, and personalized astrological recommendations.
                </FlipCardDescription>
              </FlipCardContent>
            }
          />

          {/* Neon Card */}
          <ModernCard variant="neon" className="group h-64">
            <ModernCardHeader>
              <ModernCardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-cyan-400" />
                Achievement System
              </ModernCardTitle>
            </ModernCardHeader>
            <ModernCardContent>
              <p className="text-sm text-white/70 leading-relaxed">
                Embark on an epic quest to master astronomical knowledge through gamified challenges and milestone rewards.
              </p>
            </ModernCardContent>
          </ModernCard>
        </div>
      </main>

      {/* Floating Dock Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
        <FloatingDock
          items={[
            {
              title: "Dashboard",
              icon: <Star className="h-4 w-4" />,
              onClick: () => setSelectedView('dashboard'),
            },
            {
              title: "Tarot Reading",
              icon: <Sparkles className="h-4 w-4" />,
              onClick: () => setSelectedView('tarot'),
            },
            {
              title: "Interactive Cards",
              icon: <Grid3X3 className="h-4 w-4" />,
              onClick: () => setSelectedView('expandable'),
            },
            {
              title: "Modern Cards",
              icon: <CreditCard className="h-4 w-4" />,
              onClick: () => setSelectedView('cards'),
            },
            {
              title: "Profile",
              icon: <User className="h-4 w-4" />,
              onClick: () => setSelectedView('profile'),
            },
            {
              title: "Achievements",
              icon: <Trophy className="h-4 w-4" />,
              onClick: () => setSelectedView('achievements'),
            },
            {
              title: "Memory Game",
              icon: <Gamepad2 className="h-4 w-4" />,
              onClick: () => setSelectedView('game'),
            },
          ]}
        />
      </div>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur mt-12">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4 text-yellow-500" />
            <span className="text-sm text-muted-foreground">
              AstroMap - Explore the Night Sky
            </span>
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Built with Next.js 15 & React 19</span>
            <Badge variant="outline">
              v1.0.0
            </Badge>
          </div>
        </div>
      </footer>
      </div>
    </Vortex>
  );
}
