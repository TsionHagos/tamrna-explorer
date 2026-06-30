import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, Image } from 'react-native';
import { ChevronLeft, ExternalLink, Globe, Map } from 'lucide-react-native';

interface BookingScreenProps {
  onBack: () => void;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ onBack }) => {
  const portals = [
    {
      name: "Visit Abu Dhabi",
      desc: "Official tourism board for Al Ain Oasis & Liwa tours",
      url: "https://visitabudhabi.ae",
      icon: <Globe size={24} color="#B2533E" />
    },
    {
      name: "TripAdvisor UAE",
      desc: "Read reviews and book local farm experiences",
      url: "https://www.tripadvisor.com",
      icon: <Map size={24} color="#16a34a" />
    }
  ];

  return (
    <ScrollView className="flex-1 bg-[#FAF3E0]" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 60 }}>
      <View className="flex-row items-center gap-4 mb-8">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <View>
          <Text className="text-2xl font-bold text-[#3E2723]">Plan Your Visit</Text>
          <Text className="text-sm text-[#8D6E63]">Official Booking Partners</Text>
        </View>
      </View>

      <View className="bg-white rounded-[32px] shadow-lg border border-[#B2533E]/5 overflow-hidden p-6 mb-6">
        <Text className="text-[#8D6E63] text-sm leading-6 mb-6">
          Tamrna is a heritage explorer, not a travel agency. To ensure the highest quality experience and direct support to the local farmers, we partner with the best official aggregators. 
          Select a portal below to book your oasis tour:
        </Text>

        {portals.map((portal, index) => (
          <TouchableOpacity 
            key={index}
            onPress={() => Linking.openURL(portal.url)}
            className="flex-row items-center justify-between p-4 bg-gray-50 rounded-2xl mb-4 border border-gray-100"
          >
            <View className="flex-row items-center gap-4 flex-1">
              <View className="p-3 bg-white rounded-xl shadow-sm">
                {portal.icon}
              </View>
              <View className="flex-1 mr-2">
                <Text className="font-bold text-[#3E2723] text-base">{portal.name}</Text>
                <Text className="text-[#8D6E63] text-xs mt-1">{portal.desc}</Text>
              </View>
            </View>
            <ExternalLink size={20} color="#8D6E63" />
          </TouchableOpacity>
        ))}
      </View>

      <View className="bg-orange-50 rounded-2xl p-5 border border-orange-100">
        <Text className="text-orange-800 text-xs text-center font-bold">
          Note: Availability and pricing are set independently by the farms and aggregators.
        </Text>
      </View>
    </ScrollView>
  );
};

export default BookingScreen;
