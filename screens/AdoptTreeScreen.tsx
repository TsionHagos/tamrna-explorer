import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { ChevronLeft, TreePine, Globe, CheckCircle2, Heart } from 'lucide-react-native';

interface AdoptTreeScreenProps {
  onBack: () => void;
}

const AdoptTreeScreen: React.FC<AdoptTreeScreenProps> = ({ onBack }) => {
  const [selectedAmount, setSelectedAmount] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const pricePerTree = 50; // AED

  const handleAdopt = async () => {
    setIsLoading(true);
    // Simulate API call to Charity API (e.g., One Tree Planted or Tree-Nation)
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <View className="flex-1 bg-[#FAF3E0] items-center justify-center p-6">
        <View className="bg-white rounded-[32px] p-8 items-center shadow-lg w-full border border-[#B2533E]/10">
          <CheckCircle2 size={80} color="#16a34a" />
          <Text className="text-2xl font-black text-[#3E2723] mt-6 text-center">Thank You!</Text>
          <Text className="text-[#8D6E63] text-center mt-3 text-base leading-6">
            You have successfully adopted {selectedAmount} {selectedAmount === 1 ? 'tree' : 'trees'}. 
            A digital certificate will be emailed to you shortly from our charity partners.
          </Text>
          <TouchableOpacity 
            onPress={onBack}
            className="w-full bg-[#16a34a] rounded-[20px] shadow-xl items-center justify-center mt-8 py-4"
          >
            <Text className="text-white font-black text-base">Return to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#FAF3E0]" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 60 }}>
      <View className="flex-row items-center gap-4 mb-6">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <View>
          <Text className="text-2xl font-bold text-[#3E2723]">Adopt a Palm</Text>
          <Text className="text-sm text-[#8D6E63]">Leave a Green Legacy</Text>
        </View>
      </View>

      <View className="bg-white rounded-[32px] shadow-lg border border-[#B2533E]/5 overflow-hidden p-6 mb-6">
        <View className="items-center mb-6">
          <View className="w-20 h-20 bg-green-50 rounded-full items-center justify-center mb-4">
            <TreePine size={40} color="#16a34a" />
          </View>
          <Text className="text-[#8D6E63] text-center leading-6">
            Partnering with global APIs like <Text className="font-bold text-[#16a34a]">One Tree Planted</Text> and local UAE initiatives, your contribution directly plants real date palms in arid regions to combat desertification.
          </Text>
        </View>

        <View className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
          <Text className="font-bold text-[#3E2723] mb-4 text-center">How many trees to plant?</Text>
          <View className="flex-row flex-wrap justify-center gap-4">
            {[1, 5, 10, 20].map((amt) => (
              <TouchableOpacity
                key={amt}
                onPress={() => setSelectedAmount(amt)}
                className={`w-[45%] py-4 rounded-xl border-2 items-center ${selectedAmount === amt ? 'bg-green-600 border-green-600 shadow-md' : 'bg-white border-green-100'}`}
              >
                <Text className={`font-black text-xl ${selectedAmount === amt ? 'text-white' : 'text-green-700'}`}>{amt}</Text>
                <Text className={`text-[10px] uppercase font-bold mt-1 ${selectedAmount === amt ? 'text-green-100' : 'text-green-600/60'}`}>Trees</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="flex-row items-center justify-between mb-8 px-2">
          <Text className="font-bold text-[#3E2723] text-lg">Total Cost</Text>
          <Text className="font-black text-2xl text-[#16a34a]">{selectedAmount * pricePerTree} AED</Text>
        </View>

        <TouchableOpacity 
          onPress={handleAdopt}
          disabled={isLoading}
          className={`w-full rounded-[20px] shadow-xl py-5 ${isLoading ? 'bg-gray-400' : 'bg-[#16a34a]'}`}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
              <Heart size={22} color="#FFFFFF" />
              <Text className="text-white font-black text-base">Adopt Now</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AdoptTreeScreen;
