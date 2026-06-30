import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ChevronLeft, Coffee, Star, Wand2, ChefHat, Clock } from 'lucide-react-native';
import { User as UserType } from '../types';
import { t } from '../utils/i18n';
import { generatePremiumRecipe, PremiumRecipe } from '../services/geminiService';

interface PremiumRecipesScreenProps {
  user: UserType;
  onBack: () => void;
}

const PremiumRecipesScreen: React.FC<PremiumRecipesScreenProps> = ({ user, onBack }) => {
  const lang = (user.language as 'EN' | 'AR') || 'EN';
  const isRTL = lang === 'AR';
  
  const [recipes, setRecipes] = useState<PremiumRecipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecipe = async () => {
    setIsLoading(true);
    const newRecipes = await generatePremiumRecipe();
    setRecipes(newRecipes);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchRecipe();
  }, []);

  return (
    <View className="flex-1 bg-[#F5F5F0]">
      {/* Header */}
      <View className={`pt-14 pb-4 px-6 bg-white flex-row items-center shadow-sm z-10 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <TouchableOpacity 
          onPress={onBack}
          className={`w-10 h-10 bg-[#F5F5F0] rounded-xl items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}
        >
          <ChevronLeft size={20} color="#3E2723" style={isRTL ? { transform: [{ rotate: '180deg' }] } : {}} />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-[#3E2723]">{t('premiumTitle', lang)}</Text>
      </View>

      <ScrollView className="flex-1 px-6 py-6" contentContainerStyle={{ paddingBottom: 60 }}>
        
        {/* Banner */}
        <View className="bg-[#3E2723] rounded-3xl p-6 mb-6 flex-row items-center shadow-md">
          <View className={`p-3 bg-[#D4A373] rounded-2xl ${isRTL ? 'ml-4' : 'mr-4'}`}>
            <Star size={24} color="#FFF" />
          </View>
          <View className={`flex-1 ${isRTL ? 'items-end' : 'items-start'}`}>
            <Text className={`text-white font-bold text-lg mb-1 ${isRTL ? 'text-right' : 'text-left'}`}>Premium AI Chef</Text>
            <Text className={`text-[#D4A373] text-xs leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
              Discover endless authentic Emirati recipes powered by AI.
            </Text>
          </View>
        </View>

        {isLoading ? (
          <View className="flex-1 items-center justify-center py-20">
            <ActivityIndicator size="large" color="#B2533E" />
            <Text className="mt-4 text-[#8D6E63] font-jk-medium">{t('generating', lang)}</Text>
          </View>
        ) : recipes.length > 0 ? (
          recipes.map((recipe, index) => (
            <View key={index} className="bg-white rounded-3xl p-6 shadow-sm mb-4 border border-gray-100 mt-2">
              {/* Title & Category */}
              <View className={`flex-row items-center justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <View className="bg-[#FAF3E0] px-3 py-1.5 rounded-full">
                  <Text className="text-[#B2533E] text-xs font-bold uppercase tracking-wider">{recipe.category}</Text>
                </View>
                <View className={`flex-row items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Clock size={14} color="#8D6E63" />
                  <Text className={`text-[#8D6E63] text-xs ml-1 ${isRTL ? 'mr-1 ml-0' : ''}`}>{recipe.prepTime}</Text>
                </View>
              </View>

              <Text className={`text-2xl font-bold text-[#3E2723] mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                {recipe.title}
              </Text>

              {/* Ingredients */}
              <View className="mb-6">
                <View className={`flex-row items-center mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <ChefHat size={18} color="#B2533E" />
                  <Text className={`text-lg font-bold text-[#3E2723] ${isRTL ? 'mr-2' : 'ml-2'}`}>{t('ingredients', lang)}</Text>
                </View>
                {(recipe.ingredients || []).map((ing, idx) => (
                  <View key={idx} className={`flex-row items-center mb-2 bg-[#F5F5F0] p-3 rounded-xl ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <View className="w-2 h-2 bg-[#D4A373] rounded-full mx-2" />
                    <Text className={`flex-1 text-[#5D4037] text-sm ${isRTL ? 'text-right' : 'text-left'}`}>{ing}</Text>
                  </View>
                ))}
              </View>

              {/* Steps */}
              <View className="mb-6">
                <View className={`flex-row items-center mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Coffee size={18} color="#B2533E" />
                  <Text className={`text-lg font-bold text-[#3E2723] ${isRTL ? 'mr-2' : 'ml-2'}`}>{t('instructions', lang)}</Text>
                </View>
                {(recipe.steps || []).map((step, idx) => (
                  <View key={idx} className={`flex-row mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <View className="w-6 h-6 bg-[#B2533E] rounded-full items-center justify-center mt-0.5 mx-2">
                      <Text className="text-white text-xs font-bold">{idx + 1}</Text>
                    </View>
                    <Text className={`flex-1 text-[#5D4037] text-sm leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>{step}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))
        ) : null}

        {/* Generate Button */}
        <TouchableOpacity 
          onPress={fetchRecipe}
          disabled={isLoading}
          className={`mt-4 py-4 rounded-2xl items-center flex-row justify-center shadow-lg ${isLoading ? 'bg-[#8D6E63]' : 'bg-[#3E2723]'}`}
        >
          <Wand2 size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text className="text-white font-bold text-lg">{t('generateNew', lang)}</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default PremiumRecipesScreen;
