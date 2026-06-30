import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Search, ArrowRight, Heart } from 'lucide-react-native';
import { DATE_VARIETIES } from '../constants';
import { DateSpecies, User as UserType } from '../types';
import { t } from '../utils/i18n';

interface ExploreScreenProps {
  user: UserType;
  onSelect: (date: DateSpecies) => void;
  onBack?: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const DateListItem = React.memo(({ date, onSelect }: { date: DateSpecies, onSelect: (date: DateSpecies) => void }) => {
  return (
    <TouchableOpacity 
      onPress={() => onSelect(date)}
      className="w-[90%] self-center bg-white rounded-[24px] overflow-hidden shadow-sm border border-[#B2533E]/5 mb-4"
    >
      <View className="flex-row p-4 gap-4">
        <Image 
          source={{ uri: date.image }} 
          className="w-24 h-24 rounded-[20px]"
          resizeMode="cover" 
        />
        <View className="flex-1 justify-center py-1">
          <Text className="font-jk-extrabold text-[18px] text-[#3E2723] leading-tight mb-1">{date.name}</Text>
          <Text className="font-jk-bold text-[14px] text-[#B2533E] leading-tight mb-2">{date.arabicName}</Text>
          <Text className="font-jk-medium text-[12px] text-[#8D6E63] leading-snug pr-2" numberOfLines={1}>
            {date.description}
          </Text>
        </View>
        <View className="w-10 h-10 bg-[#FAF3E0] rounded-full items-center justify-center self-center">
          <ArrowRight size={20} color="#B2533E" strokeWidth={1.5} />
        </View>
      </View>
    </TouchableOpacity>
  );
});

const ExploreScreen: React.FC<ExploreScreenProps> = ({ user, onSelect, favorites, toggleFavorite }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'favorites'>('all');
  
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';

  const filteredDates = useMemo(() => {
    return DATE_VARIETIES.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.arabicName.includes(searchTerm);
      const matchesTab = activeTab === 'all' || (activeTab === 'favorites' && favorites.includes(d.id));
      return matchesSearch && matchesTab;
    });
  }, [searchTerm, activeTab, favorites]);

  return (
    <ScrollView className="pt-4 bg-[#FAF8F5]" contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>
      {/* Header */}
      <View className={`mb-6 flex-col ${isRTL ? 'items-end' : 'items-start'}`}>
        <Text className="font-jk-extrabold text-[26px] text-[#3E2723] uppercase tracking-tight">{t('exploreTitle', lang)}</Text>
        <Text className="font-jk-medium text-[15px] text-[#8D6E63] mt-1">{t('exploreDesc', lang)}</Text>
      </View>

      {/* Search Bar Row */}
      <View className={`flex-row items-center gap-3 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <View className="flex-1 relative justify-center">
          <View className={`absolute ${isRTL ? 'right-5' : 'left-5'} z-10`}>
            <Search color="#8D6E63" size={20} strokeWidth={2.5} />
          </View>
          <TextInput 
            placeholder={t('searchDates', lang)}
            value={searchTerm}
            onChangeText={setSearchTerm}
            className={`w-full bg-white h-[56px] ${isRTL ? 'pr-[52px] pl-5 text-right' : 'pl-[52px] pr-5'} rounded-[20px] font-jk-medium text-[15px] text-[#3E2723] shadow-sm border border-[#3E2723]/5`}
            placeholderTextColor="#8D6E63"
          />
        </View>
        <TouchableOpacity 
          onPress={() => setActiveTab(activeTab === 'favorites' ? 'all' : 'favorites')}
          className={`w-[56px] h-[56px] rounded-[20px] items-center justify-center shadow-sm border border-[#3E2723]/5 ${activeTab === 'favorites' ? 'bg-[#B2533E]' : 'bg-white'}`}
        >
          <Heart color={activeTab === 'favorites' ? "#FFFFFF" : "#8D6E63"} fill={activeTab === 'favorites' ? "#FFFFFF" : "transparent"} size={24} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View className={`flex-row items-center gap-3 mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <TouchableOpacity 
          onPress={() => setActiveTab('all')}
          className={`px-6 py-3 rounded-[20px] shadow-sm border border-[#3E2723]/5 ${activeTab === 'all' ? 'bg-[#B2533E]' : 'bg-white'}`}
        >
          <Text className={`font-jk-extrabold text-[12px] tracking-[0.1em] uppercase ${activeTab === 'all' ? 'text-white' : 'text-[#8D6E63]'}`}>{t('all', lang)}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setActiveTab('favorites')}
          className={`px-6 py-3 rounded-[20px] shadow-sm border border-[#3E2723]/5 ${activeTab === 'favorites' ? 'bg-[#B2533E]' : 'bg-white'}`}
        >
          <Text className={`font-jk-extrabold text-[12px] tracking-[0.1em] uppercase ${activeTab === 'favorites' ? 'text-white' : 'text-[#8D6E63]'}`}>Favorites</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-col gap-4">
        {filteredDates.map((date) => (
          <DateListItem key={date.id} date={date} onSelect={onSelect} />
        ))}
      </View>

      {filteredDates.length === 0 && (
        <View className="items-center py-20">
          <Text className="text-4xl mb-4">🏜️</Text>
          <Text className="font-jk-medium text-[16px] text-[#8D6E63]">No varieties found.</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default ExploreScreen;
