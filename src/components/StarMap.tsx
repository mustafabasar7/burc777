/**
 * StarMap Component - Modern Interactive Star Map Visualization
 */

"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FigmaButton } from '@/components/ui/figma-button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Settings,
  Maximize2,
  Target,
  Sparkles,
  Moon
} from 'lucide-react';
import { useStarData } from '@/hooks';
import type { Star, Constellation, UserProfile } from '@/types';
import { ColorUtils } from '@/utils';

interface StarMapProps {
  userProfile?: UserProfile;
  className?: string;
  onStarClick?: (star: Star) => void;
  onConstellationHover?: (constellation: Constellation | null) => void;
}

// Modern star rendering configuration
const MODERN_CONFIG = {
  starGlow: {
    enabled: true,
    intensity: 3,
    layers: 4
  },
  animation: {
    starTwinkle: true,
    shootingStars: true,
    constellationTrace: true,
    smoothTransitions: true
  },
  visual: {
    backgroundNebula: true,
    gridLines: false,
    modernUI: true,
    glassEffect: true
  },
  performance: {
    maxStars: 2000,
    animationFrameLimit: 60,
    useWebGL: false // Can be enabled for better performance
  }
};

export const StarMap: React.FC<StarMapProps> = ({
  userProfile,
  className = '',
  onStarClick,
  onConstellationHover
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);
  
  // Enhanced state management with hydration safety
  const [selectedStar, setSelectedStar] = useState<Star | null>(null);
  const [hoveredStar, setHoveredStar] = useState<Star | null>(null);
  const [hoveredConstellation, setHoveredConstellation] = useState<Constellation | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [animationTime, setAnimationTime] = useState(0);
  const [showStarNames, setShowStarNames] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Ensure client-side only operations
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Shooting stars animation state
  const [shootingStars, setShootingStars] = useState<Array<{
    id: number;
    start: { x: number; y: number };
    end: { x: number; y: number };
    progress: number;
    speed: number;
    opacity: number;
  }>>([]);

  // Generate shooting stars dynamically with hydration safety
  const generateShootingStars = useCallback(() => {
    if (!MODERN_CONFIG.animation.shootingStars || !isClient) return;
    
    const newStars = [];
    const baseTime = Date.now();
    for (let i = 0; i < 3; i++) {
      newStars.push({
        id: baseTime + i,
        start: { 
          x: (baseTime % 1000) * (canvasSize.width / 1000), 
          y: -20 
        },
        end: { 
          x: (baseTime % 1000) * (canvasSize.width / 1000) + 100, 
          y: canvasSize.height + 20 
        },
        progress: 0,
        speed: 0.02 + (i * 0.01), // Deterministic speed based on index
        opacity: 0.8 + (i * 0.1)
      });
    }
    setShootingStars(newStars);
    
    // Auto-clear after animation
    setTimeout(() => setShootingStars([]), 3000);
  }, [canvasSize.width, canvasSize.height, isClient]);

  const {
    stars,
    constellations,
    viewport,
    loading,
    error,
    updateViewport,
    findStarsNear,
    zoomToConstellation
  } = useStarData(userProfile);

  // Create gradient backgrounds for nebula effect with hydration safety
  const createNebulaGradients = useCallback((ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    if (!isClient) return [];
    
    const gradients = [];
    
    // Multiple nebula gradients for depth
    for (let i = 0; i < 3; i++) {
      const centerX = (Math.random() - 0.5) * canvas.width * 2;
      const centerY = (Math.random() - 0.5) * canvas.height * 2;
      const radius = 200 + Math.random() * 300;
      
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      const colors = [
        ['rgba(138, 43, 226, 0.15)', 'rgba(138, 43, 226, 0)'], // Purple
        ['rgba(30, 144, 255, 0.1)', 'rgba(30, 144, 255, 0)'],  // Blue
        ['rgba(255, 20, 147, 0.08)', 'rgba(255, 20, 147, 0)']  // Pink
      ];
      
      const colorSet = colors[i % colors.length];
      gradient.addColorStop(0, colorSet[0]);
      gradient.addColorStop(1, colorSet[1]);
      
      gradients.push({ gradient, x: centerX, y: centerY, radius });
    }
    
    return gradients;
  }, [isClient]);

  // Enhanced star drawing with multiple glow layers
  const drawModernStar = useCallback((
    ctx: CanvasRenderingContext2D, 
    star: Star, 
    time: number,
    isSelected: boolean = false,
    isHovered: boolean = false
  ) => {
    const size = ColorUtils.magnitudeToSize(star.magnitude, 3);
    const adjustedSize = size / viewport.zoom;
    
    // Twinkling effect
    const twinkle = MODERN_CONFIG.animation.starTwinkle 
      ? 0.8 + 0.2 * Math.sin(time * 0.003 + star.position.x * 0.01)
      : 1;
    
    // Multiple glow layers for depth
    if (MODERN_CONFIG.starGlow.enabled) {
      for (let layer = MODERN_CONFIG.starGlow.layers; layer > 0; layer--) {
        const layerSize = adjustedSize * layer * 0.8;
        const layerOpacity = (0.3 / layer) * twinkle;
        
        const gradient = ctx.createRadialGradient(
          star.position.x, star.position.y, 0,
          star.position.x, star.position.y, layerSize
        );
        
        gradient.addColorStop(0, star.color.replace('rgb', 'rgba').replace(')', `, ${layerOpacity})`));
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(star.position.x, star.position.y, layerSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Star core with enhanced brightness
    const coreOpacity = twinkle * (isSelected ? 1.5 : isHovered ? 1.2 : 1);
    ctx.fillStyle = star.color.replace('rgb', 'rgba').replace(')', `, ${Math.min(coreOpacity, 1)})`);
    ctx.beginPath();
    ctx.arc(star.position.x, star.position.y, adjustedSize, 0, Math.PI * 2);
    ctx.fill();
    
    // Selection ring
    if (isSelected) {
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 2 / viewport.zoom;
      ctx.setLineDash([5 / viewport.zoom, 3 / viewport.zoom]);
      ctx.beginPath();
      ctx.arc(star.position.x, star.position.y, adjustedSize * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    
    // Hover effect
    if (isHovered) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.6 * twinkle})`;
      ctx.lineWidth = 1 / viewport.zoom;
      ctx.beginPath();
      ctx.arc(star.position.x, star.position.y, adjustedSize * 3, 0, Math.PI * 2);
      ctx.stroke();
    }
  }, [viewport.zoom]);

  // Draw animated constellation lines with improved visibility
  const drawAnimatedConstellation = useCallback((
    ctx: CanvasRenderingContext2D,
    constellation: Constellation,
    time: number,
    isHovered: boolean = false
  ) => {
    const baseOpacity = isHovered ? 1.0 : 0.7; // Increased opacity
    const pulse = 0.9 + 0.1 * Math.sin(time * 0.002);
    
    constellation.connections.forEach(([starId1, starId2], index) => {
      const star1 = stars.find(s => s.id === starId1);
      const star2 = stars.find(s => s.id === starId2);

      if (star1 && star2) {
        // Animated line drawing effect
        const animationOffset = MODERN_CONFIG.animation.constellationTrace 
          ? (time * 0.001 + index * 0.2) % 1
          : 1;
        
        // Enhanced line styling for better visibility
        ctx.strokeStyle = isHovered 
          ? `rgba(135, 206, 250, ${baseOpacity * pulse})` // Light sky blue when hovered
          : `rgba(176, 196, 222, ${baseOpacity * pulse})`; // Light steel blue
        ctx.lineWidth = Math.max(1.5, (isHovered ? 3 : 2) / viewport.zoom);
        ctx.setLineDash([8 / viewport.zoom, 4 / viewport.zoom]);
        ctx.lineDashOffset = -animationOffset * 12 / viewport.zoom;
        
        // Add glow effect for better visibility
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 3 / viewport.zoom;
        
        ctx.beginPath();
        ctx.moveTo(star1.position.x, star1.position.y);
        ctx.lineTo(star2.position.x, star2.position.y);
        ctx.stroke();
        
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
        ctx.lineDashOffset = 0;
      }
    });
  }, [stars, viewport.zoom]);

  // Intelligent text positioning to avoid overlaps
  const findOptimalTextPosition = useCallback((
    ctx: CanvasRenderingContext2D,
    centerX: number,
    centerY: number,
    text: string,
    fontSize: number,
    occupiedAreas: Array<{x: number, y: number, width: number, height: number}>
  ) => {
    const textMetrics = ctx.measureText(text);
    const textWidth = textMetrics.width;
    const textHeight = fontSize;
    
    // Try different positions around the center
    const positions = [
      { x: centerX, y: centerY - 20 / viewport.zoom }, // Above
      { x: centerX, y: centerY + 20 / viewport.zoom }, // Below
      { x: centerX - 30 / viewport.zoom, y: centerY }, // Left
      { x: centerX + 30 / viewport.zoom, y: centerY }, // Right
      { x: centerX - 20 / viewport.zoom, y: centerY - 15 / viewport.zoom }, // Top-left
      { x: centerX + 20 / viewport.zoom, y: centerY - 15 / viewport.zoom }, // Top-right
      { x: centerX - 20 / viewport.zoom, y: centerY + 15 / viewport.zoom }, // Bottom-left
      { x: centerX + 20 / viewport.zoom, y: centerY + 15 / viewport.zoom }, // Bottom-right
    ];
    
    for (const pos of positions) {
      const textArea = {
        x: pos.x - textWidth / 2,
        y: pos.y - textHeight / 2,
        width: textWidth,
        height: textHeight
      };
      
      // Check if this position overlaps with any occupied area
      const hasOverlap = occupiedAreas.some(area => 
        textArea.x < area.x + area.width &&
        textArea.x + textArea.width > area.x &&
        textArea.y < area.y + area.height &&
        textArea.y + textArea.height > area.y
      );
      
      if (!hasOverlap) {
        occupiedAreas.push(textArea);
        return pos;
      }
    }
    
    // If no position is found, use the original position
    return { x: centerX, y: centerY };
  }, [viewport.zoom]);

  // Draw shooting stars
  const drawShootingStars = useCallback((
    ctx: CanvasRenderingContext2D,
    shootingStarList: typeof shootingStars
  ) => {
    shootingStarList.forEach(shootingStar => {
      const { start, end, progress, opacity } = shootingStar;
      
      const currentX = start.x + (end.x - start.x) * progress;
      const currentY = start.y + (end.y - start.y) * progress;
      
      // Tail effect
      const tailLength = 50;
      const tailFactor = Math.min(tailLength / canvasSize.width, 0.3);
      const tailStartX = currentX - (end.x - start.x) * tailFactor;
      const tailStartY = currentY - (end.y - start.y) * tailFactor;
      
      const gradient = ctx.createLinearGradient(
        tailStartX, tailStartY, currentX, currentY
      );
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(1, `rgba(255, 255, 255, ${opacity})`);
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tailStartX, tailStartY);
      ctx.lineTo(currentX, currentY);
      ctx.stroke();
      
      // Core
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(currentX, currentY, 2, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [canvasSize.width]);

  // Handle canvas resize with hydration safety
  useEffect(() => {
    if (!isClient) return;
    
    const handleResize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setCanvasSize({
          width: rect.width,
          height: rect.height
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isClient]);

  // Animation loop for smooth effects with hydration safety
  useEffect(() => {
    if (!isClient) return;
    
    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastFrameTimeRef.current;
      
      if (deltaTime >= 1000 / MODERN_CONFIG.performance.animationFrameLimit) {
        setAnimationTime(currentTime);
        
        // Update shooting stars
        setShootingStars(prev => {
          const updated = prev.map(star => ({
            ...star,
            progress: star.progress + star.speed * (deltaTime / 1000),
            opacity: Math.max(0, star.opacity - 0.5 * (deltaTime / 1000))
          })).filter(star => star.progress < 1 && star.opacity > 0);
          
          // Add new shooting stars occasionally (client-side only)
          if (Math.random() < 0.002 && updated.length < 3) {
            const canvas = canvasRef.current;
            if (canvas) {
              updated.push({
                id: Date.now(),
                start: { 
                  x: Math.random() * canvas.width, 
                  y: -50 
                },
                end: { 
                  x: Math.random() * canvas.width, 
                  y: canvas.height + 50 
                },
                progress: 0,
                speed: 0.3 + Math.random() * 0.5,
                opacity: 0.8
              });
            }
          }
          
          return updated;
        });
        
        lastFrameTimeRef.current = currentTime;
      }
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animationFrameRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isClient]);

  // Enhanced star map drawing function with hydration safety
  const drawStarMap = useCallback(() => {
    if (!isClient) return;
    
    const canvas = canvasRef.current;
    if (!canvas || stars.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas with deep space background
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create deep space gradient background
    const backgroundGradient = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2, 0,
      canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
    );
    backgroundGradient.addColorStop(0, '#0a0a0a');
    backgroundGradient.addColorStop(0.7, '#050515');
    backgroundGradient.addColorStop(1, '#020208');
    
    ctx.fillStyle = backgroundGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw nebula background if enabled
    if (MODERN_CONFIG.visual.backgroundNebula) {
      const nebulas = createNebulaGradients(ctx, canvas);
      nebulas.forEach(({ gradient }) => {
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });
    }

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Apply viewport transformation
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.scale(viewport.zoom, viewport.zoom);
    ctx.rotate(viewport.rotation * Math.PI / 180);
    ctx.translate(-viewport.center.x, -viewport.center.y);

    // Draw constellation lines with animation
    if (viewport.showConstellationLines) {
      constellations.forEach(constellation => {
        const isHovered = hoveredConstellation?.id === constellation.id;
        drawAnimatedConstellation(ctx, constellation, animationTime, !!isHovered);
      });
    }

    // Draw stars with modern effects
    stars.forEach(star => {
      const isSelected = selectedStar?.id === star.id;
      const isHovered = hoveredStar?.id === star.id;
      
      drawModernStar(ctx, star, animationTime, !!isSelected, !!isHovered);
    });

    // Draw constellation names with intelligent positioning
    if (viewport.showConstellationNames) {
      const occupiedAreas: Array<{x: number, y: number, width: number, height: number}> = [];
      
      ctx.fillStyle = 'rgba(255, 215, 0, 0.9)'; // Gold color for constellation names
      ctx.font = `bold ${Math.max(14, 18 / viewport.zoom)}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
      ctx.shadowBlur = 6 / viewport.zoom;

      constellations.forEach(constellation => {
        if (constellation.stars.length > 0) {
          const centerX = constellation.stars.reduce((sum, star) => sum + star.position.x, 0) / constellation.stars.length;
          const centerY = constellation.stars.reduce((sum, star) => sum + star.position.y, 0) / constellation.stars.length;

          const fontSize = Math.max(14, 18 / viewport.zoom);
          const optimalPos = findOptimalTextPosition(ctx, centerX, centerY, constellation.name, fontSize, occupiedAreas);
          
          ctx.fillText(constellation.name, optimalPos.x, optimalPos.y);
        }
      });
      
      ctx.shadowBlur = 0;
    }

    // Draw star names with intelligent positioning  
    if (viewport.showStarNames) {
      const starOccupiedAreas: Array<{x: number, y: number, width: number, height: number}> = [];
      
      ctx.fillStyle = 'rgba(173, 216, 230, 0.8)'; // Light blue for star names
      ctx.font = `${Math.max(9, 12 / viewport.zoom)}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'left';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
      ctx.shadowBlur = 3 / viewport.zoom;

      stars.forEach(star => {
        if (star.magnitude <= 2.5 && star.name) {
          const fontSize = Math.max(9, 12 / viewport.zoom);
          // Start position slightly offset from star
          const startX = star.position.x + 12 / viewport.zoom;
          const startY = star.position.y - 8 / viewport.zoom;
          
          const optimalPos = findOptimalTextPosition(ctx, startX, startY, star.name, fontSize, starOccupiedAreas);
          ctx.fillText(star.name, optimalPos.x, optimalPos.y);
        }
      });
      
      ctx.shadowBlur = 0;
    }

    ctx.restore();

    // Draw shooting stars (after transformation reset)
    if (MODERN_CONFIG.animation.shootingStars) {
      drawShootingStars(ctx, shootingStars);
    }
  }, [stars, constellations, viewport, selectedStar, hoveredStar, hoveredConstellation, animationTime, shootingStars, createNebulaGradients, drawAnimatedConstellation, drawModernStar, drawShootingStars, findOptimalTextPosition, isClient]);

  // Enhanced canvas click with smooth animations
  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Convert screen coordinates to world coordinates
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const worldX = (x - centerX) / viewport.zoom + viewport.center.x;
    const worldY = (y - centerY) / viewport.zoom + viewport.center.y;

    // Find nearest star with improved detection
    const nearbyStars = findStarsNear({ x: worldX, y: worldY }, 35 / viewport.zoom);
    if (nearbyStars.length > 0) {
      const clickedStar = nearbyStars[0];
      setSelectedStar(clickedStar);
      onStarClick?.(clickedStar);
      
      // Smooth animated zoom to star
      if (MODERN_CONFIG.animation.smoothTransitions) {
        const currentCenter = viewport.center;
        const targetCenter = { x: clickedStar.position.x, y: clickedStar.position.y };
        const distance = Math.hypot(
          currentCenter.x - targetCenter.x,
          currentCenter.y - targetCenter.y
        );
        
        // Only animate if the star is far enough away
        if (distance > 100) {
          const steps = 30;
          let step = 0;
          
          const smoothAnimate = () => {
            step++;
            const progress = step / steps;
            // Smooth easing function
            const easeInOutCubic = progress < 0.5 
              ? 4 * progress * progress * progress 
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            
            const newCenter = {
              x: currentCenter.x + (targetCenter.x - currentCenter.x) * easeInOutCubic,
              y: currentCenter.y + (targetCenter.y - currentCenter.y) * easeInOutCubic
            };
            
            updateViewport({ center: newCenter });
            
            if (step < steps) {
              requestAnimationFrame(smoothAnimate);
            }
          };
          
          smoothAnimate();
        }
      }
    } else {
      setSelectedStar(null);
    }
  }, [viewport, findStarsNear, onStarClick, updateViewport]);

  // Enhanced mouse move with better performance
  const handleCanvasMouseMove = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Handle dragging with momentum
    if (isDragging) {
      const deltaX = x - lastMousePos.x;
      const deltaY = y - lastMousePos.y;
      
      updateViewport({
        center: {
          x: viewport.center.x - deltaX / viewport.zoom,
          y: viewport.center.y - deltaY / viewport.zoom
        }
      });
      
      setLastMousePos({ x, y });
      return;
    }

    // Convert screen coordinates to world coordinates for hover detection
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const worldX = (x - centerX) / viewport.zoom + viewport.center.x;
    const worldY = (y - centerY) / viewport.zoom + viewport.center.y;

    // Find nearby stars for hover effect with improved detection
    const nearbyStars = findStarsNear({ x: worldX, y: worldY }, 30 / viewport.zoom);
    const newHoveredStar = nearbyStars.length > 0 ? nearbyStars[0] : null;
    
    if (newHoveredStar !== hoveredStar) {
      setHoveredStar(newHoveredStar);
      
      // Enhanced cursor changes
      if (newHoveredStar) {
        canvas.style.cursor = 'pointer';
        canvas.title = `${newHoveredStar.name} (${newHoveredStar.constellation || 'Unknown constellation'})`;
      } else {
        canvas.style.cursor = 'grab';
        canvas.title = 'Click and drag to explore the stars';
      }
    }
    
    // Find constellation under cursor
    if (newHoveredStar?.constellation) {
      const constellation = constellations.find(c => c.name === newHoveredStar.constellation);
      if (constellation !== hoveredConstellation) {
        setHoveredConstellation(constellation || null);
        onConstellationHover?.(constellation || null);
      }
    } else if (hoveredConstellation && !newHoveredStar) {
      setHoveredConstellation(null);
      onConstellationHover?.(null);
    }
  }, [
    isDragging, 
    lastMousePos, 
    viewport, 
    hoveredStar, 
    hoveredConstellation, 
    findStarsNear, 
    constellations, 
    updateViewport, 
    onConstellationHover
  ]);

  // Enhanced mouse interactions
  const handleCanvasMouseDown = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setIsDragging(true);
    setLastMousePos({ x, y });
    canvas.style.cursor = 'grabbing';
  }, []);

  const handleCanvasMouseUp = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsDragging(false);
    canvas.style.cursor = hoveredStar ? 'pointer' : 'grab';
  }, [hoveredStar]);

  const handleCanvasMouseLeave = useCallback(() => {
    setIsDragging(false);
    setHoveredStar(null);
    setHoveredConstellation(null);
    onConstellationHover?.(null);
    
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.cursor = 'grab';
      canvas.title = '';
    }
  }, [onConstellationHover]);

  // Keyboard controls for accessibility
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!canvasRef.current?.matches(':hover')) return;
      
      const step = 50 / viewport.zoom;
      const zoomStep = 0.2;
      
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          updateViewport({ center: { x: viewport.center.x, y: viewport.center.y - step } });
          break;
        case 'ArrowDown':
          event.preventDefault();
          updateViewport({ center: { x: viewport.center.x, y: viewport.center.y + step } });
          break;
        case 'ArrowLeft':
          event.preventDefault();
          updateViewport({ center: { x: viewport.center.x - step, y: viewport.center.y } });
          break;
        case 'ArrowRight':
          event.preventDefault();
          updateViewport({ center: { x: viewport.center.x + step, y: viewport.center.y } });
          break;
        case '+':
        case '=':
          event.preventDefault();
          updateViewport({ zoom: Math.min(5, viewport.zoom + zoomStep) });
          break;
        case '-':
          event.preventDefault();
          updateViewport({ zoom: Math.max(0.1, viewport.zoom - zoomStep) });
          break;
        case 'r':
        case 'R':
          event.preventDefault();
          updateViewport({ center: { x: 0, y: 0 }, zoom: 1, rotation: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewport, updateViewport]);

  // Animation loop for smooth effects with hydration safety
  useEffect(() => {
    if (!isClient || shootingStars.length === 0) return;

    const animateShootingStars = () => {
      setShootingStars(current => 
        current.map(star => ({
          ...star,
          progress: Math.min(1, star.progress + star.speed)
        })).filter(star => star.progress < 1)
      );
      
      drawStarMap();
    };

    const intervalId = setInterval(animateShootingStars, 16); // ~60fps
    return () => clearInterval(intervalId);
  }, [shootingStars.length, drawStarMap, isClient]);

  // Modern control handlers
  const handleZoomChange = useCallback((value: number[]) => {
    updateViewport({ zoom: value[0] });
  }, [updateViewport]);

  const handleMagnitudeChange = useCallback((value: number[]) => {
    updateViewport({ minMagnitude: value[0] });
  }, [updateViewport]);

  const toggleConstellationLines = useCallback((checked: boolean) => {
    updateViewport({ showConstellationLines: checked });
  }, [updateViewport]);

  const toggleConstellationNames = useCallback((checked: boolean) => {
    updateViewport({ showConstellationNames: checked });
  }, [updateViewport]);

  // Initial draw when stars are loaded
  useEffect(() => {
    if (isClient && stars.length > 0 && canvasRef.current) {
      drawStarMap();
    }
  }, [stars.length, isClient, drawStarMap]);

  const toggleStarNames = useCallback((checked: boolean) => {
    setShowStarNames(checked);
    updateViewport({ showStarNames: checked });
  }, [updateViewport]);

  const resetView = useCallback(() => {
    updateViewport({ 
      center: { x: 0, y: 0 }, 
      zoom: 1, 
      rotation: 0 
    });
  }, [updateViewport]);

  const zoomIn = useCallback(() => {
    updateViewport({ zoom: Math.min(5, viewport.zoom * 1.2) });
  }, [viewport.zoom, updateViewport]);

  const zoomOut = useCallback(() => {
    updateViewport({ zoom: Math.max(0.1, viewport.zoom * 0.8) });
  }, [viewport.zoom, updateViewport]);

  const focusOnConstellation = useCallback((constellation: Constellation) => {
    zoomToConstellation(constellation.id);
  }, [zoomToConstellation]);

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading star map...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-destructive">Error: {error}</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <Card className="border-blue-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-blue-500/10">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Interactive Star Map</span>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {stars.length} stars visible
              </Badge>
              {selectedStar && (
                <Badge variant="outline">
                  {selectedStar.name}
                </Badge>
              )}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Modern Control Panel */}
          <div className="space-y-4">
            {/* Main Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FigmaButton
                  variant="outline"
                  size="sm"
                  onClick={zoomIn}
                >
                  <ZoomIn className="h-4 w-4" />
                </FigmaButton>
                <FigmaButton
                  variant="outline"
                  size="sm"
                  onClick={zoomOut}
                >
                  <ZoomOut className="h-4 w-4" />
                </FigmaButton>
                <FigmaButton
                  variant="outline"
                  size="sm"
                  onClick={resetView}
                >
                  <RotateCcw className="h-4 w-4" />
                </FigmaButton>
                <FigmaButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsFullscreen(!isFullscreen);
                    // Trigger fullscreen mode only on client
                    if (isClient) {
                      if (!isFullscreen && document.documentElement.requestFullscreen) {
                        document.documentElement.requestFullscreen();
                      } else if (isFullscreen && document.exitFullscreen) {
                        document.exitFullscreen();
                      }
                    }
                  }}
                >
                  <Maximize2 className="h-4 w-4" />
                </FigmaButton>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {stars.length} stars visible
                </Badge>
                {selectedStar && (
                  <Badge variant="outline">
                    {selectedStar.name}
                  </Badge>
                )}
                <FigmaButton
                  variant={showControls ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowControls(!showControls)}
                >
                  <Settings className="h-4 w-4" />
                </FigmaButton>
              </div>
            </div>

            {/* Advanced Controls */}
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3 border-t pt-3"
                >
                  {/* Control Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Zoom Control */}
                    <div className="space-y-2">
                      <Label>Zoom: {viewport.zoom.toFixed(1)}x</Label>
                      <Slider
                        value={[viewport.zoom]}
                        onValueChange={handleZoomChange}
                        min={0.1}
                        max={5}
                        step={0.1}
                        className="w-full"
                      />
                    </div>

                    {/* Magnitude Control */}
                    <div className="space-y-2">
                      <Label>Magnitude Limit: {viewport.minMagnitude}</Label>
                      <Slider
                        value={[viewport.minMagnitude]}
                        onValueChange={handleMagnitudeChange}
                        min={1}
                        max={8}
                        step={0.5}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* View Options */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Display Options</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={viewport.showConstellationLines}
                          onCheckedChange={toggleConstellationLines}
                        />
                        <Label className="text-sm">Constellation Lines</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={viewport.showConstellationNames}
                          onCheckedChange={toggleConstellationNames}
                        />
                        <Label className="text-sm">Constellation Names</Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={showStarNames}
                          onCheckedChange={toggleStarNames}
                        />
                        <Label className="text-sm">Star Names</Label>
                      </div>
                    </div>
                  </div>

                  {/* Animation Effects */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Visual Effects</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <FigmaButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (isClient) {
                            setAnimationTime(Date.now());
                            generateShootingStars();
                            drawStarMap();
                          }
                        }}
                      >
                        <Sparkles className="h-4 w-4 mr-1" />
                        Shooting Stars
                      </FigmaButton>
                      <FigmaButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Toggle night mode with enhanced visuals
                          if (isClient) {
                            drawStarMap();
                          }
                        }}
                      >
                        <Moon className="h-4 w-4 mr-1" />
                        Enhanced View
                      </FigmaButton>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Star Map Canvas */}
          <div 
            ref={containerRef}
            className={`relative border rounded-lg overflow-hidden bg-black transition-all duration-300 ${
              isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''
            }`}
            style={{ height: isFullscreen ? '100vh' : '500px' }}
          >
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              onClick={handleCanvasClick}
              onMouseMove={handleCanvasMouseMove}
              onMouseDown={handleCanvasMouseDown}
              onMouseUp={handleCanvasMouseUp}
              onMouseLeave={handleCanvasMouseLeave}
              className="cursor-crosshair"
              style={{ width: '100%', height: '100%' }}
            />

            {/* Star Info Overlay */}
            {selectedStar && (
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border">
                <h3 className="font-semibold">{selectedStar.name}</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Magnitude: {selectedStar.magnitude.toFixed(2)}</div>
                  <div>Constellation: {selectedStar.constellation || 'Unknown'}</div>
                  <div className="flex items-center gap-2">
                    Color: 
                    <div 
                      className="w-3 h-3 rounded-full border"
                      style={{ backgroundColor: selectedStar.color }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Constellation Info */}
            <AnimatePresence>
              {hoveredConstellation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border shadow-lg"
                >
                  <h3 className="font-semibold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-yellow-500" />
                    {hoveredConstellation.name}
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {hoveredConstellation.stars.length} stars
                  </div>
                  {hoveredConstellation.mythology && (
                    <div className="text-xs mt-1 max-w-xs text-muted-foreground">
                      {hoveredConstellation.mythology}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Quick Constellation Access</Label>
            <div className="flex flex-wrap gap-2">
              <TooltipProvider>
                {constellations.slice(0, 6).map(constellation => (
                  <Tooltip key={constellation.id}>
                    <TooltipTrigger asChild>
                      <FigmaButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          zoomToConstellation(constellation.id);
                          focusOnConstellation(constellation);
                        }}
                        onMouseEnter={() => {
                          setHoveredConstellation(constellation);
                          onConstellationHover?.(constellation);
                        }}
                        onMouseLeave={() => {
                          setHoveredConstellation(null);
                          onConstellationHover?.(null);
                        }}
                      >
                        <Target className="h-3 w-3 mr-1" />
                        {constellation.name}
                      </FigmaButton>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Focus on {constellation.name}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StarMap;
