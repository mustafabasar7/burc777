/**
 * Utility functions for the Astrology Star Map Application
 */

import type { 
  Coordinates, 
  ZodiacSign, 
  UserProfile, 
  Star, 
  Constellation,
  ViewportConfig,
  BirthDataForm 
} from '@/types';

/**
 * Mathematical utility functions
 */
export const MathUtils = {
  /**
   * Convert degrees to radians
   */
  degToRad: (degrees: number): number => {
    return degrees * (Math.PI / 180);
  },

  /**
   * Convert radians to degrees
   */
  radToDeg: (radians: number): number => {
    return radians * (180 / Math.PI);
  },

  /**
   * Calculate distance between two points
   */
  distance: (point1: Coordinates, point2: Coordinates): number => {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    const dz = (point2.z || 0) - (point1.z || 0);
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  },

  /**
   * Normalize angle to be between 0 and 360 degrees
   */
  normalizeAngle: (angle: number): number => {
    while (angle < 0) angle += 360;
    while (angle >= 360) angle -= 360;
    return angle;
  },

  /**
   * Linear interpolation between two values
   */
  lerp: (start: number, end: number, factor: number): number => {
    return start + (end - start) * factor;
  },

  /**
   * Clamp a value between min and max
   */
  clamp: (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max);
  }
};

/**
 * Astronomical calculation utilities
 */
export const AstroUtils = {
  /**
   * Get zodiac sign from birth date
   */
  getZodiacSign: (birthDate: Date): ZodiacSign => {
    const month = birthDate.getMonth() + 1; // JavaScript months are 0-indexed
    const day = birthDate.getDate();

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
    return 'pisces';
  },

  /**
   * Calculate Julian Day Number from Date
   */
  getJulianDay: (date: Date): number => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    
    return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  },

  /**
   * Convert equatorial coordinates to screen coordinates
   */
  equatorialToScreen: (
    ra: number, // Right ascension in hours
    dec: number, // Declination in degrees
    viewport: ViewportConfig
  ): Coordinates => {
    const raRad = MathUtils.degToRad(ra * 15); // Convert hours to degrees then radians
    const decRad = MathUtils.degToRad(dec);
    
    // Simple stereographic projection
    const k = 2 / (1 + Math.sin(decRad));
    const x = k * Math.cos(decRad) * Math.cos(raRad);
    const y = k * Math.cos(decRad) * Math.sin(raRad);
    
    return {
      x: viewport.center.x + x * viewport.zoom,
      y: viewport.center.y + y * viewport.zoom
    };
  },

  /**
   * Calculate moon phase (0 = new moon, 0.5 = full moon, 1 = new moon again)
   */
  getMoonPhase: (date: Date): number => {
    const knownNewMoon = new Date('2000-01-06 18:14:00'); // Known new moon
    const lunarCycle = 29.53058867; // Average lunar cycle in days
    
    const daysSinceKnownNewMoon = (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);
    const cyclePosition = daysSinceKnownNewMoon / lunarCycle;
    return cyclePosition - Math.floor(cyclePosition);
  }
};

/**
 * Coordinate conversion utilities
 */
export const CoordinateUtils = {
  /**
   * Convert geographic coordinates to cartesian
   */
  geoToCartesian: (latitude: number, longitude: number, radius: number = 1): Coordinates => {
    const lat = MathUtils.degToRad(latitude);
    const lon = MathUtils.degToRad(longitude);
    
    return {
      x: radius * Math.cos(lat) * Math.cos(lon),
      y: radius * Math.cos(lat) * Math.sin(lon),
      z: radius * Math.sin(lat)
    };
  },

  /**
   * Convert cartesian coordinates to geographic
   */
  cartesianToGeo: (coords: Coordinates): { latitude: number; longitude: number } => {
    const radius = Math.sqrt(coords.x * coords.x + coords.y * coords.y + (coords.z || 0) * (coords.z || 0));
    const latitude = MathUtils.radToDeg(Math.asin((coords.z || 0) / radius));
    const longitude = MathUtils.radToDeg(Math.atan2(coords.y, coords.x));
    
    return { latitude, longitude };
  },

  /**
   * Rotate point around origin
   */
  rotatePoint: (point: Coordinates, angle: number): Coordinates => {
    const rad = MathUtils.degToRad(angle);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    
    return {
      x: point.x * cos - point.y * sin,
      y: point.x * sin + point.y * cos,
      z: point.z
    };
  }
};

