import type {
  Coordinates,
  Star,
  Constellation,
  ZodiacSign,
  UserProfile,
  AstronomicalData,
  Achievement,
  UserStats,
  ViewportConfig,
  ApiResponse,
  PaginatedResponse,
  StarMapEvent,
  BirthDataForm,
  AppError
} from '@/types';

describe('Types Module', () => {
  describe('Coordinates Interface', () => {
    it('should accept valid 2D coordinates', () => {
      const coords: Coordinates = { x: 10, y: 20 };
      expect(coords.x).toBe(10);
      expect(coords.y).toBe(20);
      expect(coords.z).toBeUndefined();
    });

    it('should accept valid 3D coordinates', () => {
      const coords: Coordinates = { x: 10, y: 20, z: 30 };
      expect(coords.x).toBe(10);
      expect(coords.y).toBe(20);
      expect(coords.z).toBe(30);
    });
  });

  describe('Star Interface', () => {
    it('should create a valid star object', () => {
      const star: Star = {
        id: 'star-1',
        name: 'Sirius',
        position: { x: 100, y: 150 },
        magnitude: -1.46,
        constellation: 'Canis Major',
        color: '#F5E6A3',
        size: 5
      };

      expect(star.id).toBe('star-1');
      expect(star.name).toBe('Sirius');
      expect(star.magnitude).toBe(-1.46);
      expect(star.constellation).toBe('Canis Major');
    });

    it('should work without optional constellation field', () => {
      const star: Star = {
        id: 'star-2',
        name: 'Unknown Star',
        position: { x: 50, y: 75 },
        magnitude: 3.2,
        color: '#ffeeaa',
        size: 2
      };

      expect(star.constellation).toBeUndefined();
    });
  });

  describe('Constellation Interface', () => {
    it('should create a valid constellation', () => {
      const constellation: Constellation = {
        id: 'orion',
        name: 'Orion',
        stars: [],
        connections: [['star1', 'star2'], ['star2', 'star3']],
        mythology: 'The great hunter',
        visibility: {
          bestViewingMonths: [11, 12, 1, 2],
          hemisphere: 'both'
        }
      };

      expect(constellation.id).toBe('orion');
      expect(constellation.connections).toHaveLength(2);
      expect(constellation.visibility.hemisphere).toBe('both');
    });
  });

  describe('ZodiacSign Type', () => {
    it('should accept all valid zodiac signs', () => {
      const signs: ZodiacSign[] = [
        'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
        'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
      ];

      expect(signs).toHaveLength(12);
      signs.forEach(sign => {
        expect(typeof sign).toBe('string');
      });
    });
  });

  describe('UserProfile Interface', () => {
    it('should create a valid user profile', () => {
      const profile: UserProfile = {
        id: 'user-123',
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
          language: 'tr',
          notifications: true
        }
      };

      expect(profile.zodiacSign).toBe('taurus');
      expect(profile.birthLocation.city).toBe('Istanbul');
      expect(profile.preferences.language).toBe('tr');
    });
  });

  describe('AstronomicalData Interface', () => {
    it('should contain all required astronomical positions', () => {
      const data: AstronomicalData = {
        sunPosition: { x: 100, y: 200 },
        moonPosition: { x: 150, y: 250 },
        moonPhase: 0.75,
        planets: {
          mercury: { x: 10, y: 20 },
          venus: { x: 30, y: 40 },
          mars: { x: 50, y: 60 },
          jupiter: { x: 70, y: 80 },
          saturn: { x: 90, y: 100 },
          uranus: { x: 110, y: 120 },
          neptune: { x: 130, y: 140 }
        },
        ascendant: 'leo',
        midheaven: 'aries'
      };

      expect(data.moonPhase).toBe(0.75);
      expect(Object.keys(data.planets)).toHaveLength(7);
      expect(data.ascendant).toBe('leo');
    });
  });

  describe('Achievement Interface', () => {
    it('should create a valid achievement', () => {
      const achievement: Achievement = {
        id: 'ach-1',
        title: 'Star Gazer',
        description: 'Viewed 100 stars',
        icon: 'star',
        category: 'exploration',
        rarity: 'common',
        unlockedAt: new Date(),
        progress: {
          current: 100,
          total: 100
        }
      };

      expect(achievement.category).toBe('exploration');
      expect(achievement.rarity).toBe('common');
      expect(achievement.progress?.current).toBe(100);
    });

    it('should work without optional fields', () => {
      const achievement: Achievement = {
        id: 'ach-2',
        title: 'Locked Achievement',
        description: 'This is locked',
        icon: 'lock',
        category: 'special',
        rarity: 'legendary'
      };

      expect(achievement.unlockedAt).toBeUndefined();
      expect(achievement.progress).toBeUndefined();
    });
  });

  describe('UserStats Interface', () => {
    it('should create valid user statistics', () => {
      const stats: UserStats = {
        level: 5,
        experience: 1250,
        experienceToNext: 750,
        totalStarsViewed: 150,
        totalConstellationsDiscovered: 12,
        dailyStreak: 7,
        longestStreak: 21,
        achievements: [],
        badges: ['early-bird', 'night-owl']
      };

      expect(stats.level).toBe(5);
      expect(stats.badges).toContain('early-bird');
    });
  });

  describe('ViewportConfig Interface', () => {
    it('should create a valid viewport configuration', () => {
      const config: ViewportConfig = {
        center: { x: 0, y: 0 },
        zoom: 1.5,
        rotation: 45,
        projection: 'stereographic',
        showConstellationLines: true,
        showConstellationNames: true,
        showStarNames: false,
        minMagnitude: 4.0
      };

      expect(config.projection).toBe('stereographic');
      expect(config.showConstellationLines).toBe(true);
      expect(config.minMagnitude).toBe(4.0);
    });
  });

  describe('ApiResponse Interface', () => {
    it('should create a successful API response', () => {
      const response: ApiResponse<string> = {
        success: true,
        data: 'test data',
        message: 'Success',
        timestamp: new Date()
      };

      expect(response.success).toBe(true);
      expect(response.data).toBe('test data');
      expect(response.error).toBeUndefined();
    });

    it('should create an error API response', () => {
      const response: ApiResponse<null> = {
        success: false,
        data: null,
        error: 'Something went wrong',
        timestamp: new Date()
      };

      expect(response.success).toBe(false);
      expect(response.error).toBe('Something went wrong');
    });
  });

  describe('PaginatedResponse Interface', () => {
    it('should create a valid paginated response', () => {
      const response: PaginatedResponse<Star> = {
        success: true,
        data: [],
        timestamp: new Date(),
        pagination: {
          page: 1,
          limit: 10,
          total: 100,
          totalPages: 10
        }
      };

      expect(response.pagination.totalPages).toBe(10);
      expect(response.pagination.limit).toBe(10);
    });
  });

  describe('StarMapEvent Interface', () => {
    it('should create a valid star map event', () => {
      const event: StarMapEvent = {
        type: 'star-click',
        target: {
          id: 'star-1',
          name: 'Test Star',
          position: { x: 10, y: 20 },
          magnitude: 2.0,
          color: '#F5E6A3',
          size: 3
        },
        data: { clickCount: 1 },
        timestamp: new Date()
      };

      expect(event.type).toBe('star-click');
      expect(event.target).toBeDefined();
      expect(event.data?.clickCount).toBe(1);
    });
  });

  describe('BirthDataForm Interface', () => {
    it('should create valid birth data form', () => {
      const form: BirthDataForm = {
        date: '1990-05-15',
        time: '14:30',
        location: 'Istanbul, Turkey',
        latitude: 41.0082,
        longitude: 28.9784
      };

      expect(form.date).toBe('1990-05-15');
      expect(form.time).toBe('14:30');
      expect(form.latitude).toBe(41.0082);
    });
  });

  describe('AppError Interface', () => {
    it('should create a valid app error', () => {
      const error: AppError = {
        code: 'INVALID_BIRTH_DATA',
        message: 'Birth data is invalid',
        details: { field: 'birthDate', value: 'invalid' },
        timestamp: new Date()
      };

      expect(error.code).toBe('INVALID_BIRTH_DATA');
      expect(error.details?.field).toBe('birthDate');
    });
  });

  describe('Type Guards and Validations', () => {
    it('should validate zodiac sign correctly', () => {
      const validSigns: ZodiacSign[] = ['aries', 'taurus', 'gemini'];
      const isValidSign = (sign: string): sign is ZodiacSign => {
        return ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
                'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']
          .includes(sign as ZodiacSign);
      };

      validSigns.forEach(sign => {
        expect(isValidSign(sign)).toBe(true);
      });
      
      expect(isValidSign('invalid')).toBe(false);
    });

    it('should validate coordinates', () => {
      const isValidCoordinate = (coords: Coordinates): boolean => {
        return typeof coords.x === 'number' && 
               typeof coords.y === 'number' &&
               (coords.z === undefined || typeof coords.z === 'number');
      };

      expect(isValidCoordinate({ x: 10, y: 20 })).toBe(true);
      expect(isValidCoordinate({ x: 10, y: 20, z: 30 })).toBe(true);
    });
  });
});
