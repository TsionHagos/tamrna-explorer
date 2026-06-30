import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronLeft, ShieldCheck, Lock, Database, Eye } from 'lucide-react-native';

interface PrivacyPolicyScreenProps {
  onBack: () => void;
}

const PrivacyPolicyScreen: React.FC<PrivacyPolicyScreenProps> = ({ onBack }) => {
  return (
    <View className="flex-1 bg-[#FAF3E0]">
      <View className="pt-16 pb-4 px-6 bg-[#B2533E] flex-row items-center gap-4 rounded-b-[32px] shadow-sm">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white/20 rounded-xl">
          <ChevronLeft size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-white">Privacy & Security</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" contentContainerStyle={{ paddingBottom: 60 }}>
        <View className="items-center mb-8">
          <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
            <ShieldCheck size={32} color="#16a34a" />
          </View>
          <Text className="text-2xl font-bold text-[#3E2723] text-center">Your Data is Protected</Text>
          <Text className="text-sm text-[#8D6E63] text-center mt-2">
            Tamrna prioritizes your privacy with end-to-end data encryption.
          </Text>
        </View>

        <View className="bg-white rounded-3xl p-6 shadow-sm border border-[#B2533E]/5 mb-6">
          <View className="flex-row items-center gap-3 mb-3">
            <Database size={20} color="#B2533E" />
            <Text className="text-lg font-bold text-[#3E2723]">1. Information We Collect</Text>
          </View>
          <Text className="text-sm text-[#8D6E63] leading-6 mb-2">
            We only collect the information necessary to provide you with the best experience:
          </Text>
          <Text className="text-sm text-[#8D6E63] leading-6">• Your email address (for account creation)</Text>
          <Text className="text-sm text-[#8D6E63] leading-6">• A chosen username</Text>
          <Text className="text-sm text-[#8D6E63] leading-6">• Your progress (XP and levels)</Text>
        </View>

        <View className="bg-white rounded-3xl p-6 shadow-sm border border-[#B2533E]/5 mb-6">
          <View className="flex-row items-center gap-3 mb-3">
            <Eye size={20} color="#B2533E" />
            <Text className="text-lg font-bold text-[#3E2723]">2. How We Use Your Data</Text>
          </View>
          <Text className="text-sm text-[#8D6E63] leading-6">
            Your data is used strictly to maintain your account progress, allow you to book farm tours, and participate in the gamified Heritage Trail. We do not sell your personal data to any third parties.
          </Text>
        </View>

        <View className="bg-white rounded-3xl p-6 shadow-sm border border-[#B2533E]/5 mb-6">
          <View className="flex-row items-center gap-3 mb-3">
            <Lock size={20} color="#16a34a" />
            <Text className="text-lg font-bold text-[#3E2723]">3. End-to-End Encryption</Text>
          </View>
          <Text className="text-sm text-[#8D6E63] leading-6 mb-4">
            To ensure your privacy, sensitive information stored in our databases is encrypted using advanced AES (Advanced Encryption Standard) technology.
          </Text>
          <View className="bg-green-50 p-4 rounded-2xl">
            <Text className="text-xs text-green-800 leading-5">
              This means your personal profile data is scrambled into an unreadable format before it ever leaves your device and is only decrypted when you log in.
            </Text>
          </View>
        </View>

        <Text className="text-xs text-center text-[#8D6E63] mt-4 opacity-70">
          Last updated: June 2026
        </Text>
      </ScrollView>
    </View>
  );
};

export default PrivacyPolicyScreen;