/**
 * Star and constellation utilities
 */
export const StarUtils = {
  /**
   * Filter stars by magnitude (brightness)
   */
  filterByMagnitude: (stars: Star[], maxMagnitude: number): Star[] => {
    return stars.filter(star => star.magnitude <= maxMagnitude);
  },

  /**
   * Sort stars by brightness (lower magnitude = brighter)
   */
  sortByBrightness: (stars: Star[]): Star[] => {
    return [...stars].sort((a, b) => a.magnitude - b.magnitude);
  },

  /**
   * Find stars within a certain distance from a point
   */
  findStarsNear: (stars: Star[], center: Coordinates, radius: number): Star[] => {
    return stars.filter(star => MathUtils.distance(star.position, center) <= radius);
  },

  /**
   * Get constellation bounds (bounding box)
   */
  getConstellationBounds: (constellation: Constellation): {
    min: Coordinates;
    max: Coordinates;
  } => {
    if (constellation.stars.length === 0) {
      return {
        min: { x: 0, y: 0, z: 0 },
        max: { x: 0, y: 0, z: 0 }
      };
    }

    let minX = constellation.stars[0].position.x;
    let maxX = constellation.stars[0].position.x;
    let minY = constellation.stars[0].position.y;
    let maxY = constellation.stars[0].position.y;

    constellation.stars.forEach(star => {
      minX = Math.min(minX, star.position.x);
      maxX = Math.max(maxX, star.position.x);
      minY = Math.min(minY, star.position.y);
      maxY = Math.max(maxY, star.position.y);
    });

    return {
      min: { x: minX, y: minY, z: 0 },
      max: { x: maxX, y: maxY, z: 0 }
    };
  }
};

/**
 * Date and time utilities
 */
export const DateUtils = {
  /**
   * Format date for display
   */
  formatDate: (date: Date, locale: string = 'tr-TR'): string => {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  },

  /**
   * Format time for display
   */
  formatTime: (time: string): string => {
    const [hours, minutes] = time.split(':');
    return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
  },

  /**
   * Parse birth data form to Date objects
   */
  parseBirthData: (birthData: BirthDataForm): Date => {
    const [year, month, day] = birthData.date.split('-').map(Number);
    const [hours, minutes] = birthData.time.split(':').map(Number);
    
    return new Date(year, month - 1, day, hours, minutes);
  },

  /**
   * Check if date is valid
   */
  isValidDate: (date: Date): boolean => {
    return date instanceof Date && !isNaN(date.getTime());
  },

  /**
   * Get days between two dates
   */
  daysBetween: (date1: Date, date2: Date): number => {
    const timeDiff = Math.abs(date2.getTime() - date1.getTime());
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  }
};

/**
 * Validation utilities
 */
export const ValidationUtils = {
  /**
   * Validate email format
   */
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate coordinates
   */
  isValidCoordinates: (coords: Coordinates): boolean => {
    return typeof coords.x === 'number' && 
           typeof coords.y === 'number' && 
           !isNaN(coords.x) && 
           !isNaN(coords.y) &&
           (coords.z === undefined || (typeof coords.z === 'number' && !isNaN(coords.z)));
  },

  /**
   * Validate latitude (-90 to 90)
   */
  isValidLatitude: (lat: number): boolean => {
    return typeof lat === 'number' && lat >= -90 && lat <= 90;
  },

  /**
   * Validate longitude (-180 to 180)
   */
  isValidLongitude: (lon: number): boolean => {
    return typeof lon === 'number' && lon >= -180 && lon <= 180;
  },

  /**
   * Validate birth time format (HH:MM)
   */
  isValidTimeFormat: (time: string): boolean => {
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
  },

  /**
   * Validate zodiac sign
   */
  isValidZodiacSign: (sign: string): sign is ZodiacSign => {
    const validSigns: ZodiacSign[] = [
      'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
      'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
    ];
    return validSigns.includes(sign as ZodiacSign);
  }
};

/**
 * Color utilities for star visualization
 */
