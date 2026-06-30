import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ChevronLeft, HelpCircle, Mail, MessageCircle, Phone } from 'lucide-react-native';
import { User as UserType } from '../types';
import { t } from '../utils/i18n';

interface SupportFAQScreenProps {
  user: UserType;
  onBack: () => void;
}

const faqs = [
  {
    q: "How do I earn XP on the Heritage Trail?",
    a: "You can earn XP by scanning QR codes at partnered UAE date farms, completing daily challenges, and testing your knowledge in the Avatar Quiz."
  },
  {
    q: "What do the premium recipes include?",
    a: "Our AI-powered premium chefs generate infinite, authentic Emirati dessert and Gahwa recipes dynamically. You'll never get the same exact recipe twice!"
  },
  {
    q: "Why is the Heritage Narrator not playing audio?",
    a: "Make sure your device's volume is up. Even if your iPhone is on Silent Mode, the narrator forces playback, but the volume still needs to be adjusted."
  },
  {
    q: "How is my data protected?",
    a: "We use AES End-to-End Encryption for all profile and progress data. See our Privacy Policy for more details."
  }
];

const SupportFAQScreen: React.FC<SupportFAQScreenProps> = ({ user, onBack }) => {
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';

  return (
    <View className="flex-1 bg-[#FAF3E0]">
      {/* Header */}
      <View className={`pt-16 pb-4 px-6 bg-[#B2533E] flex-row items-center gap-4 rounded-b-[32px] shadow-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
        <TouchableOpacity onPress={onBack} className="p-2 bg-white/20 rounded-xl">
          <ChevronLeft size={20} color="#FFFFFF" style={isRTL ? { transform: [{ rotate: '180deg' }] } : {}} />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-white">{t('support', lang)}</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" contentContainerStyle={{ paddingBottom: 60 }}>
        {/* Contact Support */}
        <View className="bg-white rounded-3xl p-6 shadow-sm border border-[#B2533E]/5 mb-6">
          <Text className={`text-lg font-bold text-[#3E2723] mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            {lang === 'AR' ? 'تواصل مع الدعم' : 'Contact Support'}
          </Text>
          
          <TouchableOpacity 
            onPress={() => Linking.openURL('mailto:support@tamrna.ae')}
            className={`flex-row items-center p-3 bg-gray-50 rounded-2xl mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <View className={`w-10 h-10 bg-[#FAF3E0] rounded-xl items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
              <Mail size={20} color="#B2533E" />
            </View>
            <View className={`flex-1 ${isRTL ? 'items-end' : 'items-start'}`}>
              <Text className="text-[#3E2723] font-bold">Email Us</Text>
              <Text className="text-[#8D6E63] text-xs">support@tamrna.ae</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => Linking.openURL('tel:+9718000000')}
            className={`flex-row items-center p-3 bg-gray-50 rounded-2xl ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <View className={`w-10 h-10 bg-green-50 rounded-xl items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
              <Phone size={20} color="#16a34a" />
            </View>
            <View className={`flex-1 ${isRTL ? 'items-end' : 'items-start'}`}>
              <Text className="text-[#3E2723] font-bold">Call Us (Toll Free)</Text>
              <Text className="text-[#8D6E63] text-xs">800-TAMRNA</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* FAQs */}
        <View className="items-center mb-6 mt-2">
          <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mb-2">
            <HelpCircle size={24} color="#2563eb" />
          </View>
          <Text className="text-xl font-bold text-[#3E2723] text-center">
            {lang === 'AR' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </Text>
        </View>

        {faqs.map((faq, index) => (
          <View key={index} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
            <View className={`flex-row items-start mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <MessageCircle size={18} color="#B2533E" style={{ marginTop: 2 }} />
              <Text className={`flex-1 text-sm font-bold text-[#3E2723] leading-5 ${isRTL ? 'mr-3 text-right' : 'ml-3 text-left'}`}>
                {faq.q}
              </Text>
            </View>
            <Text className={`text-sm text-[#8D6E63] leading-6 ${isRTL ? 'mr-7 text-right' : 'ml-7 text-left'}`}>
              {faq.a}
            </Text>
          </View>
        ))}

      </ScrollView>
    </View>
  );
};

export default SupportFAQScreen;
