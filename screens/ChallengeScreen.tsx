import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, Platform } from 'react-native';
import { ChevronLeft, Check, X, Heart, Zap, Star, MapPin, Camera, BookOpen, Utensils } from 'lucide-react-native';

// ─── PER-LEVEL CHALLENGE DATA ─────────────────────────────────

interface QuizQ {
  question: string;
  options: string[];
  answer: string;
}

interface LevelChallenge {
  type: 'quiz' | 'explore' | 'taste' | 'photo';
  title: string;
  subtitle: string;
  emoji: string;
  questions?: QuizQ[];
  exploreTask?: { description: string; farmName: string; lat: number; lon: number };
  tasteTask?: { description: string; items: { name: string; hint: string }[]; reward: number };
  photoTask?: { description: string; subject: string; tips: string[]; reward: number };
}

const LEVEL_CHALLENGES: Record<number, LevelChallenge> = {
  1: {
    type: 'quiz',
    title: 'Date Discovery',
    subtitle: 'Learn to identify UAE date varieties',
    emoji: '🔍',
    questions: [
      { question: 'Which date variety is called the "King of Dates"?', options: ['Barhi', 'Khalas', 'Fard', 'Lulu'], answer: 'Khalas' },
      { question: 'Barhi dates are unique because they are ___ when young.', options: ['Soft and mushy', 'Crunchy and yellow', 'Dry and brown', 'Seedless'], answer: 'Crunchy and yellow' },
      { question: 'Which date is named after the Arabic word for "Pearl"?', options: ['Medjool', 'Fard', 'Lulu', 'Khalas'], answer: 'Lulu' },
      { question: 'How many date varieties does the UAE cultivate?', options: ['About 50', 'About 100', 'Over 200', 'Over 500'], answer: 'Over 200' },
      { question: 'Medjool dates are known as the ___ of Dates.', options: ['Pearl', 'King', 'Diamond', 'Crown'], answer: 'Diamond' },
    ],
  },
  2: {
    type: 'quiz',
    title: 'Oasis Knowledge',
    subtitle: 'Explore UAE geography & oases',
    emoji: '🏝️',
    questions: [
      { question: 'Which city is known as the "Garden City" of the UAE?', options: ['Dubai', 'Sharjah', 'Al Ain', 'Fujairah'], answer: 'Al Ain' },
      { question: 'The falaj irrigation system is recognized by which organization?', options: ['WHO', 'UNESCO', 'UNICEF', 'FAO'], answer: 'UNESCO' },
      { question: 'How long has the falaj system been used to water palms?', options: ['500 years', '1,000 years', 'Over 3,000 years', '100 years'], answer: 'Over 3,000 years' },
      { question: 'Which emirate hosts the famous Liwa Date Festival?', options: ['Dubai', 'Sharjah', 'Abu Dhabi', 'Ajman'], answer: 'Abu Dhabi' },
      { question: 'Lulu dates thrive near which body of water?', options: ['Arabian Gulf', 'Gulf of Oman', 'Red Sea', 'Indian Ocean'], answer: 'Gulf of Oman' },
    ],
  },
  3: {
    type: 'explore',
    title: 'Desert Explorer',
    subtitle: 'Visit a nearby heritage farm',
    emoji: '🐪',
    exploreTask: {
      description: 'To prove yourself as a true Desert Wanderer, visit a date farm near you! Open the map and get directions to the closest heritage farm. Take in the beauty of the palm groves and learn from the farmers.',
      farmName: 'Al Ain Oasis Heritage Farm',
      lat: 24.2075,
      lon: 55.7447,
    },
  },
  4: {
    type: 'quiz',
    title: 'Cultivation Mastery',
    subtitle: 'Master the art of growing dates',
    emoji: '🌴',
    questions: [
      { question: 'How long can a date palm tree live?', options: ['10 years', '25 years', '50 years', 'Over 100 years'], answer: 'Over 100 years' },
      { question: 'How much fruit can one date palm produce per year?', options: ['10 kg', '50 kg', 'Up to 150 kg', 'Up to 500 kg'], answer: 'Up to 150 kg' },
      { question: 'Fard dates are special because they need ___ to survive.', options: ['Lots of rain', 'Minimal water', 'Cold winters', 'Clay soil'], answer: 'Minimal water' },
      { question: 'What part of the date palm was traditionally used for building?', options: ['Leaves only', 'The trunk', 'The roots', 'The flowers'], answer: 'The trunk' },
      { question: 'Medjool palms need ___ to grow their large fruits.', options: ['Cold nights', 'Precise irrigation', 'Salty soil', 'Shade'], answer: 'Precise irrigation' },
    ],
  },
  5: {
    type: 'quiz',
    title: 'Heritage Traditions',
    subtitle: 'Emirati customs & date culture',
    emoji: '📜',
    questions: [
      { question: 'What is traditionally served alongside dates in Emirati hospitality?', options: ['Mint tea', 'Arabic coffee', 'Camel milk', 'Lemon water'], answer: 'Arabic coffee' },
      { question: 'During Ramadan, Emiratis break fast with dates and ___.', options: ['Juice', 'Milk', 'Water', 'Soup'], answer: 'Water' },
      { question: 'Date palm fronds were traditionally used for ___.', options: ['Medicine', 'Weaving', 'Painting', 'Music'], answer: 'Weaving' },
      { question: 'Khalas dates were historically served to ___.', options: ['Children', 'Travelers', 'Royal guests', 'Farmers'], answer: 'Royal guests' },
      { question: 'Date syrup is known in Arabic as ___.', options: ['Halwa', 'Dibs', 'Sharbat', 'Luqaimat'], answer: 'Dibs' },
    ],
  },
  6: {
    type: 'explore',
    title: 'Souq Adventure',
    subtitle: 'Discover dates at a local market',
    emoji: '🏪',
    exploreTask: {
      description: 'A true Souq Trader knows where to find the best dates! Visit a date farm or traditional market to discover fresh varieties. Talk to the vendors, taste the samples, and find your favourite!',
      farmName: 'Liwa Date Farms',
      lat: 23.1167,
      lon: 53.7667,
    },
  },
  7: {
    type: 'quiz',
    title: 'Date Science',
    subtitle: 'Advanced nutrition & sustainability',
    emoji: '🛡️',
    questions: [
      { question: 'Dates are rich in which mineral essential for heart health?', options: ['Iron', 'Calcium', 'Potassium', 'Zinc'], answer: 'Potassium' },
      { question: 'How many calories are in approximately 100g of dates?', options: ['100 kcal', '175 kcal', '275 kcal', '400 kcal'], answer: '275 kcal' },
      { question: 'Date palms help prevent ___ in desert environments.', options: ['Flooding', 'Desertification', 'Earthquakes', 'Hurricanes'], answer: 'Desertification' },
      { question: 'Which date has the highest fiber content per serving?', options: ['Khalas', 'Barhi', 'Fard', 'Lulu'], answer: 'Fard' },
      { question: 'Fard date trees are often used as ___ on farms.', options: ['Decoration', 'Windbreaks', 'Shade for animals', 'Fencing'], answer: 'Windbreaks' },
    ],
  },
  8: {
    type: 'quiz',
    title: 'Ambassador Final',
    subtitle: 'The ultimate heritage mastery test',
    emoji: '🏆',
    questions: [
      { question: 'The UAE annual date harvest exceeds ___ tonnes.', options: ['100,000', '500,000', '900,000', '2,000,000'], answer: '900,000' },
      { question: 'The Liwa Date Festival celebrates how many date varieties?', options: ['50+', '150+', '300+', '450+'], answer: '450+' },
      { question: 'Which date transforms its texture completely as it ripens?', options: ['Khalas', 'Barhi', 'Fard', 'Medjool'], answer: 'Barhi' },
      { question: 'Khalas dates taste like ___.', options: ['Dark chocolate', 'Butterscotch & caramel', 'Vanilla', 'Cinnamon'], answer: 'Butterscotch & caramel' },
      { question: 'What does "Tamrna" celebrate?', options: ['UAE architecture', 'Emirati date heritage', 'Desert wildlife', 'Pearl diving'], answer: 'Emirati date heritage' },
    ],
  },
};