export const ColorUtils = {
  /**
   * Convert temperature (Kelvin) to RGB color for stars
   */
  temperatureToColor: (temperature: number): string => {
    // Simplified temperature to color conversion
    // Actual stars range from ~2000K (red) to ~40000K (blue)
    const temp = MathUtils.clamp(temperature, 2000, 40000);
    
    if (temp <= 3700) {
      // Red stars
      return '#ff6b6b';
    } else if (temp <= 5200) {
      // Orange stars
      return '#ffa500';
    } else if (temp <= 6000) {
      // Yellow stars (like our Sun)
      return '#ffeb3b';
    } else if (temp <= 7500) {
      // Parchment stars
      return '#F5E6A3';
    } else {
      // Blue stars
      return '#64b5f6';
    }
  },

  /**
   * Get magnitude-based size for star rendering
   */
  magnitudeToSize: (magnitude: number, baseSize: number = 2): number => {
    // Brighter stars (lower magnitude) should be larger
    // Magnitude -1.46 (Sirius) to 6.5 (faintest visible)
    const normalizedMag = MathUtils.clamp(magnitude, -2, 7);
    return baseSize * Math.pow(2, (-normalizedMag + 3) / 2);
  },

  /**
   * Interpolate between two colors
   */
  interpolateColor: (color1: string, color2: string, factor: number): string => {
    const hex1 = color1.replace('#', '');
    const hex2 = color2.replace('#', '');
    
    const r1 = parseInt(hex1.substr(0, 2), 16);
    const g1 = parseInt(hex1.substr(2, 2), 16);
    const b1 = parseInt(hex1.substr(4, 2), 16);
    
    const r2 = parseInt(hex2.substr(0, 2), 16);
    const g2 = parseInt(hex2.substr(2, 2), 16);
    const b2 = parseInt(hex2.substr(4, 2), 16);
    
    const r = Math.round(MathUtils.lerp(r1, r2, factor));
    const g = Math.round(MathUtils.lerp(g1, g2, factor));
    const b = Math.round(MathUtils.lerp(b1, b2, factor));
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }
};

/**
 * Storage utilities for local data persistence
 */
export const StorageUtils = {
  /**
   * Save user profile to localStorage
   */
  saveUserProfile: (profile: UserProfile): void => {
    try {
      localStorage.setItem('userProfile', JSON.stringify(profile));
    } catch (error) {
      console.error('Failed to save user profile:', error);
    }
  },

  /**
   * Load user profile from localStorage
   */
  loadUserProfile: (): UserProfile | null => {
    try {
      const saved = localStorage.getItem('userProfile');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convert date strings back to Date objects
        parsed.birthDate = new Date(parsed.birthDate);
        return parsed;
      }
    } catch (error) {
      console.error('Failed to load user profile:', error);
    }
    return null;
  },

  /**
   * Save viewport configuration
   */
  saveViewportConfig: (config: ViewportConfig): void => {
    try {
      // Check if running in browser environment
      if (typeof window === 'undefined') return;
      
      localStorage.setItem('viewportConfig', JSON.stringify(config));
    } catch (error) {
      console.error('Failed to save viewport config:', error);
    }
  },

  /**
   * Load viewport configuration
   */
  loadViewportConfig: (): ViewportConfig | null => {
    try {
      // Check if running in browser environment
      if (typeof window === 'undefined') return null;
      
      const saved = localStorage.getItem('viewportConfig');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Failed to load viewport config:', error);
      return null;
    }
  },

  /**
   * Clear all stored data
   */
  clearAll: (): void => {
    try {
      // Check if running in browser environment
      if (typeof window === 'undefined') return;
      
      localStorage.removeItem('userProfile');
      localStorage.removeItem('viewportConfig');
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }
};

/**
 * Performance utilities
 */
export const PerformanceUtils = {
  /**
   * Debounce function execution
   */
  debounce: <T extends (...args: Parameters<T>) => ReturnType<T>>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  /**
   * Throttle function execution
   */
  throttle: <T extends (...args: Parameters<T>) => ReturnType<T>>(
    func: T,
    limit: number
  ): ((...args: Parameters<T>) => void) => {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Measure function execution time
   */
  measureTime: async <T>(
    func: () => Promise<T> | T,
    label?: string
  ): Promise<{ result: T; duration: number }> => {
    const start = performance.now();
    const result = await func();
    const duration = performance.now() - start;
    
    if (label) {
      console.log(`${label}: ${duration.toFixed(2)}ms`);
    }
    
    return { result, duration };
  }
};
