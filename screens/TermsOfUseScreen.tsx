import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

interface TermsOfUseScreenProps {
  onBack: () => void;
}

const TermsOfUseScreen: React.FC<TermsOfUseScreenProps> = ({ onBack }) => {
  return (
    <View className="flex-1 bg-[#F5F5F0]">
      {/* Header */}
      <View className="pt-14 pb-4 px-6 bg-white flex-row items-center shadow-sm z-10">
        <TouchableOpacity 
          onPress={onBack}
          className="w-10 h-10 bg-[#F5F5F0] rounded-xl items-center justify-center mr-4"
        >
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-[#3E2723]">Terms of Use</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" contentContainerStyle={{ paddingBottom: 60 }}>
        <Text className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest mb-6">
          Last Updated: June 2026
        </Text>

        <View className="bg-white p-6 rounded-3xl shadow-sm mb-6">
          <Text className="text-base font-bold text-[#3E2723] mb-3">1. Agreement to Terms</Text>
          <Text className="text-sm text-[#5D4037] leading-relaxed mb-6">
            By accessing or using the Tamrna UAE Date Culture Explorer application, you agree to be bound by these Terms of Use and our Privacy Policy. If you disagree with any part of these terms, you may not access the service.
          </Text>

          <Text className="text-base font-bold text-[#3E2723] mb-3">2. Subscriptions</Text>
          <Text className="text-sm text-[#5D4037] leading-relaxed mb-6">
            Some parts of the Service are billed on a subscription basis ("Premium Features"). You will be billed in advance on a recurring and periodic basis (such as monthly or annually). At the end of each period, your Subscription will automatically renew under the exact same conditions unless you cancel it or we cancel it.
          </Text>

          <Text className="text-base font-bold text-[#3E2723] mb-3">3. Fee Changes</Text>
          <Text className="text-sm text-[#5D4037] leading-relaxed mb-6">
            Tamrna, in its sole discretion and at any time, may modify the Subscription fees. Any Subscription fee change will become effective at the end of the then-current Billing Cycle.
          </Text>

          <Text className="text-base font-bold text-[#3E2723] mb-3">4. Intellectual Property</Text>
          <Text className="text-sm text-[#5D4037] leading-relaxed mb-6">
            The Service and its original content, features, and functionality are and will remain the exclusive property of Tamrna and its licensors.
          </Text>
          
          <Text className="text-base font-bold text-[#3E2723] mb-3">5. Disclaimer</Text>
          <Text className="text-sm text-[#5D4037] leading-relaxed mb-2">
            Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default TermsOfUseScreen;
