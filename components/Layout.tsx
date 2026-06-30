import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, SafeAreaView } from 'react-native';
import { Home, Compass, MapPin, User, Award } from 'lucide-react-native';
import { Screen, User as UserType } from '../types';
import { t } from '../utils/i18n';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  title?: string;
  headerRight?: React.ReactNode;
  user?: UserType;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, setScreen, title, headerRight, user }) => {
  const navItems = [
    { id: Screen.HOME, icon: Home, label: 'Home' },
    { id: Screen.EXPLORE, icon: Compass, label: 'Explore' },
    { id: Screen.MAP_VISIT, icon: MapPin, label: 'Farms' },
    { id: Screen.GAMIFICATION, icon: Award, label: 'Levels' },
    { id: Screen.AUTH, icon: User, label: 'Profile' }
  ];

  const lang = user?.language || 'EN';
  const isRTL = lang === 'AR';

  // Dynamic Theme Styling
  const getThemeBg = () => {
    switch(user?.theme) {
      case 'Dark': return 'bg-[#121212]';
      case 'Sepia': return 'bg-[#F4ECD8]';
      default: return 'bg-[#F5F2E8]';
    }
  };

  const getTextColor = () => {
    return user?.theme === 'Dark' ? 'text-white' : 'text-[#3E2723]';
  };

  return (
    <SafeAreaView className={`flex-1 ${getThemeBg()}`}>
      <View className={`flex-1 max-w-md w-full mx-auto relative ${getThemeBg()}`}>
        {/* Spotlight Header */}
        <View className={`px-6 pt-6 pb-4 flex-row justify-between items-center z-20 ${getThemeBg()} ${isRTL ? 'flex-row-reverse' : ''}`}>
          <View className={`flex-row items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className="w-12 h-12 rounded-xl bg-white shadow-sm items-center justify-center p-1">
              <Image 
                source={require('../assets/logo.jpg')} 
                className="w-full h-full rounded-lg"
                resizeMode="contain"
              />
            </View>
            <View className={`flex-col ${isRTL ? 'items-end' : 'items-start'}`}>
              <Text className={`font-jk-extrabold text-[26px] tracking-tight leading-7 ${user?.theme === 'Dark' ? 'text-[#FCE19A]' : 'text-[#B2533E]'}`}>TAMRNA</Text>
              <Text className={`font-jk-bold text-[10px] opacity-60 tracking-[0.25em] leading-3 uppercase mt-1 ${getTextColor()}`}>UAE  DATE  HERITAGE</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-2">
            {title && (
              <View className="bg-[#B2533E] px-2.5 py-1.5 rounded-full">
                <Text className="text-white text-[9px] font-bold uppercase tracking-widest">{title}</Text>
              </View>
            )}
            {headerRight}
          </View>
        </View>

        {/* Main Content */}
        <View className="flex-1 pb-[100px]">
          {children}
        </View>

        {/* Bottom Nav */}
        <View className={`absolute bottom-0 left-0 right-0 max-w-md mx-auto border-t border-[#B2533E]/10 px-6 pt-4 pb-8 flex-row justify-between items-center z-30 ${user?.theme === 'Dark' ? 'bg-[#1A1A1A]' : 'bg-[#FCFAF5]'} ${isRTL ? 'flex-row-reverse' : ''}`}>
          {navItems.map((item) => {
            const isActive = currentScreen === item.id || (item.id === Screen.HOME && currentScreen === Screen.SCAN_RESULT);
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setScreen(item.id)}
                className="flex-col items-center gap-1.5"
              >
                <item.icon size={26} color={isActive ? '#B2533E' : '#8D6E63'} strokeWidth={isActive ? 2.5 : 2} style={{ opacity: isActive ? 1 : 0.6 }} />
                <Text className={`font-jk-bold text-[10px] uppercase mt-1 tracking-wider ${isActive ? 'text-[#B2533E]' : 'text-[#8D6E63] opacity-60'}`}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Layout;
