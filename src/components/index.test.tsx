/**
 * Component Tests - Comprehensive tests for all UI components
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { 
  StarMap, 
  UserProfile, 
  GameificationPanel, 
  AchievementCard, 
  StatsOverview 
} from '@/components';

import type { 
  Star, 
  Constellation, 
  UserProfile as UserProfileType, 
  Achievement, 
  UserStats 
} from '@/types';

// Mock hooks with proper typing
const mockUseStarData = jest.fn();
const mockUseUserProfile = jest.fn();
const mockUseGameification = jest.fn();

jest.mock('@/hooks', () => ({
  useStarData: () => mockUseStarData(),
  useUserProfile: () => mockUseUserProfile(),
  useGameification: () => mockUseGameification()
}));

// Mock utils
jest.mock('@/utils', () => ({
  ColorUtils: {
    magnitudeToSize: (magnitude: number, baseSize: number = 2) => baseSize * Math.pow(2, (-magnitude + 3) / 2)
  }
}));

// Mock data
const mockStar: Star = {
  id: 'star-1',
  name: 'Sirius',
  position: { x: 100, y: 150 },
  magnitude: -1.46,
  constellation: 'Canis Major',
  color: '#ffffff',
  size: 5
};

const mockConstellation: Constellation = {
  id: 'orion',
  name: 'Orion',
  stars: [mockStar],
  connections: [['star1', 'star2']],
  mythology: 'The great hunter',
  visibility: {
    bestViewingMonths: [11, 12, 1, 2],
    hemisphere: 'both'
  }
};

const mockUserProfile: UserProfileType = {
  id: 'user-1',
  name: 'John Doe',
  birthDate: new Date('1990-05-15'),
  birthTime: '14:30',
  birthLocation: {
    latitude: 41.0082,
    longitude: 28.9784,
    city: 'Istanbul',
    country: 'Turkey'
  },
  zodiacSign: 'taurus',
  preferences: {
    theme: 'dark',
    language: 'en',
    notifications: true
  }
};

const mockAchievement: Achievement = {
  id: 'first-star',
  title: 'First Star',
  description: 'View your first star',
  icon: '⭐',
  category: 'exploration',
  rarity: 'common',
  unlockedAt: new Date(),
  progress: { current: 1, total: 1 }
};

const mockUserStats: UserStats = {
  level: 3,
  experience: 150,
  experienceToNext: 200,
  totalStarsViewed: 25,
  totalConstellationsDiscovered: 5,
  dailyStreak: 3,
  longestStreak: 7,
  achievements: [mockAchievement],
  badges: []
};

const mockViewport = {
  center: { x: 0, y: 0 },
  zoom: 1,
  rotation: 0,
  projection: 'stereographic' as const,
  showConstellationLines: true,
  showConstellationNames: true,
  showStarNames: false,
  minMagnitude: 6
};

describe('Components Module', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('StarMap Component', () => {
    beforeEach(() => {
      mockUseStarData.mockReturnValue({
        stars: [mockStar],
        constellations: [mockConstellation],
        viewport: mockViewport,
        loading: false,
        error: null,
        updateViewport: jest.fn(),
        findStarsNear: jest.fn(() => [mockStar]),
        zoomToConstellation: jest.fn()
      });
    });

    test('should render star map with canvas', () => {
      render(<StarMap userProfile={mockUserProfile} />);
      
      expect(screen.getByText('Interactive Star Map')).toBeInTheDocument();
      expect(screen.getByText('1 stars visible')).toBeInTheDocument();
    });

    test('should display loading state', () => {
      mockUseStarData.mockReturnValue({
        stars: [],
        constellations: [],
        viewport: mockViewport,
        loading: true,
        error: null,
        updateViewport: jest.fn(),
        findStarsNear: jest.fn(),
        zoomToConstellation: jest.fn()
      });

      render(<StarMap />);
      expect(screen.getByText('Loading star map...')).toBeInTheDocument();
    });

    test('should display error state', () => {
      mockUseStarData.mockReturnValue({
        stars: [],
        constellations: [],
        viewport: mockViewport,
        loading: false,
        error: 'Failed to load data',
        updateViewport: jest.fn(),
        findStarsNear: jest.fn(),
        zoomToConstellation: jest.fn()
      });

      render(<StarMap />);
      expect(screen.getByText('Error: Failed to load data')).toBeInTheDocument();
    });
  });

  describe('UserProfile Component', () => {
    beforeEach(() => {
      mockUseUserProfile.mockReturnValue({
        userProfile: mockUserProfile,
        userAge: 33,
        loading: false,
        error: null,
        updateUserProfile: jest.fn(),
        updatePreferences: jest.fn(),
        updateNotifications: jest.fn(),
        deleteUserProfile: jest.fn(),
        getZodiacCompatibility: jest.fn(() => 7)
      });
    });

    test('should render user profile information', () => {
      render(<UserProfile userId="user-1" />);
      
      // Use more specific selectors to avoid duplication issues
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('John Doe');
      expect(screen.getByText('Taurus')).toBeInTheDocument();
      // Check for age - expecting multiple instances
      const ageElements = screen.getAllByText(/33.*years old/);
      expect(ageElements.length).toBeGreaterThan(0);
    });

    test('should display loading state', () => {
      mockUseUserProfile.mockReturnValue({
        userProfile: null,
        userAge: null,
        loading: true,
        error: null,
        updateUserProfile: jest.fn(),
        updatePreferences: jest.fn(),
        updateNotifications: jest.fn(),
        deleteUserProfile: jest.fn(),
        getZodiacCompatibility: jest.fn()
      });

      render(<UserProfile userId="user-1" />);
      expect(screen.getByText('Loading profile...')).toBeInTheDocument();
    });

    test('should display error state', () => {
      mockUseUserProfile.mockReturnValue({
        userProfile: null,
        userAge: null,
        loading: false,
        error: 'Failed to load profile',
        updateUserProfile: jest.fn(),
        updatePreferences: jest.fn(),
        updateNotifications: jest.fn(),
        deleteUserProfile: jest.fn(),
        getZodiacCompatibility: jest.fn()
      });

      render(<UserProfile userId="user-1" />);
      expect(screen.getByText('Error: Failed to load profile')).toBeInTheDocument();
    });
  });

  describe('GameificationPanel Component', () => {
    beforeEach(() => {
      mockUseGameification.mockReturnValue({
        userStats: mockUserStats,
        availableAchievements: [mockAchievement],
        loading: false,
        error: null,
        getAchievementProgress: jest.fn(() => mockAchievement)
      });
    });

    test('should render gamification panel with stats', () => {
      render(<GameificationPanel userId="user-1" />);
      
      expect(screen.getByText('Your Progress')).toBeInTheDocument();
      expect(screen.getByText('Level 3')).toBeInTheDocument();
      expect(screen.getByText('150 / 200 XP')).toBeInTheDocument();
      expect(screen.getByText('25')).toBeInTheDocument(); // stars viewed
      expect(screen.getByText('5')).toBeInTheDocument(); // constellations
    });

    test('should display loading state', () => {
      mockUseGameification.mockReturnValue({
        userStats: mockUserStats,
        availableAchievements: [],
        loading: true,
        error: null,
        getAchievementProgress: jest.fn()
      });

      render(<GameificationPanel userId="user-1" />);
      expect(screen.getByText('Loading achievements...')).toBeInTheDocument();
    });

    test('should display error state', () => {
      mockUseGameification.mockReturnValue({
        userStats: mockUserStats,
        availableAchievements: [],
        loading: false,
        error: 'Failed to load achievements',
        getAchievementProgress: jest.fn()
      });

      render(<GameificationPanel userId="user-1" />);
      expect(screen.getByText('Error: Failed to load achievements')).toBeInTheDocument();
    });

    test('should show achievement categories', () => {
      render(<GameificationPanel userId="user-1" />);
      
      expect(screen.getByText('exploration')).toBeInTheDocument();
      expect(screen.getByText('First Star')).toBeInTheDocument();
    });
  });

  describe('AchievementCard Component', () => {
    test('should render unlocked achievement', () => {
      render(<AchievementCard achievement={mockAchievement} />);
      
      expect(screen.getByText('First Star')).toBeInTheDocument();
      expect(screen.getByText('View your first star')).toBeInTheDocument();
      expect(screen.getByText('common')).toBeInTheDocument();
      expect(screen.getByText('1/1')).toBeInTheDocument();
    });

    test('should render locked achievement', () => {
      const lockedAchievement: Achievement = {
        ...mockAchievement,
        unlockedAt: undefined,
        progress: { current: 0, total: 1 }
      };

      render(<AchievementCard achievement={lockedAchievement} />);
      
      expect(screen.getByText('First Star')).toBeInTheDocument();
      expect(screen.getByText('0/1')).toBeInTheDocument();
    });
  });

  describe('StatsOverview Component', () => {
    test('should render user stats correctly', () => {
      render(<StatsOverview userStats={mockUserStats} />);
      
      expect(screen.getByText('Your Progress')).toBeInTheDocument();
      expect(screen.getByText('Level 3')).toBeInTheDocument();
      expect(screen.getByText('150 / 200 XP')).toBeInTheDocument();
      expect(screen.getByText('50 XP to next level')).toBeInTheDocument();
      
      // Check stats grid
      expect(screen.getByText('25')).toBeInTheDocument(); // stars
      expect(screen.getByText('5')).toBeInTheDocument(); // constellations
      expect(screen.getByText('3')).toBeInTheDocument(); // daily streak
      expect(screen.getByText('7')).toBeInTheDocument(); // longest streak
      expect(screen.getByText('1')).toBeInTheDocument(); // achievements count
    });
  });

  describe('Component Integration', () => {
    test('should work together in a complete application flow', () => {
      // Mock all hooks for integration test
      mockUseStarData.mockReturnValue({
        stars: [mockStar],
        constellations: [mockConstellation],
        viewport: mockViewport,
        loading: false,
        error: null,
        updateViewport: jest.fn(),
        findStarsNear: jest.fn(() => [mockStar]),
        zoomToConstellation: jest.fn()
      });

      mockUseUserProfile.mockReturnValue({
        userProfile: mockUserProfile,
        userAge: 33,
        loading: false,
        error: null,
        updateUserProfile: jest.fn(),
        updatePreferences: jest.fn(),
        updateNotifications: jest.fn(),
        deleteUserProfile: jest.fn(),
        getZodiacCompatibility: jest.fn(() => 7)
      });

      mockUseGameification.mockReturnValue({
        userStats: mockUserStats,
        availableAchievements: [mockAchievement],
        loading: false,
        error: null,
        getAchievementProgress: jest.fn(() => mockAchievement)
      });

      render(
        <div>
          <StarMap userProfile={mockUserProfile} />
          <UserProfile userId="user-1" />
          <GameificationPanel userId="user-1" />
        </div>
      );

      // Verify all components render
      expect(screen.getByText('Interactive Star Map')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('John Doe');
      expect(screen.getAllByText('Your Progress')[0]).toBeInTheDocument();
    });
  });
});