// ─── HELPERS ──────────────────────────────────────────────────

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ─── TYPES ────────────────────────────────────────────────────

interface ChallengeScreenProps {
  levelId: number;
  onComplete: (xpEarned: number, passed: boolean) => void;
  onBack: () => void;
}

// ─── MAIN COMPONENT ──────────────────────────────────────────

const ChallengeScreen: React.FC<ChallengeScreenProps> = ({ levelId, onComplete, onBack }) => {
  const challenge = LEVEL_CHALLENGES[levelId];

  if (!challenge) {
    return (
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-4xl mb-4">🔒</Text>
        <Text className="text-xl font-bold text-[#3E2723]">Level Locked</Text>
        <Text className="text-sm text-[#8D6E63] mt-2 text-center">Complete previous levels to unlock this challenge.</Text>
        <TouchableOpacity onPress={onBack} className="mt-8 bg-[#B2533E] px-10 py-4 rounded-[20px]">
          <Text className="text-white font-bold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ─── EXPLORE CHALLENGE ────────────────────────────────────────

  if (challenge.type === 'explore' && challenge.exploreTask) {
    const task = challenge.exploreTask;
    const openDirections = () => {
      const url = Platform.select({
        ios: `maps://app?daddr=${task.lat},${task.lon}`,
        android: `geo:0,0?q=${task.lat},${task.lon}(${encodeURIComponent(task.farmName)})`,
      });
      if (url) Linking.openURL(url);
    };

    return (
      <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 60 }}>
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm self-start mb-6">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>

        {/* Level indicator */}
        <View className="items-center mb-3">
          <View className="bg-green-100 px-4 py-1.5 rounded-full">
            <Text className="text-[10px] font-black text-green-700 uppercase tracking-[2px]">
              Level {levelId} • Exploration
            </Text>
          </View>
        </View>

        <View className="items-center mb-8">
          <Text className="text-5xl mb-4">{challenge.emoji}</Text>
          <Text className="text-2xl font-bold text-[#3E2723] text-center">{challenge.title}</Text>
          <Text className="text-sm text-[#8D6E63] mt-1">{challenge.subtitle}</Text>
        </View>

        <View className="bg-white rounded-[24px] shadow-sm border border-[#B2533E]/5" style={{ padding: 24 }}>
          <View className="flex-row items-center gap-3 mb-5">
            <View className="w-10 h-10 bg-green-50 rounded-full items-center justify-center">
              <MapPin size={20} color="#16a34a" />
            </View>
            <Text className="font-bold text-[#3E2723] text-base">Exploration Mission</Text>
          </View>
          <Text className="text-sm text-[#8D6E63] leading-6 mb-6">{task.description}</Text>

          <View className="bg-[#FAF3E0] rounded-[16px] p-4 mb-6">
            <Text className="font-bold text-[#3E2723] text-base">{task.farmName}</Text>
            <Text className="text-xs text-[#8D6E63] mt-1">📍 {task.lat.toFixed(4)}°N, {task.lon.toFixed(4)}°E</Text>
          </View>

          {/* What you'll experience */}
          <View className="bg-green-50 rounded-[16px] p-4 mb-6">
            <Text className="font-bold text-green-800 text-sm mb-2">🌟 What you'll experience</Text>
            <Text className="text-xs text-green-700 leading-5">• Walk among ancient palm trees{'\n'}• Learn from local farmers{'\n'}• See the traditional falaj irrigation system{'\n'}• Taste fresh dates straight from the tree</Text>
          </View>

          <TouchableOpacity
            onPress={openDirections}
            className="w-full bg-[#16a34a] rounded-[16px] flex-row items-center justify-center gap-2 shadow-md"
            style={{ paddingVertical: 16 }}
          >
            <MapPin size={18} color="#FFFFFF" />
            <Text className="text-white font-bold">Get Directions</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => onComplete(40, true)}
          className="w-full bg-[#B2533E] rounded-[20px] flex-row items-center justify-center gap-2 shadow-lg mt-6"
          style={{ paddingVertical: 18 }}
        >
          <Check size={18} color="#FFFFFF" />
          <Text className="text-white font-bold">I Visited! Claim 40 XP</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // ─── QUIZ CHALLENGE ───────────────────────────────────────────

  return <QuizGame challenge={challenge} levelId={levelId} onComplete={onComplete} onBack={onBack} />;
};

// ─── QUIZ GAME COMPONENT ─────────────────────────────────────

const QuizGame: React.FC<{
  challenge: LevelChallenge;
  levelId: number;
  onComplete: (xp: number, passed: boolean) => void;
  onBack: () => void;
}> = ({ challenge, levelId, onComplete, onBack }) => {
  const questions = useMemo(() => shuffle(challenge.questions || []).slice(0, 5), []);

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [gameOver, setGameOver] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);

  const total = questions.length;
  const progress = (currentQ / total) * 100;

  const handleAnswer = (answer: string) => {
    if (selected !== null) return;
    setSelected(answer);

    const correct = answer === questions[currentQ].answer;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
    } else {
      setLives(l => l - 1);
      setStreak(0);
    }

    setTimeout(() => {
      if (lives - (correct ? 0 : 1) <= 0) {
        setGameOver(true);
        return;
      }
      if (currentQ + 1 >= total) {
        setShowResult(true);
      } else {
        setCurrentQ(q => q + 1);
        setSelected(null);
        setIsCorrect(null);
      }
    }, 1200);
  };

  // ─── RESULT SCREENS ────────────────────────────────────────

  if (gameOver) {
    const xp = score * 10;
    return (
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-5xl mb-6">💔</Text>
        <Text className="text-2xl font-bold text-[#3E2723] mb-2">Out of Lives!</Text>
        <Text className="text-sm text-[#8D6E63] text-center mb-2">{score} / {total} correct</Text>
        <Text className="text-lg font-bold text-[#B2533E] mb-4">+{xp} XP earned</Text>
        <Text className="text-xs text-[#8D6E63] text-center mb-6">You need to complete all questions to pass this level. Try again!</Text>
        <TouchableOpacity onPress={() => onComplete(xp, false)} className="bg-[#B2533E] w-full py-5 rounded-[20px] items-center shadow-lg">
          <Text className="text-white font-bold text-base">Try Again Later</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (showResult) {
    const perfect = score === total;
    const xp = score * 10 + (perfect ? 20 : 0);
    return (
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-5xl mb-6">{perfect ? '🏆' : score >= 3 ? '⭐' : '📚'}</Text>
        <Text className="text-2xl font-bold text-[#3E2723] mb-2">
          {perfect ? 'Perfect Round!' : score >= 3 ? 'Well Done!' : 'Keep Exploring!'}
        </Text>
        <Text className="text-sm text-[#8D6E63] mb-2">{score} / {total} correct</Text>
        <Text className="text-lg font-bold text-[#B2533E] mb-1">+{xp} XP</Text>
        {perfect && <Text className="text-xs text-[#F59E0B] font-bold mb-4">🎯 +20 Perfect Bonus!</Text>}
        <View className="bg-green-50 rounded-[16px] px-4 py-2 mb-2">
          <Text className="text-xs font-bold text-green-600 text-center">🎉 Level Complete! Next level unlocked!</Text>
        </View>
        <View className="flex-row gap-2 mb-8">
          {Array.from({ length: total }).map((_, i) => (
            <View key={i} className={`w-4 h-4 rounded-full ${i < score ? 'bg-green-400' : 'bg-red-300'}`} />
          ))}
        </View>
        <TouchableOpacity onPress={() => onComplete(xp, true)} className="bg-[#B2533E] w-full py-5 rounded-[20px] items-center shadow-lg">
          <Text className="text-white font-bold text-base">Claim XP & Continue</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ─── QUESTION UI ──────────────────────────────────────────

  const q = questions[currentQ];

  return (
    <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 }}>
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <TouchableOpacity onPress={onBack} className="p-2 bg-white rounded-xl shadow-sm">
          <ChevronLeft size={20} color="#3E2723" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-3">
          <View className="flex-row items-center gap-1 bg-red-50 px-3 py-1.5 rounded-full">
            <Heart size={14} color="#ef4444" fill="#ef4444" />
            <Text className="text-xs font-bold text-red-500">{lives}</Text>
          </View>
          {streak > 1 && (
            <View className="flex-row items-center gap-1 bg-orange-50 px-3 py-1.5 rounded-full">
              <Zap size={14} color="#F59E0B" fill="#F59E0B" />
              <Text className="text-xs font-bold text-orange-500">{streak}x</Text>
            </View>
          )}
          <View className="flex-row items-center gap-1 bg-green-50 px-3 py-1.5 rounded-full">
            <Star size={14} color="#16a34a" fill="#16a34a" />
            <Text className="text-xs font-bold text-green-600">{score}/{total}</Text>
          </View>
        </View>
      </View>

      {/* Progress */}
      <View className="w-full h-3 bg-gray-100 rounded-full mb-6 overflow-hidden">
        <View className="h-full bg-[#B2533E] rounded-full" style={{ width: `${progress}%` }} />
      </View>

      {/* Level Badge */}
      <View className="items-center mb-3">
        <View className="bg-[#B2533E]/10 px-4 py-1.5 rounded-full">
          <Text className="text-[10px] font-black text-[#B2533E] uppercase tracking-[2px]">
            Level {levelId} • {challenge.emoji} {challenge.title}
          </Text>
        </View>
      </View>

      {/* Question */}
      <View className="bg-white rounded-[24px] shadow-sm border border-[#3E2723]/5 mb-6" style={{ padding: 24 }}>
        <Text className="text-lg font-bold text-[#3E2723] text-center leading-7">{q.question}</Text>
      </View>

      {/* Options */}
      <View className="flex-col gap-3">
        {q.options.map((opt, i) => {
          const isSelected = selected === opt;
          const isAnswer = opt === q.answer;
          let bgClass = 'bg-white border-[#3E2723]/10';
          if (selected !== null) {
            if (isAnswer) bgClass = 'bg-green-50 border-green-400';
            else if (isSelected && !isCorrect) bgClass = 'bg-red-50 border-red-400';
          }
          return (
            <TouchableOpacity
              key={i}
              onPress={() => handleAnswer(opt)}
              disabled={selected !== null}
              className={`${bgClass} border-2 rounded-[20px] flex-row items-center justify-between`}
              style={{ padding: 18 }}
            >
              <Text className="text-sm font-bold text-[#3E2723] flex-1 mr-3">{opt}</Text>
              {selected !== null && isAnswer && <Check size={20} color="#16a34a" />}
              {selected !== null && isSelected && !isCorrect && <X size={20} color="#ef4444" />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Feedback */}
      {selected !== null && (
        <View className={`mt-5 rounded-[16px] items-center ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`} style={{ padding: 16 }}>
          <Text className={`font-black text-base ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>
            {isCorrect
              ? (streak > 2 ? `🔥 ${streak}x Streak! Amazing!` : '✅ Correct!')
              : '❌ Not quite!'}
          </Text>
          {isCorrect && <Text className="text-xs text-green-600 font-bold mt-1">+10 XP</Text>}
        </View>
      )}
    </ScrollView>
  );
};

export default ChallengeScreen;
