/**
 * Gamification Components - Achievement and progress tracking
 */

"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useGameification } from '@/hooks';
import type { Achievement, UserStats } from '@/types';

interface GameificationPanelProps {
  userId?: string;
  className?: string;
  onAchievementClick?: (achievement: Achievement) => void;
  compact?: boolean;
}

interface AchievementCardProps {
  achievement: Achievement;
  onClick?: () => void;
}

interface StatsOverviewProps {
  userStats: UserStats;
  className?: string;
}

// Individual Achievement Card Component
export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onClick
}) => {
  const isUnlocked = achievement.unlockedAt !== undefined;
  const progress = achievement.progress;

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'legendary': return 'bg-gradient-to-r from-yellow-400 to-orange-500';
      case 'epic': return 'bg-gradient-to-r from-purple-400 to-pink-500';
      case 'rare': return 'bg-gradient-to-r from-blue-400 to-cyan-500';
      default: return 'bg-gradient-to-r from-gray-400 to-gray-500';
    }
  };

  const getCategoryIcon = (category: Achievement['category']) => {
    switch (category) {
      case 'exploration': return '🔭';
      case 'knowledge': return '📚';
      case 'streak': return '🔥';
      case 'special': return '⭐';
      default: return '🏆';
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Card 
            className={`cursor-pointer transition-all hover:scale-105 border-purple-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 ${
              isUnlocked ? 'bg-card' : 'bg-muted/50 opacity-75'
            }`}
            onClick={onClick}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${getRarityColor(achievement.rarity)}`}>
                  {achievement.icon || getCategoryIcon(achievement.category)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-medium text-sm ${isUnlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {achievement.title}
                    </h3>
                    <Badge 
                      variant={isUnlocked ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {achievement.rarity}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {achievement.description}
                  </p>
                  
                  {progress && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">
                          {progress.current}/{progress.total}
                        </span>
                      </div>
                      <Progress 
                        value={(progress.current / progress.total) * 100} 
                        className="h-2"
                      />
                    </div>
                  )}
                  
                  {isUnlocked && achievement.unlockedAt && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Unlocked {achievement.unlockedAt.toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TooltipTrigger>
        <TooltipContent>
          <div className="space-y-1">
            <p className="font-medium">{achievement.title}</p>
            <p className="text-sm">{achievement.description}</p>
            {progress && (
              <p className="text-sm text-muted-foreground">
                Progress: {progress.current}/{progress.total}
              </p>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Stats Overview Component
export const StatsOverview: React.FC<StatsOverviewProps> = ({
  userStats,
  className = ''
}) => {
  const experiencePercentage = (userStats.experience / userStats.experienceToNext) * 100;

  return (
    <Card className={`${className} border-cyan-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-cyan-500/10`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Your Progress</span>
          <Badge variant="outline" className="text-lg px-3 py-1">
            Level {userStats.level}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Experience Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Experience</span>
            <span className="font-medium">
              {userStats.experience} / {userStats.experienceToNext} XP
            </span>
          </div>
          <Progress value={experiencePercentage} className="h-3" />
          <p className="text-xs text-muted-foreground text-center">
            {userStats.experienceToNext - userStats.experience} XP to next level
          </p>
        </div>

        <Separator />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {userStats.totalStarsViewed}
            </div>
            <div className="text-sm text-muted-foreground">Stars Viewed</div>
          </div>
          
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {userStats.totalConstellationsDiscovered}
            </div>
            <div className="text-sm text-muted-foreground">Constellations</div>
          </div>
          
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {userStats.dailyStreak}
            </div>
            <div className="text-sm text-muted-foreground">Daily Streak</div>
          </div>
          
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {userStats.longestStreak}
            </div>
            <div className="text-sm text-muted-foreground">Best Streak</div>
          </div>
        </div>

        {/* Achievement Summary */}
        <div className="text-center p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border">
          <div className="text-xl font-bold text-yellow-700 dark:text-yellow-400">
            {userStats.achievements.length}
          </div>
          <div className="text-sm text-muted-foreground">Achievements Unlocked</div>
        </div>
      </CardContent>
    </Card>
  );
};

// Main Gamification Panel Component
export const GameificationPanel: React.FC<GameificationPanelProps> = ({
  userId,
  className = '',
  onAchievementClick,
  compact = false
}) => {
  const {
    userStats,
    availableAchievements,
    loading,
    error,
    getAchievementProgress
  } = useGameification(userId);

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading achievements...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-destructive">Error: {error}</div>
        </CardContent>
      </Card>
    );
  }

  // Get all achievements with current progress
  const allAchievements = availableAchievements.map(achievement => {
    const userAchievement = userStats.achievements.find(a => a.id === achievement.id);
    if (userAchievement) {
      return userAchievement;
    }
    
    // Get current progress for locked achievements
    const progress = getAchievementProgress(achievement.id);
    return progress || achievement;
  });

  // Categorize achievements
  const categorizedAchievements = allAchievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = [];
    }
    acc[achievement.category].push(achievement);
    return acc;
  }, {} as Record<string, Achievement[]>);

  const unlockedAchievements = allAchievements.filter(a => a.unlockedAt);
  const lockedAchievements = allAchievements.filter(a => !a.unlockedAt);

  // Compact view for dashboard
  if (compact) {
    return (
      <div className={className}>
        <div className="space-y-4">
          {/* Compact Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="text-xl font-bold text-blue-600">
                {userStats.level}
              </div>
              <div className="text-xs text-muted-foreground">Level</div>
            </div>
            
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <div className="text-xl font-bold text-yellow-600">
                {unlockedAchievements.length}
              </div>
              <div className="text-xs text-muted-foreground">Achievements</div>
            </div>
          </div>

          {/* Experience Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Experience</span>
              <span className="font-medium">
                {userStats.experience} / {userStats.experienceToNext} XP
              </span>
            </div>
            <Progress value={(userStats.experience / userStats.experienceToNext) * 100} className="h-2" />
          </div>

          {/* Recent Achievements */}
          {unlockedAchievements.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Recent Achievement</h4>
              <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg border">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{unlockedAchievements[0].icon}</span>
                  <div>
                    <div className="font-medium text-sm">{unlockedAchievements[0].title}</div>
                    <div className="text-xs text-muted-foreground">{unlockedAchievements[0].description}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Overview */}
        <div className="lg:col-span-1">
          <StatsOverview userStats={userStats} />
        </div>

        {/* Achievements */}
        <div className="lg:col-span-2">
          <Card className="border-violet-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-violet-500/10">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Achievements</span>
                <div className="flex gap-2">
                  <Badge variant="default">
                    {unlockedAchievements.length} Unlocked
                  </Badge>
                  <Badge variant="outline">
                    {lockedAchievements.length} Locked
                  </Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-6">
                  {Object.entries(categorizedAchievements).map(([category, achievements]) => (
                    <div key={category}>
                      <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-3">
                        {category}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {achievements.map(achievement => (
                          <AchievementCard
                            key={achievement.id}
                            achievement={achievement}
                            onClick={() => onAchievementClick?.(achievement)}
                          />
                        ))}
                      </div>
                      {category !== Object.keys(categorizedAchievements)[Object.keys(categorizedAchievements).length - 1] && (
                        <Separator className="mt-6" />
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GameificationPanel;
