
import 'react-native-get-random-values';
import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View, Text, Image, Animated, Dimensions } from 'react-native';
import { useFonts, PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans';
import { Screen, DateSpecies, User } from './types';
import { DATE_VARIETIES } from './constants';
import Layout from './components/Layout';
import { Settings } from 'lucide-react-native';
import { auth } from './firebaseConfig';

// Screens
import HomeScreen from './screens/HomeScreen';
import ScanResultScreen from './screens/ScanResultScreen';
import ExploreScreen from './screens/ExploreScreen';
import DateDetailScreen from './screens/DateDetailScreen';
import MapVisitScreen from './screens/MapVisitScreen';
import AuthScreen from './screens/AuthScreen';
import AvatarQuizScreen from './screens/AvatarQuizScreen';
import BookingScreen from './screens/BookingScreen';
import PostVisitScreen from './screens/PostVisitScreen';
import GamificationScreen from './screens/GamificationScreen';
import ChallengeScreen from './screens/ChallengeScreen';
import SettingsScreen from './screens/SettingsScreen';
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import TermsOfUseScreen from './screens/TermsOfUseScreen';
import PremiumRecipesScreen from './screens/PremiumRecipesScreen';
import SupportFAQScreen from './screens/SupportFAQScreen';
import AdoptTreeScreen from './screens/AdoptTreeScreen';
import { createUserProfile, getUserProfile, updateUserProfile } from './services/userService';
import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [splashOpacity] = useState(new Animated.Value(1));
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [history, setHistory] = useState<Screen[]>([]);
  const [selectedDate, setSelectedDate] = useState<DateSpecies | null>(null);
  const [user, setUser] = useState<User>({
    username: '',
    isAuthenticated: false,
    points: 0,
    level: 1,
    completedLevels: [],
    favoriteDates: [],
    favoriteFarms: [],
    language: 'EN',
    theme: 'Light'
  });

  const [scanResult, setScanResult] = useState<{ name: string; confidence: number; description: string } | null>(null);
  const [challengeLevelId, setChallengeLevelId] = useState<number>(1);

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const existingUser = await getUserProfile(firebaseUser.uid);
        if (existingUser) {
          setUser(prev => ({ 
            ...prev, 
            ...existingUser, 
            uid: firebaseUser.uid, 
            isAuthenticated: true 
          }));
        } else {
          const defaultName = firebaseUser.email ? firebaseUser.email.split('@')[0] : 'Explorer';
          setUser(prev => ({ ...prev, isAuthenticated: true, uid: firebaseUser.uid, username: defaultName }));
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (fontsLoaded) {
      const timer = setTimeout(() => {
        Animated.timing(splashOpacity, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }).start(() => setShowSplash(false));
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [fontsLoaded]);

  if (!fontsLoaded || showSplash) {
    return (
      <Animated.View style={{ flex: 1, opacity: splashOpacity }}>
        <Image
          source={require('./assets/splash.jpg')}
          style={{ width: Dimensions.get('window').width, height: Dimensions.get('window').height }}
          resizeMode="cover"
        />
      </Animated.View>
    );
  }

  const navigateTo = (screen: Screen) => {
    setHistory(prev => [...prev, currentScreen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(prevHistory => prevHistory.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen(Screen.HOME);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (e) {
      console.warn('Sign out failed:', e);
    }
    setUser({
      username: '',
      isAuthenticated: false,
      points: 0,
      level: 1,
      completedLevels: [],
      favoriteDates: [],
      favoriteFarms: [],
      language: 'EN',
      theme: 'Light'
    });
    setHistory([]);
    setCurrentScreen(Screen.HOME);
  };

  const handleDateSelect = (date: DateSpecies) => {
    setSelectedDate(date);
    navigateTo(Screen.DATE_DETAIL);
  };

  const handleScanComplete = (result: { name: string; confidence: number; description: string }) => {
    setScanResult(result);
    const dateObj = DATE_VARIETIES.find(d => d.name.toLowerCase() === result.name.toLowerCase()) || DATE_VARIETIES[0];
    setSelectedDate(dateObj);
    navigateTo(Screen.DATE_DETAIL);
  };

  const toggleFavoriteDate = async (id: string) => {
    const prev = user.favoriteDates || [];
    const newFavs = prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id];
    setUser({ ...user, favoriteDates: newFavs });
    if (user.uid) await updateUserProfile(user.uid, { favoriteDates: newFavs });
  };

  const toggleFavoriteFarm = async (id: string) => {
    const prev = user.favoriteFarms || [];
    const newFavs = prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id];
    setUser({ ...user, favoriteFarms: newFavs });
    if (user.uid) await updateUserProfile(user.uid, { favoriteFarms: newFavs });
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <HomeScreen 
                 user={user}
                 onScan={handleScanComplete} 
                 onExplore={() => navigateTo(Screen.EXPLORE)} 
                 onSettings={() => navigateTo(Screen.SETTINGS)} 
                 onPremium={() => user.isPremium ? navigateTo(Screen.PREMIUM_RECIPES) : navigateTo(Screen.SUBSCRIPTION)}
                 onAdoptTree={() => navigateTo(Screen.ADOPT_TREE)}
               />;
      case Screen.SCAN_RESULT:
        return (
          <ScanResultScreen
            result={scanResult!}
            date={selectedDate!}
            onViewDetails={() => navigateTo(Screen.DATE_DETAIL)}
            onVisit={() => navigateTo(Screen.MAP_VISIT)}
            onBack={goBack}
          />
        );
      case Screen.EXPLORE:
        return <ExploreScreen
          user={user}
          onSelect={handleDateSelect}
          onBack={goBack}
          favorites={user.favoriteDates || []}
          toggleFavorite={toggleFavoriteDate}
        />;
      case Screen.DATE_DETAIL:
        return <DateDetailScreen
          user={user}
          date={selectedDate!}
          onBack={goBack}
          onVisit={() => navigateTo(Screen.MAP_VISIT)}
          isFavorite={(user.favoriteDates || []).includes(selectedDate!.id)}
          toggleFavorite={() => toggleFavoriteDate(selectedDate!.id)}
        />;
      case Screen.MAP_VISIT:
        return <MapVisitScreen 
                 user={user}
                 onBook={() => user.isAuthenticated ? navigateTo(Screen.BOOKING) : navigateTo(Screen.AUTH)} 
                 onBack={goBack} 
                 favoriteFarms={user.favoriteFarms || []}
                 toggleFavoriteFarm={toggleFavoriteFarm}
               />;
      case Screen.AUTH:
        return <AuthScreen onLogin={async (uid, isSignUp, username, email) => {
          if (isSignUp && username && email) {
            const newUser = await createUserProfile(uid, username, email);
            setUser({ ...user, ...newUser, uid });
            navigateTo(Screen.AVATAR_QUIZ);
          } else {
            const existingUser = await getUserProfile(uid);
            if (existingUser) {
              setUser({ 
                ...user, 
                ...existingUser, 
                favoriteDates: existingUser.favoriteDates || [],
                favoriteFarms: existingUser.favoriteFarms || [],
                completedLevels: existingUser.completedLevels || [],
                uid, 
                isAuthenticated: true 
              });
            } else {
              const defaultName = email ? email.split('@')[0] : 'Explorer';
              setUser({ ...user, isAuthenticated: true, uid, username: defaultName }); // fallback
            }
            navigateTo(Screen.HOME);
          }
        }} onBack={goBack} onPrivacy={() => navigateTo(Screen.PRIVACY_POLICY)} />;
      case Screen.AVATAR_QUIZ:
        return <AvatarQuizScreen onComplete={async (avatarId) => {
          if (user.uid) {
            await updateUserProfile(user.uid, { avatarType: avatarId });
          }
          setUser({ ...user, avatarType: avatarId });
          navigateTo(Screen.HOME);
        }} />;
      case Screen.BOOKING:
        return <BookingScreen onBack={goBack} />;
      case Screen.POST_VISIT:
        return <PostVisitScreen onFinish={async (pts) => {
          const newPoints = user.points + pts;
          if (user.uid) {
            await updateUserProfile(user.uid, { points: newPoints });
          }
          setUser({ ...user, points: newPoints });
          navigateTo(Screen.GAMIFICATION);
        }} onBack={goBack} />;
      case Screen.GAMIFICATION:
        return <GamificationScreen user={user} setUser={setUser} onBack={goBack} onLevelPress={(levelId: number) => {
          setChallengeLevelId(levelId);
          navigateTo(Screen.CHALLENGE);
        }} />;
      case Screen.CHALLENGE:
        return <ChallengeScreen levelId={challengeLevelId} onComplete={async (xp, passed) => {
          const newPoints = user.points + xp;
          const newCompletedLevels = passed && !(user.completedLevels || []).includes(challengeLevelId)
            ? [...(user.completedLevels || []), challengeLevelId]
            : (user.completedLevels || []);
          if (user.uid) {
            await updateUserProfile(user.uid, { points: newPoints, completedLevels: newCompletedLevels });
          }
          setUser({ ...user, points: newPoints, completedLevels: newCompletedLevels });
          navigateTo(Screen.GAMIFICATION);
        }} onBack={goBack} />;
      case Screen.SETTINGS:
        return <SettingsScreen 
                 onBack={goBack} 
                 onPrivacy={() => navigateTo(Screen.PRIVACY_POLICY)} 
                 onSubscription={() => navigateTo(Screen.SUBSCRIPTION)}
                 onSupport={() => navigateTo(Screen.SUPPORT_FAQ)}
                 user={user} 
                 setUser={setUser}
                 onLogout={handleLogout} 
               />;
      case Screen.PRIVACY_POLICY:
        return <PrivacyPolicyScreen onBack={goBack} />;
      case Screen.SUPPORT_FAQ:
        return <SupportFAQScreen user={user} onBack={goBack} />;
      case Screen.ADOPT_TREE:
        return <AdoptTreeScreen onBack={goBack} />;
      case Screen.TERMS_OF_USE:
        return <TermsOfUseScreen onBack={goBack} />;
      case Screen.SUBSCRIPTION:
        return <SubscriptionScreen 
                 user={user}
                 onBack={goBack} 
                 onTerms={() => navigateTo(Screen.TERMS_OF_USE)} 
                 onPrivacy={() => navigateTo(Screen.PRIVACY_POLICY)} 
                 onSubscribe={async () => {
                   if (user.uid) {
                     await updateUserProfile(user.uid, { isPremium: true });
                   }
                   setUser({...user, isPremium: true});
                   goBack();
                 }}
               />;
      case Screen.PREMIUM_RECIPES:
        return <PremiumRecipesScreen user={user} onBack={goBack} />;
      default:
        return <HomeScreen 
                 user={user}
                 onScan={handleScanComplete} 
                 onExplore={() => navigateTo(Screen.EXPLORE)} 
                 onSettings={() => navigateTo(Screen.SETTINGS)}
                 onPremium={() => user.isPremium ? navigateTo(Screen.PREMIUM_RECIPES) : navigateTo(Screen.SUBSCRIPTION)}
                 onAdoptTree={() => navigateTo(Screen.ADOPT_TREE)}
               />;
    }
  };

  const headerRight = currentScreen === Screen.HOME ? (
    <TouchableOpacity
      onPress={() => navigateTo(Screen.SETTINGS)}
      className="p-2"
    >
      <Settings size={20} color="#8D6E63" />
    </TouchableOpacity>
  ) : null;

  return (
    <ErrorBoundary>
      <Layout user={user} currentScreen={currentScreen} setScreen={navigateTo} title={currentScreen === Screen.HOME ? undefined : currentScreen.replace('_', ' ')} headerRight={headerRight}>
        {renderScreen()}
      </Layout>
    </ErrorBoundary>
  );
};

export default App;
