import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, Image, ActivityIndicator, Alert, ScrollView, StyleSheet } from 'react-native';
import { Camera, Search, Sparkles } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { BlurView } from 'expo-blur';
import { identifyDateFromImage } from '../services/geminiService';
import { t } from '../utils/i18n';
import { User as UserType } from '../types';

const DATE_FACTS = [
  "Offering dates and Arabic coffee is the heart of Emirati hospitality, representing a legacy of warmth that spans generations.",
  "The UAE is home to over 200 varieties of dates, with Al Ain alone cultivating more than 100 million palm trees.",
  "Date palms can live for over 100 years and a single tree can produce up to 150 kg of fruit annually.",
  "In ancient Emirati culture, every part of the date palm was used — from the trunk for building to the fronds for weaving.",
  "Khalas dates from Al Ain are considered the 'King of Dates' and were historically reserved for royal guests.",
  "The UAE's annual date harvest exceeds 900,000 tonnes, making it one of the world's top date producers.",
  "Bedouin travelers relied on dates as their primary source of nutrition during long desert journeys.",
  "The Liwa Date Festival in Abu Dhabi celebrates over 450 varieties and attracts visitors from around the world.",
  "Dates contain natural sugars, fiber, and potassium — making them the original desert energy bar.",
  "The falaj irrigation system, a UNESCO World Heritage method, has been used to water date palms for over 3,000 years.",
  "In Emirati tradition, breaking fast during Ramadan always begins with dates and water.",
  "Medjool dates are called the 'Diamond of Dates' and are a staple of luxury gifting in Dubai.",
  "Barhi dates are unique — they transform from crunchy and golden when young to soft and honey-like when ripe.",
  "The Fard date is one of the oldest documented varieties in the UAE, thriving where other crops cannot survive.",
  "Date syrup (dibs) has been used as a natural sweetener in Emirati cuisine for centuries.",
];

