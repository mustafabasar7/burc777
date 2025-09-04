/**
 * UserProfile Component - User profile management interface
 */

"use client";

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useUserProfile } from '@/hooks';
import type { UserProfile as UserProfileType, ZodiacSign } from '@/types';

interface UserProfileProps {
  userId?: string;
  className?: string;
  onProfileUpdate?: (profile: UserProfileType) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  userId,
  className = '',
  onProfileUpdate
}) => {
  const {
    userProfile,
    userAge,
    loading,
    error,
    updateUserProfile,
    updatePreferences,
    updateNotifications,
    deleteUserProfile,
    getZodiacCompatibility
  } = useUserProfile(userId);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserProfileType>>({});
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [compatibilitySign, setCompatibilitySign] = useState<ZodiacSign>('aries');
  const [showHoroscope, setShowHoroscope] = useState(false);
  const [dailyHoroscope, setDailyHoroscope] = useState<string>('');

  // Initialize edit form when editing starts
  const startEditing = useCallback(() => {
    if (userProfile) {
      setEditForm({
        name: userProfile.name,
        birthDate: userProfile.birthDate,
        birthTime: userProfile.birthTime,
        birthLocation: userProfile.birthLocation
      });
      setIsEditing(true);
    }
  }, [userProfile]);

  // Handle form submission
  const handleSaveProfile = useCallback(async () => {
    try {
      await updateUserProfile(editForm);
      setIsEditing(false);
      onProfileUpdate?.(userProfile!);
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  }, [editForm, updateUserProfile, userProfile, onProfileUpdate]);

  // Handle preference updates
  const handleThemeChange = useCallback(async (theme: 'light' | 'dark' | 'auto') => {
    if (!userProfile) return;
    await updatePreferences({ theme });
  }, [userProfile, updatePreferences]);

  const handleLanguageChange = useCallback(async (language: 'tr' | 'en') => {
    if (!userProfile) return;
    await updatePreferences({ language });
  }, [userProfile, updatePreferences]);

  const handleNotificationToggle = useCallback(async (notifications: boolean) => {
    if (!userProfile) return;
    await updateNotifications(notifications);
  }, [userProfile, updateNotifications]);

  // Handle profile deletion
  const handleDeleteProfile = useCallback(async () => {
    try {
      await deleteUserProfile();
      setShowDeleteDialog(false);
    } catch (err) {
      console.error('Failed to delete profile:', err);
    }
  }, [deleteUserProfile]);

  // Generate daily horoscope
  const generateDailyHoroscope = useCallback(async () => {
    if (!userProfile) return;

    const horoscopes: Record<string, string[]> = {
      'aries': [
        "Today brings new opportunities for leadership. Your natural confidence will guide you to success.",
        "Energy is high today - perfect for starting new projects. Trust your instincts.",
        "Mars influences bring courage. Take calculated risks and embrace adventure."
      ],
      'taurus': [
        "Stability and patience will serve you well today. Focus on long-term goals.",
        "Venus brings harmony to relationships. A good day for romance and creativity.",
        "Material matters look promising. Your practical approach yields results."
      ],
      'gemini': [
        "Communication is key today. Your wit and charm open new doors.",
        "Curiosity leads to interesting discoveries. Stay open to learning.",
        "Social connections bring unexpected opportunities. Network actively."
      ],
      'cancer': [
        "Emotional intuition guides you well. Trust your feelings about people.",
        "Home and family matters take center stage. Nurture your relationships.",
        "The Moon's influence brings clarity to personal matters."
      ],
      'leo': [
        "Your natural magnetism attracts positive attention. Shine bright today.",
        "Creative projects flourish under today's stellar influence.",
        "Leadership opportunities present themselves. Step into the spotlight."
      ],
      'virgo': [
        "Attention to detail pays off handsomely. Your methodical approach succeeds.",
        "Health and wellness take priority. Listen to your body's needs.",
        "Organization and planning set the stage for future success."
      ],
      'libra': [
        "Balance and harmony guide your decisions. Seek the middle ground.",
        "Relationships benefit from your diplomatic touch.",
        "Aesthetic beauty inspires your creative side today."
      ],
      'scorpio': [
        "Deep insights emerge from quiet reflection. Trust your inner wisdom.",
        "Transformation begins with small changes. Embrace evolution.",
        "Mysterious opportunities reveal themselves to the observant."
      ],
      'sagittarius': [
        "Adventure calls to your free spirit. Expand your horizons.",
        "Philosophical discussions lead to new understanding.",
        "Travel or learning opportunities present themselves."
      ],
      'capricorn': [
        "Disciplined effort brings tangible rewards. Stay focused on goals.",
        "Authority and responsibility align with your natural talents.",
        "Mountain-climbing persistence overcomes all obstacles."
      ],
      'aquarius': [
        "Innovation and originality set you apart. Think outside the box.",
        "Group efforts benefit from your unique perspective.",
        "Technology or humanitarian causes capture your interest."
      ],
      'pisces': [
        "Intuitive insights flow freely today. Trust your psychic abilities.",
        "Artistic expression channels deep emotions beautifully.",
        "Compassion and empathy guide your interactions with others."
      ]
    };

    const todayIndex = new Date().getDate() % 3;
    const messages = horoscopes[userProfile.zodiacSign] || horoscopes['aries'];
    setDailyHoroscope(messages[todayIndex]);
    setShowHoroscope(true);
  }, [userProfile]);

  const zodiacSigns: ZodiacSign[] = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
  ];

  if (loading) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading profile...</div>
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

  if (!userProfile) {
    return (
      <Card className={className}>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">No profile found</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={className}>
      <Card className="border-emerald-500/20 bg-card/95 backdrop-blur-sm shadow-lg shadow-emerald-500/10">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="text-lg">
                  {userProfile.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold">{userProfile.name}</h2>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {userProfile.zodiacSign.charAt(0).toUpperCase() + userProfile.zodiacSign.slice(1)}
                  </Badge>
                  {userAge && (
                    <Badge variant="outline">
                      {userAge} years old
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <Button 
              onClick={startEditing} 
              variant="outline"
              disabled={isEditing}
            >
              Edit Profile
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="birth">Birth Data</TabsTrigger>
              <TabsTrigger value="horoscope">Daily</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-4">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={editForm.name || ''}
                      onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Birth Date</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={editForm.birthDate?.toISOString().split('T')[0] || ''}
                      onChange={(e) => setEditForm(prev => ({ 
                        ...prev, 
                        birthDate: new Date(e.target.value) 
                      }))}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveProfile}>
                      Save Changes
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Full Name</Label>
                    <p className="text-lg">{userProfile.name}</p>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm text-muted-foreground">Zodiac Sign</Label>
                    <p className="text-lg capitalize">{userProfile.zodiacSign}</p>
                  </div>

                  <div>
                    <Label className="text-sm text-muted-foreground">Age</Label>
                    <p className="text-lg">{userAge || 'Unknown'} years old</p>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="birth" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Birth Date</Label>
                  <p className="text-lg">
                    {userProfile.birthDate.toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <Label className="text-sm text-muted-foreground">Birth Time</Label>
                  <p className="text-lg">{userProfile.birthTime}</p>
                </div>

                <div className="md:col-span-2">
                  <Label className="text-sm text-muted-foreground">Birth Location</Label>
                  <p className="text-lg">
                    {userProfile.birthLocation.city}, {userProfile.birthLocation.country}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {userProfile.birthLocation.latitude.toFixed(4)}°N, {Math.abs(userProfile.birthLocation.longitude).toFixed(4)}°{userProfile.birthLocation.longitude >= 0 ? 'E' : 'W'}
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="horoscope" className="space-y-4">
              <div className="text-center space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Daily Horoscope for {userProfile.zodiacSign.charAt(0).toUpperCase() + userProfile.zodiacSign.slice(1)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>

                {!showHoroscope ? (
                  <Button onClick={generateDailyHoroscope} className="w-full">
                    Get Today&apos;s Horoscope
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border">
                      <div className="text-lg leading-relaxed">
                        {dailyHoroscope}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">Lucky Color</div>
                        <div className="font-medium">Purple</div>
                        <div className="w-6 h-6 bg-purple-500 rounded-full mx-auto mt-1"></div>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">Lucky Number</div>
                        <div className="font-medium text-xl">{Math.floor(Math.random() * 9) + 1}</div>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">Mood</div>
                        <div className="font-medium">Optimistic</div>
                        <div className="text-2xl mt-1">😊</div>
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      onClick={() => setShowHoroscope(false)}
                      className="w-full"
                    >
                      Get New Reading
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="preferences" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Theme</Label>
                  <Select
                    value={userProfile.preferences.theme}
                    onValueChange={handleThemeChange}
                  >
                    <SelectTrigger className="w-full mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-base font-medium">Language</Label>
                  <Select
                    value={userProfile.preferences.language}
                    onValueChange={handleLanguageChange}
                  >
                    <SelectTrigger className="w-full mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="tr">Türkçe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive daily horoscope and astronomy updates
                    </p>
                  </div>
                  <Switch
                    checked={userProfile.preferences.notifications}
                    onCheckedChange={handleNotificationToggle}
                  />
                </div>

                <Separator />

                <div className="pt-4">
                  <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                    <DialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        Delete Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Delete Profile</DialogTitle>
                        <DialogDescription>
                          Are you sure you want to delete your profile? This action cannot be undone.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button 
                          variant="outline" 
                          onClick={() => setShowDeleteDialog(false)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          variant="destructive" 
                          onClick={handleDeleteProfile}
                        >
                          Delete
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="compatibility" className="space-y-4">
              <div>
                <Label className="text-base font-medium">Check Compatibility</Label>
                <p className="text-sm text-muted-foreground mb-3">
                  See how compatible you are with other zodiac signs
                </p>
                
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Label htmlFor="compatibilitySign">Select Sign</Label>
                    <Select
                      value={compatibilitySign}
                      onValueChange={(value) => setCompatibilitySign(value as ZodiacSign)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {zodiacSigns.map(sign => (
                          <SelectItem key={sign} value={sign}>
                            {sign.charAt(0).toUpperCase() + sign.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">
                          {userProfile.zodiacSign.charAt(0).toUpperCase() + userProfile.zodiacSign.slice(1)} + {compatibilitySign.charAt(0).toUpperCase() + compatibilitySign.slice(1)}
                        </h3>
                        <p className="text-sm text-muted-foreground">Compatibility Score</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {getZodiacCompatibility(compatibilitySign)}/10
                        </div>
                        <Badge 
                          variant={
                            (getZodiacCompatibility(compatibilitySign) || 0) >= 8 ? 'default' :
                            (getZodiacCompatibility(compatibilitySign) || 0) >= 6 ? 'secondary' : 'outline'
                          }
                        >
                          {(getZodiacCompatibility(compatibilitySign) || 0) >= 8 ? 'Excellent' :
                           (getZodiacCompatibility(compatibilitySign) || 0) >= 6 ? 'Good' : 'Average'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;
