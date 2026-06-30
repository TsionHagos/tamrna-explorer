import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { DateSpecies } from '../types';
import { ChevronRight, MapPin, Info, CheckCircle2 } from 'lucide-react-native';

interface ScanResultScreenProps {
  result: { name: string; confidence: number; description: string };
  date: DateSpecies;
  onViewDetails: () => void;
  onVisit: () => void;
  onBack?: () => void;
}

const ScanResultScreen: React.FC<ScanResultScreenProps> = ({ result, date, onViewDetails, onVisit, onBack }) => {
  return (
    <ScrollView className="pb-10" contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Result Hero */}
      <View className="relative h-80 overflow-hidden">
        <Image source={{ uri: date.image }} className="w-full h-full" resizeMode="cover" />
        <View className="absolute inset-x-0 bottom-0 h-32 bg-[#FAF3E0] opacity-50" />
        <View className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full flex-row items-center gap-1 border border-[#B2533E]/20">
          <CheckCircle2 size={14} color="#16a34a" />
          <Text className="text-[10px] font-bold text-[#3E2723]">{(result.confidence * 100).toFixed(0)}% Match</Text>
        </View>
      </View>

      <View className="px-6 -mt-12 relative z-10">
        <View className="bg-white rounded-[24px] p-6 shadow-xl border border-[#B2533E]/5">
          <View className="flex-row justify-between items-start mb-4">
            <View>
              <Text className="text-3xl font-bold text-[#3E2723]">{date.name}</Text>
              <Text className="text-[#B2533E] text-xl text-left">{date.arabicName}</Text>
            </View>
          </View>
          
          <Text className="text-[#5D4037] leading-relaxed text-sm mb-6">
            {result.description}
          </Text>

          <View className="flex-row gap-3">
            <TouchableOpacity 
              onPress={onViewDetails}
              className="flex-1 flex-row items-center justify-center gap-2 bg-[#FAF3E0] py-4 rounded-xl"
            >
              <Info size={18} color="#3E2723" />
              <Text className="font-bold text-[#3E2723]">Details</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={onVisit}
              className="flex-1 flex-row items-center justify-center gap-2 bg-[#B2533E] py-4 rounded-xl shadow-lg"
            >
              <MapPin size={18} color="#FFFFFF" />
              <Text className="font-bold text-white">Visit Farm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View className="px-6 mt-8">
        <Text className="font-bold text-[#3E2723] mb-4">Quick Fact</Text>
        <View className="p-4 bg-white rounded-2xl border-l-4 border-[#B2533E]">
          <Text className="text-xs text-[#8D6E63] leading-relaxed">
            {date.history}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ScanResultScreen;
