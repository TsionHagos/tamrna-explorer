import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { ChevronLeft, CheckCircle2, Coffee, Star, ShieldCheck } from 'lucide-react-native';
import { User as UserType } from '../types';
import { t } from '../utils/i18n';

interface SubscriptionScreenProps {
  user: UserType;
  onBack: () => void;
  onTerms: () => void;
  onPrivacy: () => void;
  onSubscribe: () => void;
}

const SubscriptionScreen: React.FC<SubscriptionScreenProps> = ({ 
  user,
  onBack, 
  onTerms, 
  onPrivacy, 
  onSubscribe 
}) => {
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';
  
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    
    // Mock Payment Processing
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        "Purchase Successful", 
        "Welcome to Tamrna Premium! You now have access to gourmet recipes and pairings.",
        [{ text: "Start Exploring", onPress: onSubscribe }]
      );
    }, 1500);
  };

  const handleRestore = () => {
    Alert.alert("Restore Purchases", "Checking for previous purchases...");
  };

  return (
    <View className="flex-1 bg-[#F5F5F0]">
      {/* Header */}
      <View className={`pt-14 pb-4 px-6 bg-[#F5F5F0] flex-row items-center z-10 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <TouchableOpacity 
          onPress={onBack}
          className={`w-10 h-10 bg-white rounded-xl shadow-sm items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}
        >
          <ChevronLeft size={20} color="#3E2723" style={isRTL ? { transform: [{ rotate: '180deg' }] } : {}} />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-[#3E2723]">{t('premiumTitle', lang)}</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-4" contentContainerStyle={{ paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
        
        {/* Premium Feature Highlight */}
        <View className="bg-[#3E2723] rounded-3xl p-6 mb-8 shadow-md">
          <View className={`flex-row items-center mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <View className={`w-12 h-12 bg-[#D4A373] rounded-full items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
              <Coffee size={24} color="#FFF" />
            </View>
            <View className={`flex-1 ${isRTL ? 'items-end' : 'items-start'}`}>
              <Text className={`text-white font-bold text-xl mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>{t('premiumTitle', lang)}</Text>
              <Text className={`text-[#D4A373] font-medium text-sm ${isRTL ? 'text-right' : 'text-left'}`}>{t('premiumDesc', lang)}</Text>
            </View>
          </View>
          <Text className={`text-[#E0E0E0] text-sm leading-relaxed mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            {t('unlockFeatures', lang)}
          </Text>
          
          <View className="space-y-3">
            <View className={`flex-row items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
              <CheckCircle2 size={18} color="#D4A373" />
              <Text className={`text-white font-medium ${isRTL ? 'mr-3' : 'ml-3'}`}>Traditional Dessert Recipes</Text>
            </View>
            <View className={`flex-row items-center mt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <CheckCircle2 size={18} color="#D4A373" />
              <Text className={`text-white font-medium ${isRTL ? 'mr-3' : 'ml-3'}`}>Date-Infused Coffee Guides</Text>
            </View>
            <View className={`flex-row items-center mt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <CheckCircle2 size={18} color="#D4A373" />
              <Text className={`text-white font-medium ${isRTL ? 'mr-3' : 'ml-3'}`}>Expert Flavor Pairings</Text>
            </View>
          </View>
        </View>

        {/* Pricing Toggles */}
        <Text className={`text-lg font-bold text-[#3E2723] mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>Choose Your Plan</Text>
        
        <View className={`flex-row justify-between mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => setSelectedPlan('monthly')}
            className={`flex-1 p-5 rounded-2xl border-2 ${isRTL ? 'ml-2' : 'mr-2'} ${selectedPlan === 'monthly' ? 'border-[#3E2723] bg-white' : 'border-transparent bg-white/60'}`}
          >
            <Text className={`font-bold text-lg ${selectedPlan === 'monthly' ? 'text-[#3E2723]' : 'text-[#8D6E63]'} ${isRTL ? 'text-right' : 'text-left'}`}>Monthly</Text>
            <Text className={`font-extrabold text-2xl mt-2 ${selectedPlan === 'monthly' ? 'text-[#3E2723]' : 'text-[#8D6E63]'} ${isRTL ? 'text-right' : 'text-left'}`}>5 AED</Text>
            <Text className={`text-xs text-[#8D6E63] mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>Billed monthly</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => setSelectedPlan('yearly')}
            className={`flex-1 p-5 rounded-2xl border-2 ${isRTL ? 'mr-2' : 'ml-2'} ${selectedPlan === 'yearly' ? 'border-[#3E2723] bg-white' : 'border-transparent bg-white/60'}`}
          >
            <View className={`absolute -top-3 ${isRTL ? '-left-2' : '-right-2'} bg-[#D4A373] px-3 py-1 rounded-full z-10`}>
              <Text className="text-white text-[10px] font-bold uppercase">Save 33%</Text>
            </View>
            <Text className={`font-bold text-lg ${selectedPlan === 'yearly' ? 'text-[#3E2723]' : 'text-[#8D6E63]'} ${isRTL ? 'text-right' : 'text-left'}`}>Yearly</Text>
            <Text className={`font-extrabold text-2xl mt-2 ${selectedPlan === 'yearly' ? 'text-[#3E2723]' : 'text-[#8D6E63]'} ${isRTL ? 'text-right' : 'text-left'}`}>{t('priceYearly', lang)}</Text>
            <Text className={`text-xs text-[#8D6E63] mt-1 ${isRTL ? 'text-right' : 'text-left'}`}>Billed annually</Text>
          </TouchableOpacity>
        </View>

        {/* Subscribe Button */}
        <TouchableOpacity 
          onPress={handleSubscribe}
          disabled={isProcessing}
          className={`py-4 rounded-2xl items-center shadow-lg mb-6 ${isProcessing ? 'bg-[#8D6E63]' : 'bg-[#3E2723]'}`}
        >
          <Text className="text-white font-bold text-lg">
            {isProcessing ? t('processing', lang) : t('subscribePremium', lang)}
          </Text>
        </TouchableOpacity>

        {/* Restore Purchases & Legal Links */}
        <View className="flex-row justify-center space-x-6 mb-8">
          <TouchableOpacity onPress={handleRestore}>
            <Text className="text-[#8D6E63] font-bold text-sm">Restore Purchases</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row justify-center space-x-6 mb-8">
          <TouchableOpacity onPress={onTerms}>
            <Text className="text-[#8D6E63] font-bold text-sm">Terms of Use</Text>
          </TouchableOpacity>
          <Text className="text-[#8D6E63]">|</Text>
          <TouchableOpacity onPress={onPrivacy}>
            <Text className="text-[#8D6E63] font-bold text-sm">{t('privacy', lang)}</Text>
          </TouchableOpacity>
        </View>

        {/* Mandatory App Store Subscription Terms */}
        <View className="bg-white p-5 rounded-2xl mb-8 border border-gray-100 shadow-sm">
          <View className="flex-row items-center mb-3">
            <ShieldCheck size={16} color="#8D6E63" />
            <Text className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest ml-2">Subscription Terms</Text>
          </View>
          <Text className="text-[11px] text-gray-500 leading-relaxed text-justify">
            Payment will be charged to your Apple ID account at the confirmation of purchase. Subscription automatically renews unless it is canceled at least 24 hours before the end of the current period. Your account will be charged for renewal within 24 hours prior to the end of the current period at the cost of the chosen package (Monthly: 5 AED, Yearly: 40 AED). You can manage and cancel your subscriptions by going to your account settings on the App Store after purchase. Any unused portion of a free trial period, if offered, will be forfeited when the user purchases a subscription to that publication, where applicable.
          </Text>
        </View>
        
      </ScrollView>
    </View>
  );
};

export default SubscriptionScreen;
