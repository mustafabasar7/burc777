/**
 * Custom React hooks for the Astrology Star Map Application
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import type {
  Star,
  Constellation,
  ViewportConfig,
  UserProfile,
  AstronomicalData,
  UserStats,
  Achievement,
  Coordinates
} from '@/types';

import {
  AstroUtils,
  StarUtils,
  StorageUtils,
  PerformanceUtils
} from '@/utils';

/**
 * Hook for managing star map data and astronomical calculations
 */
export const useStarData = (userProfile?: UserProfile) => {
  const [stars, setStars] = useState<Star[]>([]);
  const [constellations, setConstellations] = useState<Constellation[]>([]);
  const [astronomicalData, setAstronomicalData] = useState<AstronomicalData | null>(null);
  const [viewport, setViewport] = useState<ViewportConfig>(() => {
    const saved = StorageUtils.loadViewportConfig();
    return saved || {
      center: { x: 0, y: 0 },
      zoom: 1,
      rotation: 0,
      projection: 'stereographic',
      showConstellationLines: true,
      showConstellationNames: true,
      showStarNames: false,
      minMagnitude: 6
    };
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Debounced viewport save
  const debouncedSaveViewport = useMemo(
    () => PerformanceUtils.debounce((config: ViewportConfig) => {
      StorageUtils.saveViewportConfig(config);
    }, 500),
    []
  );

  // Filter stars based on viewport settings
  const visibleStars = useMemo(() => {
    return StarUtils.filterByMagnitude(stars, viewport.minMagnitude);
  }, [stars, viewport.minMagnitude]);

  // Calculate astronomical data based on user profile
  const calculateAstronomicalData = useCallback(async (profile: UserProfile): Promise<AstronomicalData> => {
    const now = new Date();
    const birthDate = profile.birthDate;
    
    // Mock astronomical calculations (in real app, would use astronomical libraries)
    const julianDay = AstroUtils.getJulianDay(now);
    const moonPhase = AstroUtils.getMoonPhase(now);
    
    // Calculate basic positions (simplified)
    const sunRA = (julianDay % 365.25) / 365.25 * 24; // Sun's right ascension
    const sunDec = 23.5 * Math.sin((julianDay % 365.25) / 365.25 * 2 * Math.PI); // Sun's declination
    
    const moonRA = sunRA + (moonPhase * 24); // Moon roughly follows sun with phase offset
    const moonDec = sunDec * 0.8; // Moon's declination similar to sun but reduced

    return {
      sunPosition: AstroUtils.equatorialToScreen(sunRA, sunDec, viewport),
      moonPosition: AstroUtils.equatorialToScreen(moonRA, moonDec, viewport),
      moonPhase,
      planets: {
        mercury: AstroUtils.equatorialToScreen(sunRA + 1, sunDec * 0.5, viewport),
        venus: AstroUtils.equatorialToScreen(sunRA + 2, sunDec * 0.7, viewport),
        mars: AstroUtils.equatorialToScreen(sunRA + 4, sunDec * 0.9, viewport),
        jupiter: AstroUtils.equatorialToScreen(sunRA + 8, sunDec * 0.3, viewport),
        saturn: AstroUtils.equatorialToScreen(sunRA + 12, sunDec * 0.6, viewport),
        uranus: AstroUtils.equatorialToScreen(sunRA + 16, sunDec * 0.4, viewport),
        neptune: AstroUtils.equatorialToScreen(sunRA + 20, sunDec * 0.2, viewport)
      },
      ascendant: profile.zodiacSign,
      midheaven: AstroUtils.getZodiacSign(new Date(birthDate.getTime() + 6 * 60 * 60 * 1000)) // 6 hours later
    };
  }, [viewport]);

  // Load initial star catalog data
  const loadStarCatalog = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Enhanced star catalog with more realistic data
      const enhancedStars: Star[] = [
        // Brightest stars in the night sky
        {
          id: 'sirius',
          name: 'Sirius',
          position: { x: 100, y: 150 },
          magnitude: -1.46,
          constellation: 'Canis Major',
          color: '#9bb2ff',
          size: 8,
          spectralClass: 'A1V',
          distance: 8.6
        },
        {
          id: 'canopus',
          name: 'Canopus',
          position: { x: 200, y: 350 },
          magnitude: -0.74,
          constellation: 'Carina',
          color: '#fff4e6',
          size: 7,
          spectralClass: 'A9II',
          distance: 310
        },
        {
          id: 'rigel',
          name: 'Rigel',
          position: { x: 150, y: 100 },
          magnitude: 0.13,
          constellation: 'Orion',
          color: '#b6d7ff',
          size: 6,
          spectralClass: 'B8Ia',
          distance: 860
        },
        {
          id: 'procyon',
          name: 'Procyon',
          position: { x: 80, y: 120 },
          magnitude: 0.34,
          constellation: 'Canis Minor',
          color: '#fff4e6',
          size: 5,
          spectralClass: 'F5IV',
          distance: 11.5
        },
        {
          id: 'betelgeuse',
          name: 'Betelgeuse',
          position: { x: 120, y: 80 },
          magnitude: 0.50,
          constellation: 'Orion',
          color: '#ffcc99',
          size: 5,
          spectralClass: 'M1-M2Ia',
          distance: 650
        },
        {
          id: 'achernar',
          name: 'Achernar',
          position: { x: 180, y: 400 },
          magnitude: 0.46,
          constellation: 'Eridanus',
          color: '#b6d7ff',
          size: 5,
          spectralClass: 'B6Vep',
          distance: 139
        },
        {
          id: 'hadar',
          name: 'Hadar',
          position: { x: 220, y: 280 },
          magnitude: 0.61,
          constellation: 'Centaurus',
          color: '#b6d7ff',
          size: 5,
          spectralClass: 'B1III',
          distance: 390
        },
        {
          id: 'altair',
          name: 'Altair',
          position: { x: 300, y: 200 },
          magnitude: 0.77,
          constellation: 'Aquila',
          color: '#F5E6A3',
          size: 4,
          spectralClass: 'A7V',
          distance: 16.7
        },
        {
          id: 'aldebaran',
          name: 'Aldebaran',
          position: { x: 50, y: 90 },
          magnitude: 0.85,
          constellation: 'Taurus',
          color: '#ffb347',
          size: 4,
          spectralClass: 'K5III',
          distance: 65
        },
        {
          id: 'spica',
          name: 'Spica',
          position: { x: 250, y: 180 },
          magnitude: 1.04,
          constellation: 'Virgo',
          color: '#b6d7ff',
          size: 4,
          spectralClass: 'B1III',
          distance: 250
        },
        {
          id: 'antares',
          name: 'Antares',
          position: { x: 280, y: 220 },
          magnitude: 1.09,
          constellation: 'Scorpius',
          color: '#ff6347',
          size: 4,
          spectralClass: 'M1.5Iab',
          distance: 600
        },
        {
          id: 'pollux',
          name: 'Pollux',
          position: { x: 70, y: 110 },
          magnitude: 1.14,
          constellation: 'Gemini',
          color: '#ffb347',
          size: 4,
          spectralClass: 'K0III',
          distance: 34
        },
        {
          id: 'fomalhaut',
          name: 'Fomalhaut',
          position: { x: 320, y: 350 },
          magnitude: 1.16,
          constellation: 'Piscis Austrinus',
          color: '#F5E6A3',
          size: 4,
          spectralClass: 'A3V',
          distance: 25
        },
        {
          id: 'deneb',
          name: 'Deneb',
          position: { x: 350, y: 50 },
          magnitude: 1.25,
          constellation: 'Cygnus',
          color: '#F5E6A3',
          size: 4,
          spectralClass: 'A2Ia',
          distance: 2600
        },
        {
          id: 'mimosa',
          name: 'Mimosa',
          position: { x: 230, y: 300 },
          magnitude: 1.25,
          constellation: 'Crux',
          color: '#b6d7ff',
          size: 4,
          spectralClass: 'B0.5IV',
          distance: 280
        },
        {
          id: 'regulus',
          name: 'Regulus',
          position: { x: 200, y: 140 },
          magnitude: 1.35,
          constellation: 'Leo',
          color: '#b6d7ff',
          size: 3,
          spectralClass: 'B7V',
          distance: 79
        },
        {
          id: 'adhara',
          name: 'Adhara',
          position: { x: 110, y: 170 },
          magnitude: 1.50,
          constellation: 'Canis Major',
          color: '#b6d7ff',
          size: 3,
          spectralClass: 'B2II',
          distance: 430
        },
        {
          id: 'castor',
          name: 'Castor',
          position: { x: 60, y: 100 },
          magnitude: 1.57,
          constellation: 'Gemini',
          color: '#F5E6A3',
          size: 3,
          spectralClass: 'A1V',
          distance: 51
        },
        {
          id: 'shaula',
          name: 'Shaula',
          position: { x: 290, y: 240 },
          magnitude: 1.63,
          constellation: 'Scorpius',
          color: '#b6d7ff',
          size: 3,
          spectralClass: 'B1.5IV',
          distance: 700
        },
        {
          id: 'bellatrix',
          name: 'Bellatrix',
          position: { x: 130, y: 90 },
          magnitude: 1.64,
          constellation: 'Orion',
          color: '#b6d7ff',
          size: 3,
          spectralClass: 'B2III',
          distance: 245
        },
        {
          id: 'elnath',
          name: 'Elnath',
          position: { x: 90, y: 70 },
          magnitude: 1.68,
          constellation: 'Taurus',
          color: '#b6d7ff',
          size: 3,
          spectralClass: 'B7III',
          distance: 131
        }
      ];

      const mockConstellations: Constellation[] = [
        {
          id: 'orion',
          name: 'Orion',
          stars: enhancedStars.filter(s => s.constellation === 'Orion'),
          connections: [['rigel', 'betelgeuse'], ['rigel', 'bellatrix'], ['betelgeuse', 'bellatrix']],
          mythology: 'The great hunter of Greek mythology',
          visibility: {
            bestViewingMonths: [11, 12, 1, 2, 3],
            hemisphere: 'both'
          }
        },
        {
          id: 'canis-major',
          name: 'Canis Major',
          stars: enhancedStars.filter(s => s.constellation === 'Canis Major'),
          connections: [['sirius', 'adhara']],
          mythology: 'The greater dog, companion to Orion',
          visibility: {
            bestViewingMonths: [12, 1, 2, 3],
            hemisphere: 'both'
          }
        },
        {
          id: 'gemini',
          name: 'Gemini',
          stars: enhancedStars.filter(s => s.constellation === 'Gemini'),
          connections: [['castor', 'pollux']],
          mythology: 'The twins Castor and Pollux',
          visibility: {
            bestViewingMonths: [12, 1, 2, 3, 4],
            hemisphere: 'northern'
          }
        },
        {
          id: 'leo',
          name: 'Leo',
          stars: enhancedStars.filter(s => s.constellation === 'Leo'),
          connections: [], // Single star constellation
          mythology: 'The lion, representing the Nemean Lion',
          visibility: {
            bestViewingMonths: [3, 4, 5, 6],
            hemisphere: 'both'
          }
        },
        {
          id: 'scorpius',
          name: 'Scorpius',
          stars: enhancedStars.filter(s => s.constellation === 'Scorpius'),
          connections: [['antares', 'shaula']],
          mythology: 'The scorpion that killed Orion',
          visibility: {
            bestViewingMonths: [6, 7, 8, 9],
            hemisphere: 'southern'
          }
        },
        {
          id: 'taurus',
          name: 'Taurus',
          stars: enhancedStars.filter(s => s.constellation === 'Taurus'),
          connections: [['aldebaran', 'elnath']],
          mythology: 'The bull, Zeus in disguise',
          visibility: {
            bestViewingMonths: [11, 12, 1, 2, 3],
            hemisphere: 'northern'
          }
        },
        {
          id: 'cygnus',
          name: 'Cygnus',
          stars: enhancedStars.filter(s => s.constellation === 'Cygnus'),
          connections: [], // Single star constellation
          mythology: 'The swan, Zeus in another disguise',
          visibility: {
            bestViewingMonths: [7, 8, 9, 10],
            hemisphere: 'northern'
          }
        },
        {
          id: 'centaurus',
          name: 'Centaurus',
          stars: enhancedStars.filter(s => s.constellation === 'Centaurus'),
          connections: [], // Single star constellation
          mythology: 'The centaur, often associated with Chiron',
          visibility: {
            bestViewingMonths: [4, 5, 6, 7],
            hemisphere: 'southern'
          }
        }
      ];

      setStars(enhancedStars);
      setConstellations(mockConstellations);

      // Calculate astronomical data if user profile is available
      if (userProfile) {
        const astroData = await calculateAstronomicalData(userProfile);
        setAstronomicalData(astroData);
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load star catalog');
    } finally {
      setLoading(false);
    }
  }, [userProfile, calculateAstronomicalData]);

  // Update viewport configuration
  const updateViewport = useCallback((updates: Partial<ViewportConfig>) => {
    setViewport(prev => {
      const newConfig = { ...prev, ...updates };
      debouncedSaveViewport(newConfig);
      return newConfig;
    });
  }, [debouncedSaveViewport]);

  // Find stars near a given coordinate
  const findStarsNear = useCallback((center: Coordinates, radius: number) => {
    return StarUtils.findStarsNear(visibleStars, center, radius);
  }, [visibleStars]);

  // Get constellation by star ID
  const getConstellationByStar = useCallback((starId: string) => {
    return constellations.find(constellation => 
      constellation.stars.some(star => star.id === starId)
    );
  }, [constellations]);

  // Zoom to fit constellation
  const zoomToConstellation = useCallback((constellationId: string) => {
    const constellation = constellations.find(c => c.id === constellationId);
    if (!constellation || constellation.stars.length === 0) return;

    const bounds = StarUtils.getConstellationBounds(constellation);
    const centerX = (bounds.min.x + bounds.max.x) / 2;
    const centerY = (bounds.min.y + bounds.max.y) / 2;
    const width = bounds.max.x - bounds.min.x;
    const height = bounds.max.y - bounds.min.y;
    const maxDimension = Math.max(width, height);
    const newZoom = Math.min(2, Math.max(0.5, 500 / maxDimension));

    updateViewport({
      center: { x: centerX, y: centerY },
      zoom: newZoom
    });
  }, [constellations, updateViewport]);

  // Load data on mount
  useEffect(() => {
    loadStarCatalog();
  }, [loadStarCatalog]);

  // Recalculate astronomical data when user profile or viewport changes
  useEffect(() => {
    if (userProfile && !loading) {
      calculateAstronomicalData(userProfile)
        .then(setAstronomicalData)
        .catch(err => console.error('Failed to calculate astronomical data:', err));
    }
  }, [userProfile, viewport, loading, calculateAstronomicalData]);

  return {
    // Data
    stars: visibleStars,
    allStars: stars,
    constellations,
    astronomicalData,
    viewport,
    
    // State
    loading,
    error,
    
    // Actions
    updateViewport,
    findStarsNear,
    getConstellationByStar,
    zoomToConstellation,
    reload: loadStarCatalog
  };
};

