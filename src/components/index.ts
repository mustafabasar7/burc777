/**
 * Components Index - Export all application components
 */

export { default as StarMap } from './StarMap';
export { default as UserProfile } from './UserProfile';
export { 
  default as GameificationPanel,
  AchievementCard,
  StatsOverview 
} from './GameificationPanel';
export { TarotCard, TAROT_DECK } from './TarotCard';
export { TarotReading } from './TarotReading';

// Modern Card Components
export { 
  CometCard, 
  CometCardHeader, 
  CometCardTitle, 
  CometCardDescription, 
  CometCardContent 
} from './ui/comet-card';

export { 
  CardSpotlight, 
  CardSpotlightHeader, 
  CardSpotlightTitle, 
  CardSpotlightDescription, 
  CardSpotlightContent, 
  CardSpotlightFooter 
} from './ui/card-spotlight';

export { 
  ModernCard, 
  ModernCardHeader, 
  ModernCardTitle, 
  ModernCardDescription, 
  ModernCardContent 
} from './ui/modern-card';

export { 
  AnimatedCard, 
  AnimatedCardHeader, 
  AnimatedCardTitle, 
  AnimatedCardContent 
} from './ui/animated-card';

export { 
  FlipCard, 
  FlipCardContent, 
  FlipCardTitle, 
  FlipCardDescription 
} from './ui/flip-card';

// Re-export component types for convenience
export type { 
  Star, 
  Constellation, 
  UserProfile as UserProfileType,
  Achievement,
  UserStats,
  ZodiacSign
} from '@/types';
