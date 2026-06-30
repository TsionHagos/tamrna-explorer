import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image } from 'react-native';
import { ChevronLeft, Globe, Moon, Volume2, Shield, LogOut, Sparkles, HelpCircle } from 'lucide-react-native';
import { User as UserType, Screen, DateSpecies } from '../types';
import { DATE_VARIETIES } from '../constants';
import { updateUserProfile } from '../services/userService';
import { GoogleGenAI, Modality } from "@google/genai";
import * as Speech from 'expo-speech';
import { t } from '../utils/i18n';

interface SettingsScreenProps {
  user: UserType;
  setUser: React.Dispatch<React.SetStateAction<UserType>>;
  onLogout: () => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onSubscription?: () => void;
  onSupport?: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ user, setUser, onLogout, onBack, onPrivacy, onSubscription, onSupport }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const userDate = user.avatarType ? DATE_VARIETIES.find(d => d.id === user.avatarType) : null;
  const displayName = user.isAuthenticated ? (user.username || user.email || 'Explorer') : 'Anonymous';
  const displayTitle = userDate ? userDate.avatarChar.title : 'Heritage Traveler';
  const lang = user.language || 'EN';
  const isRTL = lang === 'AR';

  const getThemeBg = () => {
    switch(user.theme) {
      case 'Dark': return 'bg-[#121212]';
      case 'Sepia': return 'bg-[#F4ECD8]';
      default: return 'bg-[#F5F2E8]';
    }
  };

  const getTextColor = () => {
    return user.theme === 'Dark' ? 'text-white' : 'text-[#3E2723]';
  };

  const getCardBg = () => {
    switch(user.theme) {
      case 'Dark': return 'bg-[#1E1E1E] border-[#3E2723]/30';
      case 'Sepia': return 'bg-[#FFF9EA] border-[#D4A373]/30';
      default: return 'bg-white border-[#B2533E]/5';
    }
  };
  const displayEmoji = userDate ? userDate.avatarChar.emoji : '👤';

  const handleReadAloud = async () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      return;
    }
    
    setIsSpeaking(true);
    const textToSpeak = `Welcome to Tamrna. Our mission is to preserve the rich heritage of UAE date cultivation. You are currently recognized as ${displayTitle}, reflecting your connection to our land.`;
    
    Speech.speak(textToSpeak, {
      language: 'en-US',
      pitch: 1,
      rate: 0.9,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false)
    });
  };

  const performLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      onLogout();
    }, 600);
  };

  return (
    <ScrollView className={`px-6 py-6 ${isLoggingOut ? 'opacity-50 scale-95' : ''}`} contentContainerStyle={{ paddingBottom: 100 }}>
      <View className="flex-row items-center gap-4 mb-8">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <View>
          <Text className="text-2xl font-bold text-[#3E2723]">Settings</Text>
          <Text className="text-sm text-[#8D6E63]">Preferences & Account</Text>
        </View>
      </View>

      {/* Profile Section */}
      <View className="bg-[#B2533E] rounded-[32px] p-8 mb-10 relative overflow-hidden shadow-xl">
        <View className="absolute top-0 right-0 p-4 opacity-20">
          <Sparkles size={80} color="#FFFFFF" />
        </View>
        <View className="flex-row items-center gap-6 relative z-10">
          <View className="w-20 h-20 bg-white rounded-full items-center justify-start shadow-inner border-4 border-[#FCE09B] overflow-hidden pt-2">
            {userDate?.avatarChar.image ? (
              <Image 
                source={userDate.avatarChar.image}
                style={{ width: '125%', height: '125%' }}
                resizeMode="contain"
              />
            ) : (
              <Text className="text-4xl">{displayEmoji}</Text>
            )}
          </View>
          <View>
            <Text className="text-2xl font-bold text-white">{displayName}</Text>
            <Text className="text-white/80 text-xs font-black uppercase tracking-widest mt-1">{displayTitle}</Text>
            <View className="mt-6 flex-row gap-2">
              <View className="bg-white/20 px-3 py-1 rounded-full">
                <Text className="text-[10px] font-bold text-white">Level {user.level}</Text>
              </View>
              <View className="bg-white/20 px-3 py-1 rounded-full">
                <Text className="text-[10px] font-bold text-white">{user.points} XP</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View className="flex-col gap-4">
        {/* Premium Upgrade Button */}
        <TouchableOpacity 
          activeOpacity={0.9}
          onPress={onSubscription}
          className="bg-white p-5 rounded-2xl shadow-sm border border-[#D4A373]/30 flex-row justify-between items-center overflow-hidden relative"
        >
          <View className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/10 rounded-bl-full -mr-10 -mt-10" />
          <View className="flex-row items-center gap-4 z-10">
            <View className="p-3 bg-[#3E2723] rounded-xl shadow-sm">
              <Sparkles size={20} color="#D4A373" />
            </View>
            <View>
              <Text className="font-extrabold text-lg text-[#3E2723]">Tamrna Premium</Text>
              <Text className="text-xs font-bold text-[#8D6E63] mt-1">
                {user.isPremium ? "Active Subscription" : "Unlock Gourmet Recipes"}
              </Text>
            </View>
          </View>
          <View className="bg-[#FCE09B]/20 p-2 rounded-lg z-10">
            <ChevronLeft size={16} color="#B2533E" style={{ transform: [{ rotate: '180deg' }] }} />
          </View>
        </TouchableOpacity>

        {/* Language Selection */}
        <View className={`${getCardBg()} p-5 rounded-2xl shadow-sm border flex-row justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
          <View className={`flex-row items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className="p-2 bg-blue-50 rounded-lg">
              <Globe size={18} color="#2563eb" />
            </View>
            <Text className={`font-bold ${getTextColor()}`}>{t('language', lang)}</Text>
          </View>
          <View className="flex-row gap-2">
            {['EN', 'AR'].map(langOption => (
              <TouchableOpacity 
                key={langOption}
                onPress={async () => {
                  setUser({...user, language: langOption as any});
                  if (user.uid) await updateUserProfile(user.uid, { language: langOption as any });
                }}
                className={`px-3 py-1 rounded-lg shadow-sm ${user.language === langOption ? 'bg-[#B2533E]' : 'bg-gray-100'}`}
              >
                <Text className={`text-xs font-bold ${user.language === langOption ? 'text-white' : 'text-gray-500'}`}>{langOption}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Theme Selection */}
        <View className={`${getCardBg()} p-5 rounded-2xl shadow-sm border flex-row justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
          <View className={`flex-row items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className="p-2 bg-purple-50 rounded-lg">
              <Moon size={18} color="#9333ea" />
            </View>
            <Text className={`font-bold ${getTextColor()}`}>{t('theme', lang)}</Text>
          </View>
          <View className={`flex-row gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {['Light', 'Sepia', 'Dark'].map(themeOption => (
              <TouchableOpacity 
                key={themeOption}
                onPress={async () => {
                  setUser({...user, theme: themeOption as any});
                  if (user.uid) await updateUserProfile(user.uid, { theme: themeOption as any });
                }}
                className={`px-3 py-1 rounded-lg shadow-sm ${user.theme === themeOption ? 'bg-[#B2533E]' : (user.theme === 'Dark' ? 'bg-[#2A2A2A]' : 'bg-gray-100')}`}
              >
                <Text className={`text-xs font-bold ${user.theme === themeOption ? 'text-white' : (user.theme === 'Dark' ? 'text-gray-300' : 'text-gray-500')}`}>
                  {t(themeOption.toLowerCase() as any, lang)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Read Aloud Section */}
        <TouchableOpacity 
          onPress={handleReadAloud}
          disabled={isSpeaking}
          className={`w-full ${getCardBg()} p-5 rounded-2xl shadow-sm border flex-row justify-between items-center ${isSpeaking ? 'opacity-50' : ''} ${isRTL ? 'flex-row-reverse' : ''}`}
        >
          <View className={`flex-row items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className={`p-2 rounded-lg ${isSpeaking ? 'bg-orange-600' : 'bg-orange-50'}`}>
              <Volume2 size={18} color={isSpeaking ? "#FFFFFF" : "#ea580c"} />
            </View>
            <View className={`flex-col ${isRTL ? 'items-end' : 'items-start'}`}>
              <Text className={`font-bold ${getTextColor()}`}>Heritage Narration</Text>
              <Text className="text-[10px] text-[#8D6E63] font-bold uppercase tracking-widest">Text-to-Speech AI</Text>
            </View>
          </View>
          <Text className="text-xs font-black text-[#B2533E] uppercase tracking-widest">{isSpeaking ? 'Speaking...' : 'Listen'}</Text>
        </TouchableOpacity>

        {/* Privacy & Terms */}
        <TouchableOpacity onPress={onPrivacy} className={`${getCardBg()} p-5 rounded-2xl shadow-sm border flex-row justify-between items-center mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <View className={`flex-row items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className="p-2 bg-green-50 rounded-lg">
              <Shield size={18} color="#16a34a" />
            </View>
            <Text className={`font-bold ${getTextColor()}`}>{t('privacy', lang)}</Text>
          </View>
          <View>
            <ChevronLeft size={18} color="#8D6E63" style={{ transform: [{ rotate: '180deg' }] }} />
          </View>
        </TouchableOpacity>

        {/* Support & FAQs */}
        <TouchableOpacity onPress={onSupport} className={`${getCardBg()} p-5 rounded-2xl shadow-sm border flex-row justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
          <View className={`flex-row items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className="p-2 bg-blue-50 rounded-lg">
              <HelpCircle size={18} color="#2563eb" />
            </View>
            <Text className={`font-bold ${getTextColor()}`}>{t('support', lang)}</Text>
          </View>
          <View>
            <ChevronLeft size={18} color="#8D6E63" style={{ transform: [{ rotate: '180deg' }] }} />
          </View>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity 
          onPress={performLogout}
          disabled={isLoggingOut}
          className={`w-full mt-6 p-5 rounded-2xl border shadow-sm ${isLoggingOut ? 'bg-gray-400 border-gray-400' : 'bg-red-50 border-red-100'}`}
        >
          {isLoggingOut ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <LogOut size={18} color="#dc2626" />
              <Text className="font-bold text-red-600">{t('logout', lang)}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View className="mt-12 items-center">
        <Text className="text-[10px] font-black text-[#B2533E] uppercase tracking-[4px] opacity-40">Version 2.0.4 - Emirati Heritage Edition</Text>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;
