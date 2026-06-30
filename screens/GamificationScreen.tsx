import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Image, Dimensions, Animated } from 'react-native';
import { Award, Edit2, X, Lock, Check, Sparkles, HelpCircle, MapPin, Camera, Utensils } from 'lucide-react-native';
import { User as UserType } from '../types';
import { DATE_VARIETIES } from '../constants';
import { updateUserProfile } from '../services/userService';

const HERITAGE_LEVELS = [
  { id: 1, name: 'Date Seeker',        emoji: '🔍', xpRequired: 0,    color: '#60A5FA', reward: '🎒 Explorer Starter Kit',  challengeType: 'quiz',    challengeLabel: 'Quiz' },
  { id: 2, name: 'Oasis Explorer',     emoji: '🏝️', xpRequired: 100,  color: '#34D399', reward: '🎫 Oasis Explorer Badge',  challengeType: 'quiz',    challengeLabel: 'Quiz' },
  { id: 3, name: 'Desert Wanderer',    emoji: '🐪', xpRequired: 250,  color: '#FBBF24', reward: '🖼️ Desert Profile Frame',  challengeType: 'explore', challengeLabel: 'Visit' },
  { id: 4, name: 'Palm Cultivator',    emoji: '🌴', xpRequired: 500,  color: '#4ADE80', reward: '🌴 Adopt a Palm Tree',     challengeType: 'quiz',    challengeLabel: 'Quiz' },
  { id: 5, name: 'Heritage Keeper',    emoji: '📜', xpRequired: 800,  color: '#A78BFA', reward: '📜 Heritage Scroll',       challengeType: 'quiz',    challengeLabel: 'Quiz' },
  { id: 6, name: 'Souq Trader',        emoji: '🏪', xpRequired: 1200, color: '#FB923C', reward: '🏪 Souq Master Title',     challengeType: 'explore', challengeLabel: 'Visit' },
  { id: 7, name: 'Palm Guardian',      emoji: '🛡️', xpRequired: 1800, color: '#F472B6', reward: '🛡️ Guardian Crown',       challengeType: 'quiz',    challengeLabel: 'Quiz' },
  { id: 8, name: 'Tamrna Ambassador',  emoji: '🏆', xpRequired: 2500, color: '#F59E0B', reward: '🏆 Golden Ambassador',     challengeType: 'quiz',    challengeLabel: 'Quiz' },
];

const DECORATIONS = ['🌴', '✨', '🏜️', '🌙', '⭐', '🕌', '💧'];

const CHALLENGE_TYPE_ICONS: Record<string, { icon: string; bg: string; text: string }> = {
  quiz:    { icon: '❓', bg: 'bg-blue-50',   text: 'text-blue-600' },
  explore: { icon: '📍', bg: 'bg-green-50',  text: 'text-green-600' },
  taste:   { icon: '🍽️', bg: 'bg-orange-50', text: 'text-orange-600' },
  photo:   { icon: '📸', bg: 'bg-purple-50', text: 'text-purple-600' },
};

const getUserLevel = (points: number): number => {
  let lvl = 1;
  for (const l of HERITAGE_LEVELS) {
    if (points >= l.xpRequired) lvl = l.id;
  }
  return lvl;
};

// Pulsing glow for the active level
const PulseCircle: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.12, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View
        style={{
          position: 'absolute',
          width: 88,
          height: 88,
          borderRadius: 44,
          backgroundColor: color,
          opacity: 0.15,
          transform: [{ scale: pulseAnim }],
        }}
      />
      {children}
    </View>
  );
};

interface GamificationScreenProps {
  user: UserType;
  setUser: React.Dispatch<React.SetStateAction<UserType>>;
  onBack?: () => void;
  onLevelPress?: (levelId: number) => void;
}