/**
 * Hook for managing user gamification data
 */
export const useGameification = (userId?: string) => {
  const [userStats, setUserStats] = useState<UserStats>({
    level: 1,
    experience: 0,
    experienceToNext: 100,
    totalStarsViewed: 0,
    totalConstellationsDiscovered: 0,
    dailyStreak: 0,
    longestStreak: 0,
    achievements: [],
    badges: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock achievements database - moved to useMemo to avoid dependency issues
  const availableAchievements: Achievement[] = useMemo(() => [
    {
      id: 'first-star',
      title: 'First Light',
      description: 'View your first star',
      icon: '⭐',
      category: 'exploration',
      rarity: 'common',
      progress: { current: 0, total: 1 }
    },
    {
      id: 'star-gazer',
      title: 'Star Gazer',
      description: 'View 50 different stars',
      icon: '🔭',
      category: 'exploration',
      rarity: 'rare',
      progress: { current: 0, total: 50 }
    },
    {
      id: 'constellation-hunter',
      title: 'Constellation Hunter',
      description: 'Discover 12 constellations',
      icon: '🌟',
      category: 'exploration',
      rarity: 'epic',
      progress: { current: 0, total: 12 }
    },
    {
      id: 'night-owl',
      title: 'Night Owl',
      description: 'Use the app for 7 consecutive days',
      icon: '🦉',
      category: 'streak',
      rarity: 'legendary',
      progress: { current: 0, total: 7 }
    }
  ], []);

  // Load user stats
  const loadUserStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // In real app, would load from API
      const savedStats = localStorage.getItem(`userStats_${userId}`);
      if (savedStats) {
        const parsed = JSON.parse(savedStats);
        // Convert date strings back to Date objects for achievements
        parsed.achievements = parsed.achievements.map((ach: Achievement) => ({
          ...ach,
          unlockedAt: ach.unlockedAt ? new Date(ach.unlockedAt) : undefined
        }));
        setUserStats(parsed);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user stats');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Save user stats
  const saveUserStats = useCallback((stats: UserStats) => {
    try {
      localStorage.setItem(`userStats_${userId}`, JSON.stringify(stats));
    } catch (err) {
      console.error('Failed to save user stats:', err);
    }
  }, [userId]);

  // Add experience points
  const addExperience = useCallback((points: number) => {
    setUserStats(prev => {
      const newStats = { ...prev };
      newStats.experience += points;

      // Level up check
      while (newStats.experience >= newStats.experienceToNext) {
        newStats.experience -= newStats.experienceToNext;
        newStats.level += 1;
        newStats.experienceToNext = Math.floor(newStats.experienceToNext * 1.5);
      }

      saveUserStats(newStats);
      return newStats;
    });
  }, [saveUserStats]);

  // Record star view
  const viewStar = useCallback(() => {
    setUserStats(prev => {
      const newStats = { ...prev };
      newStats.totalStarsViewed += 1;
      
      // Check for first star achievement
      if (newStats.totalStarsViewed === 1) {
        const achievement = availableAchievements.find(a => a.id === 'first-star');
        if (achievement && !newStats.achievements.find(a => a.id === 'first-star')) {
          newStats.achievements.push({
            ...achievement,
            unlockedAt: new Date(),
            progress: { current: 1, total: 1 }
          });
          addExperience(10); // Bonus XP for achievement
        }
      }

      // Check for star gazer achievement
      if (newStats.totalStarsViewed >= 50) {
        const achievement = availableAchievements.find(a => a.id === 'star-gazer');
        if (achievement && !newStats.achievements.find(a => a.id === 'star-gazer')) {
          newStats.achievements.push({
            ...achievement,
            unlockedAt: new Date(),
            progress: { current: 50, total: 50 }
          });
          addExperience(50);
        }
      }

      addExperience(1); // 1 XP per star view
      saveUserStats(newStats);
      return newStats;
    });
  }, [addExperience, saveUserStats, availableAchievements]);

  // Record constellation discovery
  const discoverConstellation = useCallback(() => {
    setUserStats(prev => {
      const newStats = { ...prev };
      newStats.totalConstellationsDiscovered += 1;

      // Check for constellation hunter achievement
      if (newStats.totalConstellationsDiscovered >= 12) {
        const achievement = availableAchievements.find(a => a.id === 'constellation-hunter');
        if (achievement && !newStats.achievements.find(a => a.id === 'constellation-hunter')) {
          newStats.achievements.push({
            ...achievement,
            unlockedAt: new Date(),
            progress: { current: 12, total: 12 }
          });
          addExperience(100);
        }
      }

      addExperience(5); // 5 XP per constellation discovery
      saveUserStats(newStats);
      return newStats;
    });
  }, [addExperience, saveUserStats, availableAchievements]);

  // Update daily streak
  const updateDailyStreak = useCallback(() => {
    const today = new Date().toDateString();
    const lastVisit = localStorage.getItem(`lastVisit_${userId}`);
    
    setUserStats(prev => {
      const newStats = { ...prev };
      
      if (lastVisit) {
        const lastVisitDate = new Date(lastVisit);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastVisitDate.toDateString() === yesterday.toDateString()) {
          // Consecutive day
          newStats.dailyStreak += 1;
          newStats.longestStreak = Math.max(newStats.longestStreak, newStats.dailyStreak);
        } else if (lastVisitDate.toDateString() !== today) {
          // Streak broken
          newStats.dailyStreak = 1;
        }
      } else {
        // First visit
        newStats.dailyStreak = 1;
      }

      // Check for night owl achievement
      if (newStats.dailyStreak >= 7) {
        const achievement = availableAchievements.find(a => a.id === 'night-owl');
        if (achievement && !newStats.achievements.find(a => a.id === 'night-owl')) {
          newStats.achievements.push({
            ...achievement,
            unlockedAt: new Date(),
            progress: { current: 7, total: 7 }
          });
          addExperience(200);
        }
      }

      localStorage.setItem(`lastVisit_${userId}`, today);
      saveUserStats(newStats);
      return newStats;
    });
  }, [userId, addExperience, saveUserStats, availableAchievements]);

  // Get achievement progress
  const getAchievementProgress = useCallback((achievementId: string) => {
    const userAchievement = userStats.achievements.find(a => a.id === achievementId);
    if (userAchievement) return userAchievement;

    const baseAchievement = availableAchievements.find(a => a.id === achievementId);
    if (!baseAchievement) return null;

    // Calculate current progress based on user stats
    switch (achievementId) {
      case 'first-star':
        return {
          ...baseAchievement,
          progress: {
            current: Math.min(userStats.totalStarsViewed, 1),
            total: 1
          }
        };
      case 'star-gazer':
        return {
          ...baseAchievement,
          progress: {
            current: Math.min(userStats.totalStarsViewed, 50),
            total: 50
          }
        };
      case 'constellation-hunter':
        return {
          ...baseAchievement,
          progress: {
            current: Math.min(userStats.totalConstellationsDiscovered, 12),
            total: 12
          }
        };
      case 'night-owl':
        return {
          ...baseAchievement,
          progress: {
            current: Math.min(userStats.dailyStreak, 7),
            total: 7
          }
        };
      default:
        return baseAchievement;
    }
  }, [userStats, availableAchievements]);

  // Load data on mount and update streak
  useEffect(() => {
    if (userId) {
      loadUserStats();
      updateDailyStreak();
    }
  }, [userId, loadUserStats, updateDailyStreak]);

  return {
    // Data
    userStats,
    availableAchievements,
    
    // State
    loading,
    error,
    
    // Actions
    addExperience,
    viewStar,
    discoverConstellation,
    updateDailyStreak,
    getAchievementProgress,
    reload: loadUserStats
  };
};

/**
 * Hook for managing user profile data
 */
export const useUserProfile = (userId?: string) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Save user profile
  const saveUserProfile = useCallback(async (profile: UserProfile) => {
    try {
      localStorage.setItem(`userProfile_${profile.id}`, JSON.stringify(profile));
      setUserProfile(profile);
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to save user profile');
    }
  }, []);

  // Load user profile
  const loadUserProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (!userId) {
        setUserProfile(null);
        return;
      }

      // In real app, would load from API
      const savedProfile = localStorage.getItem(`userProfile_${userId}`);
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        // Convert date strings back to Date objects
        parsed.birthDate = new Date(parsed.birthDate);
        setUserProfile(parsed);
      } else {
        // Create default profile for new users
        const defaultProfile: UserProfile = {
          id: userId,
          name: 'Star Gazer',
          birthDate: new Date(),
          birthTime: '12:00',
          birthLocation: {
            latitude: 40.7128,
            longitude: -74.0060,
            city: 'New York',
            country: 'USA'
          },
          zodiacSign: AstroUtils.getZodiacSign(new Date()),
          preferences: {
            theme: 'dark',
            language: 'en',
            notifications: true
          }
        };
        setUserProfile(defaultProfile);
        await saveUserProfile(defaultProfile);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user profile');
    } finally {
      setLoading(false);
    }
  }, [userId, saveUserProfile]);

  // Update user profile
  const updateUserProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!userProfile) {
      throw new Error('No user profile to update');
    }

    const updatedProfile = { ...userProfile, ...updates };
    
    // Recalculate zodiac sign if birth date changed
    if (updates.birthDate) {
      updatedProfile.zodiacSign = AstroUtils.getZodiacSign(updates.birthDate);
    }

    await saveUserProfile(updatedProfile);
  }, [userProfile, saveUserProfile]);

  // Update user preferences
  const updatePreferences = useCallback(async (preferences: Partial<UserProfile['preferences']>) => {
    if (!userProfile) {
      throw new Error('No user profile to update');
    }

    const updatedProfile = {
      ...userProfile,
      preferences: { ...userProfile.preferences, ...preferences }
    };

    await saveUserProfile(updatedProfile);
  }, [userProfile, saveUserProfile]);

  // Update notification settings
  const updateNotifications = useCallback(async (notifications: boolean) => {
    if (!userProfile) {
      throw new Error('No user profile to update');
    }

    const updatedProfile = {
      ...userProfile,
      preferences: {
        ...userProfile.preferences,
        notifications
      }
    };

    await saveUserProfile(updatedProfile);
  }, [userProfile, saveUserProfile]);

  // Delete user profile
  const deleteUserProfile = useCallback(async () => {
    if (!userProfile) {
      throw new Error('No user profile to delete');
    }

    try {
      localStorage.removeItem(`userProfile_${userProfile.id}`);
      setUserProfile(null);
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete user profile');
    }
  }, [userProfile]);

  // Calculate user's current age
  const getUserAge = useCallback(() => {
    if (!userProfile) return null;
    
    const today = new Date();
    const birthDate = userProfile.birthDate;
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }, [userProfile]);

  // Get zodiac compatibility with another sign
  const getZodiacCompatibility = useCallback((otherSign: string) => {
    if (!userProfile) return null;
    
    // Simple compatibility matrix (simplified version)
    const compatibility: Record<string, Record<string, number>> = {
      'aries': { 'leo': 9, 'sagittarius': 9, 'gemini': 7, 'aquarius': 7 },
      'taurus': { 'virgo': 9, 'capricorn': 9, 'cancer': 7, 'pisces': 7 },
      'gemini': { 'libra': 9, 'aquarius': 9, 'aries': 7, 'leo': 7 },
      'cancer': { 'scorpio': 9, 'pisces': 9, 'taurus': 7, 'virgo': 7 },
      'leo': { 'aries': 9, 'sagittarius': 9, 'gemini': 7, 'libra': 7 },
      'virgo': { 'taurus': 9, 'capricorn': 9, 'cancer': 7, 'scorpio': 7 },
      'libra': { 'gemini': 9, 'aquarius': 9, 'leo': 7, 'sagittarius': 7 },
      'scorpio': { 'cancer': 9, 'pisces': 9, 'virgo': 7, 'capricorn': 7 },
      'sagittarius': { 'aries': 9, 'leo': 9, 'libra': 7, 'aquarius': 7 },
      'capricorn': { 'taurus': 9, 'virgo': 9, 'scorpio': 7, 'pisces': 7 },
      'aquarius': { 'gemini': 9, 'libra': 9, 'aries': 7, 'sagittarius': 7 },
      'pisces': { 'cancer': 9, 'scorpio': 9, 'taurus': 7, 'capricorn': 7 }
    };
    
    const userSign = userProfile.zodiacSign.toLowerCase();
    const targetSign = otherSign.toLowerCase();
    
    return compatibility[userSign]?.[targetSign] || 5; // Default compatibility of 5/10
  }, [userProfile]);

  // Load profile on mount
  useEffect(() => {
    loadUserProfile();
  }, [loadUserProfile]);

  return {
    // Data
    userProfile,
    userAge: getUserAge(),
    
    // State
    loading,
    error,
    
    // Actions
    updateUserProfile,
    updatePreferences,
    updateNotifications,
    deleteUserProfile,
    getZodiacCompatibility,
    reload: loadUserProfile
  };
};
