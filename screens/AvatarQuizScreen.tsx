import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image } from 'react-native';
import { QUIZ_QUESTIONS, DATE_VARIETIES } from '../constants';
import { Sparkles } from 'lucide-react-native';

interface AvatarQuizScreenProps {
  onComplete: (avatarId: string) => void;
}

const AvatarQuizScreen: React.FC<AvatarQuizScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isMatching, setIsMatching] = useState(false);
  const [resultId, setResultId] = useState<string | null>(null);

  const tallyVotes = (votes: string[]): string => {
    const counts: Record<string, number> = {};
    for (const v of votes) {
      counts[v] = (counts[v] || 0) + 1;
    }
    // Find the date ID with the highest vote count
    let bestId = votes[0];
    let bestCount = 0;
    for (const [id, count] of Object.entries(counts)) {
      if (count > bestCount) {
        bestCount = count;
        bestId = id;
      }
    }
    return bestId;
  };

  const handleOptionSelect = (val: string) => {
    const newAnswers = [...answers, val];
    setAnswers(newAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsMatching(true);
      // Brief delay for the "Reading the Palm Fronds..." animation
      setTimeout(() => {
        const winnerId = tallyVotes(newAnswers);
        const dateVar = DATE_VARIETIES.find(v => v.id === winnerId) || DATE_VARIETIES[0];
        setResultId(dateVar.id);
        setIsMatching(false);
      }, 1500);
    }
  };

  if (resultId) {
    const resultVar = DATE_VARIETIES.find(v => v.id === resultId)!;
    return (
      <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40, paddingBottom: 80 }}>
        <View className="w-56 h-56 mb-10 relative">
          <View className="w-full h-full bg-white rounded-full items-center justify-center shadow-xl border-8 border-[#FCE09B] overflow-hidden">
            {resultVar.avatarChar.image ? (
              <Image 
                source={resultVar.avatarChar.image}
                style={{ width: '85%', height: '85%' }}
                resizeMode="contain"
              />
            ) : (
              <Text className="text-[80px]">{resultVar.avatarChar.emoji}</Text>
            )}
          </View>
          <View className="absolute -bottom-4 left-0 right-0 items-center">
             <View className="bg-[#B2533E] px-4 py-1.5 rounded-full shadow-lg">
               <Text className="text-white text-[10px] font-black uppercase tracking-[2px]">{resultVar.avatarChar.title}</Text>
             </View>
          </View>
          <View className="absolute -top-4 -right-4">
            <Sparkles color="#B2533E" size={40} />
          </View>
        </View>
        
        <Text className="text-3xl font-black text-[#3E2723] uppercase tracking-tight text-center">Meet Your Avatar!</Text>
        <Text className="text-[#B2533E] text-xl mt-2 text-center">{resultVar.name} - {resultVar.arabicName}</Text>
        <Text className="text-[#8D6E63] mt-6 text-sm leading-relaxed font-medium text-center px-4">
          Your personality essence matches <Text className="text-[#B2533E] font-bold">{resultVar.name}</Text>. 
          {"\n"}{resultVar.characteristics.taste}
        </Text>
        
        <TouchableOpacity 
          onPress={() => onComplete(resultId)}
          className="mt-12 bg-[#B2533E] px-12 py-5 rounded-[24px] shadow-2xl"
        >
          <Text className="text-white font-black uppercase tracking-widest text-sm">Begin the Journey</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const q = QUIZ_QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingVertical: 40, paddingBottom: 80 }}>
      <View className="mb-10 items-center">
        <Text className="text-3xl font-black text-[#3E2723] uppercase tracking-tight">Identity Ritual</Text>
        <Text className="text-sm text-[#8D6E63] mt-2 font-medium">Unveiling your date personality essence</Text>
      </View>

      <View className="w-full h-4 bg-white rounded-full mb-16 overflow-hidden border border-[#B2533E]/10 flex-row">
        <View 
          className="h-full bg-[#B2533E] rounded-full" 
          style={{ width: `${progress}%` }}
        />
      </View>

      {isMatching ? (
        <View className="flex-1 items-center justify-center gap-6">
          <ActivityIndicator size="large" color="#B2533E" />
          <Text className="font-black text-[#B2533E] tracking-widest text-xs uppercase text-center mt-4">Reading the Palm Fronds...</Text>
        </View>
      ) : (
        <View className="flex-1 flex-col">
          <Text className="text-2xl font-bold text-[#3E2723] text-center mb-12 leading-relaxed">
            {q.text}
          </Text>
          <View className="flex-col gap-5">
            {q.options.map((opt, idx) => (
              <TouchableOpacity 
                key={idx}
                onPress={() => handleOptionSelect(opt.value)}
                className="bg-white border-2 border-[#B2533E]/10 p-6 rounded-[16px] flex-row justify-between items-center shadow-sm"
              >
                <Text className="text-lg font-bold text-[#5D4037] flex-1 mr-4">{opt.text}</Text>
                <View className="w-7 h-7 border-2 border-[#B2533E]/20 rounded-full" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default AvatarQuizScreen;