const GamificationScreen: React.FC<GamificationScreenProps> = ({ user, setUser, onLevelPress }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(user.username);
  const screenWidth = Dimensions.get('window').width;

  const completedLevels = useMemo(() => user.completedLevels || [], [user.completedLevels]);
  
  // Current level = first uncompleted level
  const currentLevel = useMemo(() => {
    for (const l of HERITAGE_LEVELS) {
      if (!completedLevels.includes(l.id)) return l.id;
    }
    return HERITAGE_LEVELS.length; // all completed
  }, [completedLevels]);

  const currentLevelData = useMemo(() => 
    HERITAGE_LEVELS.find(l => l.id === currentLevel) || HERITAGE_LEVELS[HERITAGE_LEVELS.length - 1], 
  [currentLevel]);

  const nextLevelData = useMemo(() => 
    HERITAGE_LEVELS.find(l => l.id === currentLevel + 1), 
  [currentLevel]);

  const progressPercent = useMemo(() => 
    (completedLevels.length / HERITAGE_LEVELS.length) * 100, 
  [completedLevels.length]);

  const handleSaveName = async () => {
    if (user.uid) {
      await updateUserProfile(user.uid, { username: tempName });
    }
    setUser({ ...user, username: tempName });
    setIsEditing(false);
  };

  const handleLevelPress = (levelId: number) => {
    if (onLevelPress) {
      onLevelPress(levelId);
    }
  };

  return (
    <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100 }}>
      {/* Edit Profile Modal */}
      <Modal visible={isEditing} transparent animationType="fade">
        <View className="flex-1 bg-black/60 justify-center items-center px-6">
          <View className="bg-[#F5F2E8] w-full p-6 rounded-[32px] shadow-2xl border-4 border-white">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold text-[#3E2723]">Edit Your Profile</Text>
              <TouchableOpacity onPress={() => setIsEditing(false)} className="bg-white p-2 rounded-full shadow-sm">
                <X size={20} color="#3E2723" />
              </TouchableOpacity>
            </View>
            <Text className="text-sm font-bold text-[#8D6E63] mb-2 uppercase tracking-wider">Your Explorer Name</Text>
            <TextInput 
              value={tempName}
              onChangeText={setTempName}
              placeholder="e.g. Desert Nomad"
              placeholderTextColor="#9ca3af"
              className="bg-white w-full h-14 rounded-2xl px-4 font-bold text-[#3E2723] shadow-sm mb-6 border border-[#B2533E]/10"
              autoFocus
            />
            <TouchableOpacity 
              onPress={handleSaveName}
              className="w-full bg-[#B2533E] h-14 rounded-2xl items-center justify-center shadow-md"
            >
              <Text className="text-white font-bold text-lg">Save Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Profile Header */}
      <TouchableOpacity 
        onPress={() => {
          setTempName(user.username);
          setIsEditing(true);
        }}
        activeOpacity={0.8}
        className="bg-[#B2533E] rounded-[32px] p-8 mb-6 relative overflow-hidden shadow-xl"
      >
        <View className="absolute top-0 right-0 p-4 opacity-20">
          <Sparkles size={80} color="#FFFFFF" />
        </View>
        <View className="flex-row items-center gap-6 relative z-10">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-start shadow-inner border-4 border-[#FCE09B] overflow-hidden pt-2">
            {user.avatarType ? (
              <Image 
                source={DATE_VARIETIES.find(d => d.id === user.avatarType)?.avatarChar.image}
                style={{ width: '125%', height: '125%' }}
                resizeMode="contain"
              />
            ) : (
              <Text className="text-4xl">👤</Text>
            )}
          </View>
          <View className="flex-1">
            <View className="flex-row items-center gap-3">
              <Text className="text-2xl font-bold text-white">{user.username || 'Traveler'}</Text>
              <Edit2 size={16} color="#FFFFFF" opacity={0.6} />
            </View>
            <Text className="text-white/80 text-xs font-black uppercase tracking-widest mt-1">
              {DATE_VARIETIES.find(d => d.id === user.avatarType)?.avatarChar.title || 'Date Seeker'}
            </Text>
            <View className="mt-4 flex-row gap-2">
              <View className="bg-white/20 px-3 py-1 rounded-full">
                <Text className="text-[10px] font-bold text-white">Level {user.level}</Text>
              </View>
              <View className="bg-white/20 px-3 py-1 rounded-full">
                <Text className="text-[10px] font-bold text-white">{user.points} XP</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {/* XP Progress Bar */}
      <View className="bg-white rounded-[20px] shadow-sm border border-[#B2533E]/5 mb-8" style={{ padding: 20 }}>
        <View className="flex-row justify-between items-center mb-3">
          <Text className="font-bold text-[#3E2723] text-sm">{currentLevelData.emoji} {currentLevelData.name}</Text>
          <Text className="text-xs font-bold text-[#B2533E]">
            {completedLevels.length >= HERITAGE_LEVELS.length
              ? `${user.points} XP ✨ ALL COMPLETE`
              : `${completedLevels.length} / ${HERITAGE_LEVELS.length} Levels`}
          </Text>
        </View>
        <View className="w-full h-4 bg-[#F5F2E8] rounded-full overflow-hidden">
          <View 
            className="h-full rounded-full"
            style={{ width: `${progressPercent}%`, backgroundColor: currentLevelData.color }}
          />
        </View>
        {nextLevelData && (
          <Text className="text-[10px] text-[#8D6E63] mt-2 text-center font-bold uppercase tracking-widest">
            Complete Level {currentLevel} to unlock {nextLevelData.name}
          </Text>
        )}
      </View>

      {/* Heritage Trail Title */}
      <View className="items-center mb-2">
        <Text className="text-xl font-bold text-[#3E2723] uppercase tracking-[4px]">Heritage Trail</Text>
        <Text className="text-[11px] text-[#8D6E63] mt-1 font-bold tracking-wider">Tap a level to begin its challenge</Text>
      </View>

      {/* Legend */}
      <View className="flex-row justify-center gap-4 mb-6 flex-wrap">
        {Object.entries(CHALLENGE_TYPE_ICONS).map(([type, info]) => (
          <View key={type} className="flex-row items-center gap-1">
            <Text className="text-xs">{info.icon}</Text>
            <Text className="text-[9px] font-bold text-[#8D6E63] uppercase">{type}</Text>
          </View>
        ))}
      </View>

      {/* Journey Path */}
      <View className="relative flex-col items-center pb-6">
        {/* Center line (behind nodes) */}
        <View className="absolute left-1/2 top-0 bottom-0 w-1 bg-[#B2533E]/10 rounded-full" style={{ marginLeft: -2 }} />

        {HERITAGE_LEVELS.map((level, idx) => {
          const isCompleted = completedLevels.includes(level.id);
          const isActive = currentLevel === level.id;
          const isLocked = !isCompleted && !isActive;
          const isOffset = idx % 2 !== 0;
          const isTappable = isCompleted || isActive;
          const challengeInfo = CHALLENGE_TYPE_ICONS[level.challengeType] || CHALLENGE_TYPE_ICONS.quiz;

          const circleNode = (
            <View 
              className={`w-20 h-20 rounded-full items-center justify-center border-4 shadow-lg ${
                isCompleted 
                  ? 'border-white' 
                  : isActive 
                    ? 'bg-white border-[#B2533E]' 
                    : 'bg-gray-100 border-gray-200'
              }`}
              style={isCompleted ? { backgroundColor: level.color } : isActive ? { borderWidth: 4, borderColor: level.color } : {}}
            >
              {isCompleted ? (
                <Check size={28} color="#FFFFFF" strokeWidth={3} />
              ) : isLocked ? (
                <Lock size={22} color="#CBCBCB" />
              ) : (
                <Text className="text-3xl">{level.emoji}</Text>
              )}
            </View>
          );

          return (
            <View key={level.id} className="w-full mb-2">
              {/* Decorative element between nodes */}
              {idx > 0 && (
                <View className="items-center mb-2">
                  <Text className="text-lg opacity-30">{DECORATIONS[idx % DECORATIONS.length]}</Text>
                </View>
              )}

              {/* Node Row */}
              <View 
                className="flex-col items-center w-full"
                style={{ transform: [{ translateX: isOffset ? 50 : -50 }] }}
              >
                {/* Tappable Level Circle */}
                {isTappable ? (
                  <TouchableOpacity
                    onPress={() => handleLevelPress(level.id)}
                    activeOpacity={0.7}
                  >
                    {isActive ? (
                      <PulseCircle color={level.color}>
                        {circleNode}
                      </PulseCircle>
                    ) : (
                      circleNode
                    )}
                  </TouchableOpacity>
                ) : (
                  circleNode
                )}

                {/* Level Name */}
                <Text className={`mt-2 font-bold text-sm text-center ${
                  isCompleted ? 'text-[#3E2723]' : isActive ? 'text-[#B2533E]' : 'text-gray-400'
                }`}>
                  {level.name}
                </Text>

                {/* Challenge Type Badge */}
                <View className={`mt-1 flex-row items-center gap-1 px-2.5 py-0.5 rounded-full ${
                  isLocked ? 'bg-gray-100' : challengeInfo.bg
                }`}>
                  <Text className="text-[10px]">{challengeInfo.icon}</Text>
                  <Text className={`text-[9px] font-black uppercase tracking-wider ${
                    isLocked ? 'text-gray-400' : challengeInfo.text
                  }`}>
                    {level.challengeLabel}
                  </Text>
                </View>

                {/* Active Badge */}
                {isActive && (
                  <TouchableOpacity 
                    onPress={() => handleLevelPress(level.id)}
                    activeOpacity={0.8}
                    className="mt-1.5 bg-[#B2533E] px-4 py-1.5 rounded-full shadow-md flex-row items-center gap-1.5"
                  >
                    <Sparkles size={10} color="#FCE09B" />
                    <Text className="text-white text-[9px] font-black uppercase tracking-[2px]">Tap to Play</Text>
                  </TouchableOpacity>
                )}

                {/* Reward Preview */}
                {!isCompleted && !isActive && (
                  <View className={`mt-1.5 px-3 py-1 rounded-full bg-gray-100`}>
                    <Text className="text-[9px] font-bold text-gray-400">
                      {isLocked ? `🔒 Complete previous levels` : level.reward}
                    </Text>
                  </View>
                )}

                {/* Active Reward */}
                {isActive && (
                  <View className="mt-1 px-3 py-1 rounded-full bg-[#FCE09B]/40">
                    <Text className="text-[9px] font-bold text-[#8D6E63]">
                      {level.reward}
                    </Text>
                  </View>
                )}

                {/* Completed Reward */}
                {isCompleted && (
                  <View className="mt-1.5 bg-green-50 px-3 py-1 rounded-full">
                    <Text className="text-[9px] font-bold text-green-600">✅ {level.reward}</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </View>

      {/* Bottom CTA */}
      <View className="bg-white rounded-[24px] border-2 border-dashed border-[#B2533E]/20 items-center" style={{ padding: 24 }}>
        <Text className="text-lg font-bold text-[#3E2723] mb-2 text-center">🌴 Continue Your Heritage Journey</Text>
        <Text className="text-xs text-[#8D6E63] text-center leading-5">
          Tap any unlocked level to start its challenge! Complete quizzes, visit farms, and explore heritage sites to earn XP.
        </Text>
      </View>
    </ScrollView>
  );
};

export default GamificationScreen;
