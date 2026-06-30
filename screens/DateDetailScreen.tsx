import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { DateSpecies, User as UserType } from '../types';
import { ChevronLeft, MapPin, Heart, Utensils, Apple, History, Leaf, Sparkles } from 'lucide-react-native';
import { t } from '../utils/i18n';

interface DateDetailScreenProps {
  user: UserType;
  date: DateSpecies;
  onBack: () => void;
  onVisit: () => void;
  isFavorite: boolean;
  toggleFavorite: () => void;
}

const DateDetailScreen: React.FC<DateDetailScreenProps> = ({ user, date, onBack, onVisit, isFavorite, toggleFavorite }) => {
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';

  return (
    <ScrollView className="pb-12" contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Hero */}
      <View className="relative h-80 bg-white pt-10 pb-16">
        <Image source={{ uri: date.image }} className="w-full h-full" resizeMode="contain" />
        <TouchableOpacity 
          onPress={onBack}
          className="absolute top-6 left-6 p-3 bg-[#FAF3E0] rounded-full border border-[#3E2723]/10 shadow-sm z-20"
        >
          <ChevronLeft size={24} color="#3E2723" />
        </TouchableOpacity>
        <View className="absolute inset-x-0 bottom-0 h-32 bg-[#FAF3E0] opacity-50" />
      </View>

      <View className="px-6 -mt-10 relative z-10">
        <View className="bg-white rounded-[32px] p-8 shadow-2xl border border-[#B2533E]/5">
          <View className={`flex-row justify-between items-center mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className={isRTL ? 'items-end' : 'items-start'}>
              <Text className="text-4xl font-bold text-[#3E2723]">{date.name}</Text>
              <Text className={`text-[#B2533E] text-2xl mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>{date.arabicName}</Text>
            </View>
            <TouchableOpacity 
              onPress={toggleFavorite}
              className={`p-4 rounded-2xl shadow-md ${isFavorite ? 'bg-[#B2533E]' : 'bg-[#FAF3E0]'}`}
            >
              <Heart size={24} color={isFavorite ? "#FFFFFF" : "#B2533E"} fill={isFavorite ? "#FFFFFF" : "transparent"} />
            </TouchableOpacity>
          </View>

          <View className="flex-col gap-10">
            {/* Heritage & Origin */}
            <View>
              <View className={`flex-row items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <View className="p-2.5 bg-blue-50 rounded-xl">
                  <History size={20} color="#2563eb" />
                </View>
                <Text className="text-lg font-bold text-[#3E2723]">{t('heritageFact', lang)}</Text>
              </View>
              <View className={`border-blue-100 ${isRTL ? 'pr-12 border-r-2' : 'pl-12 border-l-2'}`}>
                <Text className={`text-sm text-[#5D4037] leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                  {date.history}{"\n\n"}
                  <Text className="font-medium text-[#B2533E]">{t('originRegion', lang)}:</Text> {date.origin}
                </Text>
              </View>
            </View>

            {/* Detailed Characteristics */}
            <View className="bg-[#FAF3E0]/30 -mx-8 px-8 py-8 items-center">
              <View className={`flex-row items-center justify-center gap-3 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <View className="p-2.5 bg-[#B2533E] rounded-xl shadow-md">
                  <Leaf size={20} color="#FFFFFF" />
                </View>
                <Text className="text-lg font-bold text-[#3E2723]">{t('tasteProfile', lang)} & {t('texture', lang)}</Text>
              </View>
              
              {/* Text Container Box */}
              <View className="flex-col gap-5 w-[85%] self-center">
                <View className={isRTL ? 'items-end' : 'items-start'}>
                  <Text className={`text-xs font-black text-[#B2533E] uppercase tracking-widest mb-1.5 ${isRTL ? 'text-right' : 'text-left'}`}>• {t('tasteProfile', lang)}</Text>
                  <Text className={`text-sm text-[#5D4037] leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>{date.characteristics.taste}</Text>
                </View>
                <View>
                  <Text className="text-xs font-black text-[#B2533E] uppercase tracking-widest mb-1.5">• The Palm Tree</Text>
                  <Text className="text-sm text-[#5D4037] leading-relaxed">{date.characteristics.tree}</Text>
                </View>
                <View>
                  <Text className="text-xs font-black text-[#B2533E] uppercase tracking-widest mb-1.5">• Ideal Growth Environment</Text>
                  <Text className="text-sm text-[#5D4037] leading-relaxed">{date.characteristics.environment}</Text>
                </View>
                <View className={isRTL ? 'items-end' : 'items-start'}>
                  <Text className={`text-xs font-black text-[#B2533E] uppercase tracking-widest mb-1.5 ${isRTL ? 'text-right' : 'text-left'}`}>• {t('texture', lang)}</Text>
                  <Text className={`text-sm text-[#5D4037] leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>{date.characteristics.texture}</Text>
                </View>
              </View>
            </View>

            {/* Nutrition */}
            <View className="flex-col items-center">
              <View className={`flex-row items-center gap-3 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <View className="p-2.5 bg-green-50 rounded-xl">
                  <Apple size={20} color="#16a34a" />
                </View>
                <Text className="text-lg font-bold text-[#3E2723]">Nutritional Value</Text>
              </View>
              <View className="flex-row flex-wrap justify-between w-full max-w-[280px]">
                {Object.entries(date.nutrition).map(([key, val]) => (
                  <View key={key} className="bg-white p-4 rounded-2xl border border-[#B2533E]/10 shadow-sm items-center w-[48%] mb-4">
                    <Text className="text-[9px] uppercase text-[#8D6E63] font-black tracking-widest mb-1">{key}</Text>
                    <Text className="text-base font-bold text-[#3E2723]">{val}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Recipes */}
            <View className="flex-col items-center">
              <View className="flex-row items-center gap-3 mb-6 self-start">
                <View className="p-2.5 bg-orange-100 rounded-xl">
                  <Utensils size={20} color="#B2533E" />
                </View>
                <Text className="text-lg font-bold text-[#3E2723]">Food Recipes</Text>
              </View>
              
              <View className="flex-row flex-wrap justify-between w-full">
                {date.recipes.map((recipe, idx) => (
                  <View 
                    key={idx} 
                    className="bg-orange-100 px-4 py-4 rounded-2xl border border-[#B2533E]/20 items-center justify-center shadow-md w-[48%] mb-4"
                  >
                    <Text className="text-[12px] font-extrabold text-[#B2533E] text-center">{recipe}</Text>
                  </View>
                ))}
                {date.recipes.length % 2 !== 0 && (
                  <View className="bg-[#B2533E]/5 border-2 border-dashed border-[#B2533E]/10 rounded-2xl items-center justify-center py-4 w-[48%] mb-4">
                    <Sparkles size={16} color="#B2533E" opacity={0.3} />
                  </View>
                )}
              </View>
            </View>
          </View>

          <TouchableOpacity 
            onPress={onVisit}
            style={{ height: 64, alignItems: 'center', justifyContent: 'center', flexDirection: isRTL ? 'row-reverse' : 'row' }}
            className="w-full mt-12 bg-[#B2533E] rounded-[24px] shadow-xl gap-3"
          >
            <MapPin size={22} color="#FFFFFF" />
            <Text className="text-white font-bold text-lg text-center leading-tight mt-1">{t('bookVisit', lang)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default DateDetailScreen;
