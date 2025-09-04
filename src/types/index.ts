// Core types for the Astrology Star Map Application

/**
 * Coordinate system for star positioning
 */
export interface Coordinates {
  x: number;
  y: number;
  z?: number; // For 3D positioning if needed
}

/**
 * Star data interface
 */
export interface Star {
  id: string;
  name: string;
  position: Coordinates;
  magnitude: number; // Brightness level
  constellation?: string;
  color: string;
  size: number;
  spectralClass?: string; // Star classification (O, B, A, F, G, K, M)
  distance?: number; // Distance in light years
  temperature?: number; // Surface temperature in Kelvin
  mass?: number; // Mass relative to Sun
  radius?: number; // Radius relative to Sun
}

/**
 * Constellation data
 */
export interface Constellation {
  id: string;
  name: string;
  stars: Star[];
  connections: Array<[string, string]>; // Star ID pairs for drawing lines
  mythology?: string;
  visibility: {
    bestViewingMonths: number[];
    hemisphere: 'northern' | 'southern' | 'both';
  };
}

/**
 * Zodiac signs
 */
export type ZodiacSign = 
  | 'aries' 
  | 'taurus' 
  | 'gemini' 
  | 'cancer' 
  | 'leo' 
  | 'virgo'
  | 'libra' 
  | 'scorpio' 
  | 'sagittarius' 
  | 'capricorn' 
  | 'aquarius' 
  | 'pisces';

/**
 * User profile with birth data
 */
export interface UserProfile {
  id: string;
  name: string;
  birthDate: Date;
  birthTime: string; // HH:MM format
  birthLocation: {
    latitude: number;
    longitude: number;
    city: string;
    country: string;
  };
  zodiacSign: ZodiacSign;
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: 'tr' | 'en';
    notifications: boolean;
  };
}

/**
 * Astronomical calculation results
 */
export interface AstronomicalData {
  sunPosition: Coordinates;
  moonPosition: Coordinates;
  moonPhase: number; // 0-1, where 0 is new moon, 0.5 is full moon
  planets: {
    [key in 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune']: Coordinates;
  };
  ascendant: ZodiacSign;
  midheaven: ZodiacSign;
}

/**
 * Gamification system types
 */
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'exploration' | 'knowledge' | 'streak' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
  progress?: {
    current: number;
    total: number;
  };
}

export interface UserStats {
  level: number;
  experience: number;
  experienceToNext: number;
  totalStarsViewed: number;
  totalConstellationsDiscovered: number;
  dailyStreak: number;
  longestStreak: number;
  achievements: Achievement[];
  badges: string[];
}

/**
 * Daily horoscope data
 */
export interface Horoscope {
  date: Date;
  zodiacSign: ZodiacSign;
  general: string;
  love: string;
  career: string;
  health: string;
  lucky: {
    numbers: number[];
    colors: string[];
    stone: string;
  };
  rating: {
    general: number; // 1-5 stars
    love: number;
    career: number;
    health: number;
  };
}

/**
 * Star map viewport configuration
 */
export interface ViewportConfig {
  center: Coordinates;
  zoom: number;
  rotation: number;
  projection: 'stereographic' | 'orthographic' | 'equirectangular';
  showConstellationLines: boolean;
  showConstellationNames: boolean;
  showStarNames: boolean;
  minMagnitude: number; // Filter stars by brightness
}

/**
 * API Response types
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Event system types
 */
export interface StarMapEvent {
  type: 'star-click' | 'constellation-hover' | 'zoom-change' | 'viewport-change';
  target?: Star | Constellation;
  data?: Record<string, unknown>;
  timestamp: Date;
}

/**
 * Settings and preferences
 */
export interface AppSettings {
  starMap: ViewportConfig;
  user: UserProfile;
  gamification: {
    enabled: boolean;
    notifications: boolean;
    publicProfile: boolean;
  };
  performance: {
    maxStars: number;
    animationQuality: 'low' | 'medium' | 'high';
    enableWebGL: boolean;
  };
}

/**
 * Component props types
 */
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface StarMapProps extends BaseComponentProps {
  userProfile: UserProfile;
  viewport: ViewportConfig;
  onStarClick?: (star: Star) => void;
  onConstellationHover?: (constellation: Constellation | null) => void;
  onViewportChange?: (viewport: ViewportConfig) => void;
}

export interface GameificationPanelProps extends BaseComponentProps {
  userStats: UserStats;
  achievements: Achievement[];
  onAchievementClick?: (achievement: Achievement) => void;
}

/**
 * Utility types
 */
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Form types
 */
export interface BirthDataForm {
  date: string;
  time: string;
  location: string;
  latitude: number;
  longitude: number;
}

export interface RegistrationForm {
  name: string;
  email: string;
  password: string;
  birthData: BirthDataForm;
  agreeToTerms: boolean;
}

/**
 * Error types
 */
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: Date;
}

export type ErrorCode = 
  | 'INVALID_BIRTH_DATA'
  | 'LOCATION_NOT_FOUND'
  | 'ASTRONOMICAL_CALCULATION_FAILED'
  | 'USER_NOT_FOUND'
  | 'NETWORK_ERROR'
  | 'PERMISSION_DENIED';
