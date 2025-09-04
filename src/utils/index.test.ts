import {
  MathUtils,
  AstroUtils,
  CoordinateUtils,
  StarUtils,
  DateUtils,
  ValidationUtils,
  ColorUtils,
  StorageUtils,
  PerformanceUtils
} from '@/utils';

import type { Star, Constellation, ViewportConfig, UserProfile, BirthDataForm } from '@/types';

// Mock localStorage for testing
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('Utils Module', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('MathUtils', () => {
    describe('degToRad', () => {
      it('should convert degrees to radians correctly', () => {
        expect(MathUtils.degToRad(0)).toBe(0);
        expect(MathUtils.degToRad(90)).toBeCloseTo(Math.PI / 2);
        expect(MathUtils.degToRad(180)).toBeCloseTo(Math.PI);
        expect(MathUtils.degToRad(360)).toBeCloseTo(2 * Math.PI);
      });
    });

    describe('radToDeg', () => {
      it('should convert radians to degrees correctly', () => {
        expect(MathUtils.radToDeg(0)).toBe(0);
        expect(MathUtils.radToDeg(Math.PI / 2)).toBeCloseTo(90);
        expect(MathUtils.radToDeg(Math.PI)).toBeCloseTo(180);
        expect(MathUtils.radToDeg(2 * Math.PI)).toBeCloseTo(360);
      });
    });

    describe('distance', () => {
      it('should calculate 2D distance correctly', () => {
        const point1 = { x: 0, y: 0 };
        const point2 = { x: 3, y: 4 };
        expect(MathUtils.distance(point1, point2)).toBe(5);
      });

      it('should calculate 3D distance correctly', () => {
        const point1 = { x: 0, y: 0, z: 0 };
        const point2 = { x: 1, y: 1, z: 1 };
        expect(MathUtils.distance(point1, point2)).toBeCloseTo(Math.sqrt(3));
      });
    });

    describe('normalizeAngle', () => {
      it('should normalize angles to 0-360 range', () => {
        expect(MathUtils.normalizeAngle(370)).toBe(10);
        expect(MathUtils.normalizeAngle(-10)).toBe(350);
        expect(MathUtils.normalizeAngle(0)).toBe(0);
        expect(MathUtils.normalizeAngle(359)).toBe(359);
      });
    });

    describe('lerp', () => {
      it('should interpolate linearly between values', () => {
        expect(MathUtils.lerp(0, 10, 0.5)).toBe(5);
        expect(MathUtils.lerp(0, 10, 0)).toBe(0);
        expect(MathUtils.lerp(0, 10, 1)).toBe(10);
      });
    });

    describe('clamp', () => {
      it('should clamp values between min and max', () => {
        expect(MathUtils.clamp(5, 0, 10)).toBe(5);
        expect(MathUtils.clamp(-5, 0, 10)).toBe(0);
        expect(MathUtils.clamp(15, 0, 10)).toBe(10);
      });
    });
  });

  describe('AstroUtils', () => {
    describe('getZodiacSign', () => {
      it('should return correct zodiac signs', () => {
        expect(AstroUtils.getZodiacSign(new Date('1990-04-15'))).toBe('aries');
        expect(AstroUtils.getZodiacSign(new Date('1990-05-15'))).toBe('taurus');
        expect(AstroUtils.getZodiacSign(new Date('1990-07-15'))).toBe('cancer');
        expect(AstroUtils.getZodiacSign(new Date('1990-12-25'))).toBe('capricorn');
      });

      it('should handle edge dates correctly', () => {
        expect(AstroUtils.getZodiacSign(new Date('1990-03-21'))).toBe('aries');
        expect(AstroUtils.getZodiacSign(new Date('1990-03-20'))).toBe('pisces');
      });
    });

    describe('getJulianDay', () => {
      it('should calculate Julian day correctly', () => {
        const testDate = new Date('2000-01-01');
        const julianDay = AstroUtils.getJulianDay(testDate);
        expect(julianDay).toBe(2451545); // Known Julian day for 2000-01-01
      });
    });

    describe('getMoonPhase', () => {
      it('should return moon phase between 0 and 1', () => {
        const testDate = new Date('2023-01-01');
        const phase = AstroUtils.getMoonPhase(testDate);
        expect(phase).toBeGreaterThanOrEqual(0);
        expect(phase).toBeLessThan(1);
      });
    });

    describe('equatorialToScreen', () => {
      it('should convert coordinates correctly', () => {
        const viewport: ViewportConfig = {
          center: { x: 0, y: 0 },
          zoom: 1,
          rotation: 0,
          projection: 'stereographic',
          showConstellationLines: true,
          showConstellationNames: true,
          showStarNames: true,
          minMagnitude: 6
        };

        const result = AstroUtils.equatorialToScreen(0, 0, viewport);
        expect(result.x).toBeDefined();
        expect(result.y).toBeDefined();
      });
    });
  });

  describe('CoordinateUtils', () => {
    describe('geoToCartesian', () => {
      it('should convert geographic to cartesian coordinates', () => {
        const result = CoordinateUtils.geoToCartesian(0, 0, 1);
        expect(result.x).toBeCloseTo(1);
        expect(result.y).toBeCloseTo(0);
        expect(result.z).toBeCloseTo(0);
      });
    });

    describe('cartesianToGeo', () => {
      it('should convert cartesian to geographic coordinates', () => {
        const result = CoordinateUtils.cartesianToGeo({ x: 1, y: 0, z: 0 });
        expect(result.latitude).toBeCloseTo(0);
        expect(result.longitude).toBeCloseTo(0);
      });
    });

    describe('rotatePoint', () => {
      it('should rotate point correctly', () => {
        const point = { x: 1, y: 0 };
        const rotated = CoordinateUtils.rotatePoint(point, 90);
        expect(rotated.x).toBeCloseTo(0, 5);
        expect(rotated.y).toBeCloseTo(1, 5);
      });
    });
  });

  describe('StarUtils', () => {
    const mockStars: Star[] = [
      {
        id: '1',
        name: 'Bright Star',
        position: { x: 0, y: 0 },
        magnitude: 1,
        color: '#F5E6A3',
        size: 5
      },
      {
        id: '2',
        name: 'Dim Star',
        position: { x: 10, y: 10 },
        magnitude: 5,
        color: '#F5E6A3',
        size: 2
      }
    ];

    describe('filterByMagnitude', () => {
      it('should filter stars by magnitude', () => {
        const bright = StarUtils.filterByMagnitude(mockStars, 3);
        expect(bright).toHaveLength(1); // Only magnitude 1 is <= 3
        
        const all = StarUtils.filterByMagnitude(mockStars, 6);
        expect(all).toHaveLength(2); // Both magnitude 1 and 5 are <= 6
        
        const veryBright = StarUtils.filterByMagnitude(mockStars, 2);
        expect(veryBright).toHaveLength(1);
        expect(veryBright[0].id).toBe('1');
      });
    });

    describe('sortByBrightness', () => {
      it('should sort stars by brightness', () => {
        const sorted = StarUtils.sortByBrightness(mockStars);
        expect(sorted[0].magnitude).toBeLessThanOrEqual(sorted[1].magnitude);
      });
    });

    describe('findStarsNear', () => {
      it('should find stars within radius', () => {
        const near = StarUtils.findStarsNear(mockStars, { x: 0, y: 0 }, 5);
        expect(near).toHaveLength(1);
        expect(near[0].id).toBe('1');
      });
    });

    describe('getConstellationBounds', () => {
      it('should calculate constellation bounds', () => {
        const constellation: Constellation = {
          id: 'test',
          name: 'Test',
          stars: mockStars,
          connections: [],
          visibility: { bestViewingMonths: [1], hemisphere: 'both' }
        };

        const bounds = StarUtils.getConstellationBounds(constellation);
        expect(bounds.min.x).toBe(0);
        expect(bounds.max.x).toBe(10);
      });

      it('should handle empty constellation', () => {
        const constellation: Constellation = {
          id: 'empty',
          name: 'Empty',
          stars: [],
          connections: [],
          visibility: { bestViewingMonths: [], hemisphere: 'both' }
        };

        const bounds = StarUtils.getConstellationBounds(constellation);
        expect(bounds.min.x).toBe(0);
        expect(bounds.max.x).toBe(0);
      });
    });
  });

  describe('DateUtils', () => {
    describe('formatDate', () => {
      it('should format date correctly', () => {
        const date = new Date('2023-05-15');
        const formatted = DateUtils.formatDate(date, 'en-US');
        expect(formatted).toContain('May');
        expect(formatted).toContain('15');
        expect(formatted).toContain('2023');
      });
    });

    describe('formatTime', () => {
      it('should format time correctly', () => {
        expect(DateUtils.formatTime('9:5')).toBe('09:05');
        expect(DateUtils.formatTime('14:30')).toBe('14:30');
      });
    });

    describe('parseBirthData', () => {
      it('should parse birth data correctly', () => {
        const birthData: BirthDataForm = {
          date: '1990-05-15',
          time: '14:30',
          location: 'Test City',
          latitude: 40,
          longitude: 29
        };

        const parsed = DateUtils.parseBirthData(birthData);
        expect(parsed.getFullYear()).toBe(1990);
        expect(parsed.getMonth()).toBe(4); // 0-indexed
        expect(parsed.getDate()).toBe(15);
        expect(parsed.getHours()).toBe(14);
        expect(parsed.getMinutes()).toBe(30);
      });
    });

    describe('isValidDate', () => {
      it('should validate dates correctly', () => {
        expect(DateUtils.isValidDate(new Date())).toBe(true);
        expect(DateUtils.isValidDate(new Date('2023-01-01'))).toBe(true);
        expect(DateUtils.isValidDate(new Date('invalid'))).toBe(false);
      });
    });

    describe('daysBetween', () => {
      it('should calculate days between dates', () => {
        const date1 = new Date('2023-01-01');
        const date2 = new Date('2023-01-08');
        expect(DateUtils.daysBetween(date1, date2)).toBe(7);
      });
    });
  });

  describe('ValidationUtils', () => {
    describe('isValidEmail', () => {
      it('should validate email addresses', () => {
        expect(ValidationUtils.isValidEmail('test@example.com')).toBe(true);
        expect(ValidationUtils.isValidEmail('invalid-email')).toBe(false);
        expect(ValidationUtils.isValidEmail('test@')).toBe(false);
      });
    });

    describe('isValidCoordinates', () => {
      it('should validate coordinates', () => {
        expect(ValidationUtils.isValidCoordinates({ x: 1, y: 2 })).toBe(true);
        expect(ValidationUtils.isValidCoordinates({ x: 1, y: 2, z: 3 })).toBe(true);
        expect(ValidationUtils.isValidCoordinates({ x: NaN, y: 2 })).toBe(false);
      });
    });

    describe('isValidLatitude', () => {
      it('should validate latitude values', () => {
        expect(ValidationUtils.isValidLatitude(0)).toBe(true);
        expect(ValidationUtils.isValidLatitude(45)).toBe(true);
        expect(ValidationUtils.isValidLatitude(-90)).toBe(true);
        expect(ValidationUtils.isValidLatitude(90)).toBe(true);
        expect(ValidationUtils.isValidLatitude(91)).toBe(false);
        expect(ValidationUtils.isValidLatitude(-91)).toBe(false);
      });
    });

    describe('isValidLongitude', () => {
      it('should validate longitude values', () => {
        expect(ValidationUtils.isValidLongitude(0)).toBe(true);
        expect(ValidationUtils.isValidLongitude(180)).toBe(true);
        expect(ValidationUtils.isValidLongitude(-180)).toBe(true);
        expect(ValidationUtils.isValidLongitude(181)).toBe(false);
        expect(ValidationUtils.isValidLongitude(-181)).toBe(false);
      });
    });

    describe('isValidTimeFormat', () => {
      it('should validate time format', () => {
        expect(ValidationUtils.isValidTimeFormat('14:30')).toBe(true);
        expect(ValidationUtils.isValidTimeFormat('09:05')).toBe(true);
        expect(ValidationUtils.isValidTimeFormat('23:59')).toBe(true);
        expect(ValidationUtils.isValidTimeFormat('24:00')).toBe(false);
        expect(ValidationUtils.isValidTimeFormat('14:60')).toBe(false);
        expect(ValidationUtils.isValidTimeFormat('invalid')).toBe(false);
      });
    });

    describe('isValidZodiacSign', () => {
      it('should validate zodiac signs', () => {
        expect(ValidationUtils.isValidZodiacSign('aries')).toBe(true);
        expect(ValidationUtils.isValidZodiacSign('pisces')).toBe(true);
        expect(ValidationUtils.isValidZodiacSign('invalid')).toBe(false);
      });
    });
  });

  describe('ColorUtils', () => {
    describe('temperatureToColor', () => {
      it('should return valid color strings', () => {
        expect(ColorUtils.temperatureToColor(3000)).toMatch(/^#[0-9a-f]{6}$/i);
        expect(ColorUtils.temperatureToColor(6000)).toMatch(/^#[0-9a-f]{6}$/i);
        expect(ColorUtils.temperatureToColor(10000)).toMatch(/^#[0-9a-f]{6}$/i);
      });
    });

    describe('magnitudeToSize', () => {
      it('should return appropriate sizes for magnitudes', () => {
        const brightSize = ColorUtils.magnitudeToSize(-1);
        const dimSize = ColorUtils.magnitudeToSize(5);
        expect(brightSize).toBeGreaterThan(dimSize);
      });
    });

    describe('interpolateColor', () => {
      it('should interpolate between colors', () => {
        const result = ColorUtils.interpolateColor('#000000', '#F5E6A3', 0.5);
        expect(result).toMatch(/^#[0-9a-f]{6}$/i);
      });
    });
  });

  describe('StorageUtils', () => {
    const mockProfile: UserProfile = {
      id: 'test-id',
      name: 'Test User',
      birthDate: new Date('1990-01-01'),
      birthTime: '12:00',
      birthLocation: {
        latitude: 40,
        longitude: 29,
        city: 'Istanbul',
        country: 'Turkey'
      },
      zodiacSign: 'capricorn',
      preferences: {
        theme: 'dark',
        language: 'tr',
        notifications: true
      }
    };

    describe('saveUserProfile and loadUserProfile', () => {
      it('should save and load user profile', () => {
        StorageUtils.saveUserProfile(mockProfile);
        const loaded = StorageUtils.loadUserProfile();
        
        expect(loaded).not.toBeNull();
        expect(loaded?.id).toBe(mockProfile.id);
        expect(loaded?.name).toBe(mockProfile.name);
        expect(loaded?.birthDate).toBeInstanceOf(Date);
      });

      it('should return null when no profile exists', () => {
        const loaded = StorageUtils.loadUserProfile();
        expect(loaded).toBeNull();
      });
    });

    describe('saveViewportConfig and loadViewportConfig', () => {
      it('should save and load viewport config', () => {
        const config: ViewportConfig = {
          center: { x: 0, y: 0 },
          zoom: 1.5,
          rotation: 45,
          projection: 'stereographic',
          showConstellationLines: true,
          showConstellationNames: true,
          showStarNames: false,
          minMagnitude: 4
        };

        StorageUtils.saveViewportConfig(config);
        const loaded = StorageUtils.loadViewportConfig();
        
        expect(loaded).toEqual(config);
      });
    });

    describe('clearAll', () => {
      it('should clear all stored data', () => {
        StorageUtils.saveUserProfile(mockProfile);
        StorageUtils.clearAll();
        
        expect(StorageUtils.loadUserProfile()).toBeNull();
        expect(StorageUtils.loadViewportConfig()).toBeNull();
      });
    });
  });

  describe('PerformanceUtils', () => {
    describe('debounce', () => {
      it('should debounce function calls', (done) => {
        let callCount = 0;
        const debouncedFn = PerformanceUtils.debounce(() => {
          callCount++;
        }, 50);

        debouncedFn();
        debouncedFn();
        debouncedFn();

        setTimeout(() => {
          expect(callCount).toBe(1);
          done();
        }, 100);
      });
    });

    describe('throttle', () => {
      it('should throttle function calls', (done) => {
        let callCount = 0;
        const throttledFn = PerformanceUtils.throttle(() => {
          callCount++;
        }, 50);

        throttledFn();
        throttledFn();
        throttledFn();

        // First call should execute immediately
        expect(callCount).toBe(1);

        setTimeout(() => {
          throttledFn();
          expect(callCount).toBe(2);
          done();
        }, 100);
      });
    });

    describe('measureTime', () => {
      it('should measure execution time', async () => {
        const testFn = () => {
          return new Promise(resolve => setTimeout(() => resolve('result'), 10));
        };

        const { result, duration } = await PerformanceUtils.measureTime(testFn);
        
        expect(result).toBe('result');
        expect(duration).toBeGreaterThan(0);
      });
    });
  });
});