interface HomeScreenProps {
  user: UserType;
  onScan: (result: { name: string; confidence: number; description: string }) => void;
  onExplore: () => void;
  onSettings: () => void;
  onPremium?: () => void;
  onAdoptTree?: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, onScan, onExplore, onSettings, onPremium, onAdoptTree }) => {
  const [isScanning, setIsScanning] = useState(false);
  const randomFact = useMemo(() => DATE_FACTS[Math.floor(Math.random() * DATE_FACTS.length)], []);
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';

  const handleScanDate = () => {
    Alert.alert(
      "Scan a Date",
      "Choose an image source",
      [
        {
          text: "Take a Photo",
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission needed', 'Sorry, we need camera permissions to make this work!');
              return;
            }
            let result = await ImagePicker.launchCameraAsync({
              mediaTypes: ['images'],
              base64: true,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 0.8,
            });
            processImageResult(result);
          }
        },
        {
          text: "Choose from Library",
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to make this work!');
              return;
            }
            let result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              base64: true,
              allowsEditing: true,
              aspect: [4, 3],
              quality: 0.8,
            });
            processImageResult(result);
          }
        },
        {
          text: "Cancel",
          style: "cancel"
        }
      ]
    );
  };

  const processImageResult = async (result: ImagePicker.ImagePickerResult) => {
    if (!result.canceled && result.assets && result.assets[0].base64) {
      setIsScanning(true);
      try {
        const geminiResult = await identifyDateFromImage(result.assets[0].base64);
        onScan(geminiResult);
      } catch (error) {
        console.error("Error scanning:", error);
      } finally {
        setIsScanning(false);
      }
    }
  };

  return (
    <ScrollView 
      className="flex-1 px-5 pt-2" 
      contentContainerStyle={{ paddingBottom: 100, gap: 20 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View className="bg-[#B2533E] rounded-[36px] p-7 relative overflow-hidden min-h-[200px] justify-center mt-2 shadow-sm">
        <View className="absolute top-6 right-6 z-20">
          <Sparkles color="#FCE19A" size={32} strokeWidth={1.5} />
        </View>
        <View className="relative z-10 w-full mt-2">
          <Text className="font-jk-extrabold text-[28px] text-white leading-[34px] tracking-tight">Identify & Taste{"\n"}Emirati Heritage</Text>
          <Text className="mt-4 text-white/90 text-[14px] leading-6 tracking-[0.02em] font-jk-medium pr-4">Discover the secrets of UAE's{"\n"}finest dates through AI.</Text>
        </View>
      </View>

      {/* Main Actions */}
      <TouchableOpacity
        onPress={handleScanDate}
        disabled={isScanning}
        className="bg-white w-full rounded-[36px] flex-row items-center shadow-sm border border-[#3E2723]/5"
        style={{ paddingVertical: 20, paddingHorizontal: 28 }}
      >
        <View className="bg-[#B2533E] w-[64px] h-[64px] rounded-[22px] shadow-sm items-center justify-center">
          {isScanning ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Camera size={28} color="#FFFFFF" strokeWidth={2} />
          )}
        </View>
        <View className={`flex-col items-start ${isRTL ? 'mr-5' : 'ml-5'}`}>
          <Text className={`font-jk-extrabold text-[18px] text-[#3E2723] tracking-tight ${isRTL ? 'text-right' : ''}`}>{t('scanTitle', lang)}</Text>
          <Text className={`text-[12px] font-jk-medium text-[#8D6E63] mt-1 leading-4 opacity-80 ${isRTL ? 'text-right' : ''}`}>{t('scanDesc', lang)}</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onExplore}
        className="bg-white w-full rounded-[36px] flex-row items-center shadow-sm border border-[#3E2723]/5"
        style={{ paddingVertical: 20, paddingHorizontal: 28 }}
      >
        <View className="bg-[#F5F2E8] w-[64px] h-[64px] rounded-[22px] items-center justify-center">
          <Search size={28} color="#B2533E" strokeWidth={2} />
        </View>
        <View className={`flex-col items-start ${isRTL ? 'mr-5' : 'ml-5'}`}>
          <Text className={`font-jk-extrabold text-[18px] text-[#3E2723] tracking-tight ${isRTL ? 'text-right' : ''}`}>{t('exploreTitle', lang)}</Text>
          <Text className={`text-[12px] font-jk-medium text-[#8D6E63] mt-1 leading-4 opacity-80 ${isRTL ? 'text-right' : ''}`}>{t('exploreDesc', lang)}</Text>
        </View>
      </TouchableOpacity>

      {/* Premium Banner */}
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={onPremium}
        className="bg-[#D4A373]/20 rounded-[36px] mt-2 flex-row items-center shadow-sm border border-[#D4A373]/30 overflow-hidden"
        style={{ paddingVertical: 20, paddingHorizontal: 28 }}
      >
        <View className="absolute top-0 right-0 w-24 h-24 bg-[#D4A373]/10 rounded-bl-full" />
        <View className="w-[64px] h-[64px] bg-white rounded-[22px] shadow-sm items-center justify-center mr-5 z-10">
          <Sparkles size={28} color="#D4A373" strokeWidth={2} />
        </View>
        <View className={`flex-col items-start flex-1 z-10 ${isRTL ? 'mr-5 items-end' : ''}`}>
          <Text className={`font-jk-extrabold text-[18px] text-[#3E2723] tracking-tight ${isRTL ? 'text-right' : ''}`}>{t('premiumTitle', lang)}</Text>
          <Text className={`text-[12px] font-jk-medium text-[#8D6E63] mt-1 leading-4 opacity-80 ${isRTL ? 'text-right' : ''}`}>{t('premiumDesc', lang)}</Text>
        </View>
      </TouchableOpacity>

      {/* Adopt a Tree */}
      <TouchableOpacity 
        activeOpacity={0.9} 
        onPress={onAdoptTree}
        className="bg-green-600/10 rounded-[36px] mt-2 flex-row items-center shadow-sm border border-green-600/20 overflow-hidden"
        style={{ paddingVertical: 20, paddingHorizontal: 28 }}
      >
        <View className="absolute top-0 right-0 w-24 h-24 bg-green-600/5 rounded-bl-full" />
        <View className="w-[64px] h-[64px] bg-white rounded-[22px] shadow-sm items-center justify-center mr-5 z-10">
          <Text className="text-2xl">🌴</Text>
        </View>
        <View className={`flex-col items-start flex-1 z-10 ${isRTL ? 'mr-5 items-end' : ''}`}>
          <Text className={`font-jk-extrabold text-[18px] text-green-800 tracking-tight ${isRTL ? 'text-right' : ''}`}>Adopt a Date Palm</Text>
          <Text className={`text-[12px] font-jk-medium text-green-700/80 mt-1 leading-4 ${isRTL ? 'text-right' : ''}`}>Plant a real tree in the UAE with global charity APIs.</Text>
        </View>
      </TouchableOpacity>

      {/* Culture Tip */}
      <View className="relative overflow-hidden rounded-[40px] shadow-sm min-h-[200px] mt-2 justify-center">
        <Image
          source={require('../assets/oasis.jpg')}
          className="absolute inset-0 w-full h-full opacity-60"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-[#0ea5e9]/20" />
        <View className="absolute inset-0 bg-black/30" />

        <View className="relative m-3 rounded-[24px] overflow-hidden border border-white/20">
          <BlurView intensity={40} tint="light" className="p-6">
            <View className="flex-row items-center gap-3 mb-4">
              <Sparkles color="#FCE19A" size={24} strokeWidth={2} />
              <Text className="text-white font-jk-extrabold text-[16px] tracking-[0.15em] uppercase mt-0.5">Did you know?</Text>
            </View>
            <Text className="text-white text-[14px] leading-[22px] font-jk-bold italic" style={{ textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3 }}>
              "{randomFact}"
            </Text>
          </BlurView>
        </View>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
