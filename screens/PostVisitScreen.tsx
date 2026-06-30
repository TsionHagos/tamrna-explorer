import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Heart, Star, TreeDeciduous, ThumbsUp, ThumbsDown, Award, ChevronLeft } from 'lucide-react-native';

interface PostVisitScreenProps {
  onFinish: (points: number) => void;
  onBack: () => void;
}

const PostVisitScreen: React.FC<PostVisitScreenProps> = ({ onFinish, onBack }) => {
  const [rating, setRating] = useState(0);
  const [adopted, setAdopted] = useState(false);
  const [enjoyed, setEnjoyed] = useState<boolean | null>(null);

  return (
    <ScrollView className="px-6 py-6" contentContainerStyle={{ paddingBottom: 40 }}>
      <View className="flex-row items-center gap-4 mb-8">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <View>
          <Text className="text-2xl font-bold text-[#3E2723]">Experience Review</Text>
          <Text className="text-sm text-[#8D6E63]">Al Ain Oasis Memories</Text>
        </View>
      </View>

      <View className="mb-8 items-center bg-white p-8 rounded-[32px] shadow-xl border border-[#B2533E]/5">
        <View className="w-20 h-20 bg-green-100 rounded-full items-center justify-center mb-6 shadow-inner">
          <Award size={44} color="#16a34a" />
        </View>
        <Text className="text-2xl font-bold text-[#3E2723]">Welcome Back!</Text>
        <Text className="text-sm text-[#8D6E63] mt-2 text-center leading-relaxed">Your visit helps preserve the UAE's agricultural heritage for generations to come.</Text>
      </View>

      <View className="flex-col gap-6">
        {/* Adopt a Tree */}
        <TouchableOpacity 
          className={`p-8 rounded-[32px] border-2 shadow-md ${adopted ? 'bg-green-50 border-green-500' : 'bg-white border-[#B2533E]/10'}`}
          onPress={() => setAdopted(!adopted)}
        >
          <View className="flex-row gap-5">
            <View className={`p-5 rounded-2xl ${adopted ? 'bg-green-600' : 'bg-green-50'}`}>
              <TreeDeciduous size={36} color={adopted ? "#FFFFFF" : "#16a34a"} />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-[#3E2723] text-lg">Would you like to adopt a palm tree?</Text>
              <Text className="text-xs text-[#8D6E63] mt-2 leading-relaxed">A special invitation to leave a lasting cultural legacy in the UAE's golden sands.</Text>
              {adopted && (
                <View className="flex-row items-center gap-2 mt-4 bg-green-600 px-3 py-1 rounded-full self-start">
                   <Heart size={10} color="#FFFFFF" fill="#FFFFFF" />
                   <Text className="text-[10px] text-white font-black uppercase">Yes, with Honor!</Text>
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>

        {/* Rating */}
        <View className="bg-white p-8 rounded-[32px] shadow-lg border border-[#B2533E]/5">
          <Text className="font-bold text-[#3E2723] mb-6 text-center uppercase tracking-widest text-xs">Rate the Harvest Quality</Text>
          <View className="flex-row justify-center gap-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <Star size={40} color={rating >= star ? '#FBBF24' : '#f3f4f6'} fill={rating >= star ? '#FBBF24' : 'transparent'} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Feedback */}
        <View className="bg-white p-8 rounded-[32px] shadow-lg border border-[#B2533E]/5">
          <Text className="font-bold text-[#3E2723] mb-6 text-center uppercase tracking-widest text-xs">Was the tour enriching?</Text>
          <View className="flex-row gap-4">
            <TouchableOpacity 
              onPress={() => setEnjoyed(true)}
              className={`flex-1 py-5 rounded-[24px] border-2 flex-row items-center justify-center gap-3 ${enjoyed === true ? 'bg-[#B2533E] border-[#B2533E] shadow-xl' : 'bg-[#FAF3E0]/30 border-transparent'}`}
            >
              <ThumbsUp size={22} color={enjoyed === true ? "#FFFFFF" : "#3E2723"} />
              <Text className={`font-bold ${enjoyed === true ? 'text-white' : 'text-[#3E2723]'}`}>Absolutely</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setEnjoyed(false)}
              className={`flex-1 py-5 rounded-[24px] border-2 flex-row items-center justify-center gap-3 ${enjoyed === false ? 'bg-[#8D6E63] border-[#8D6E63] shadow-xl' : 'bg-[#FAF3E0]/30 border-transparent'}`}
            >
              <ThumbsDown size={22} color={enjoyed === false ? "#FFFFFF" : "#3E2723"} />
              <Text className={`font-bold ${enjoyed === false ? 'text-white' : 'text-[#3E2723]'}`}>Not Quite</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          onPress={() => onFinish(adopted ? 300 : 75)}
          className="w-full bg-[#B2533E] py-6 rounded-[24px] shadow-2xl mt-8"
        >
          <Text className="text-white font-black uppercase tracking-widest text-center">Claim Heritage Rewards</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default PostVisitScreen;
