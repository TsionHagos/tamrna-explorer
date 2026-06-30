import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { User } from '../types';
import CryptoJS from 'crypto-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Using an environment variable or fallback for the AES key
const SECRET_KEY = process.env.EXPO_PUBLIC_ENCRYPTION_KEY || 'default_tamrna_secure_key_2026';

const encrypt = (text: string) => CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
const decrypt = (ciphertext: string) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
    // Return original if decryption fails (e.g. for unencrypted legacy data)
    return decryptedText || ciphertext;
  } catch (e) {
    return ciphertext;
  }
};

export const createUserProfile = async (uid: string, username: string, email: string) => {
  const newUser = {
    username: encrypt(username),
    email: encrypt(email),
    points: 0, // Starting points
    level: 1,
    isAuthenticated: true,
  };

  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, newUser);
  } catch (error) {
    console.warn("Firestore write failed, using local fallback", error);
  }
  
  // Save locally as a robust fallback
  try {
    await AsyncStorage.setItem(`@tamrna_user_${uid}`, JSON.stringify(newUser));
  } catch (e) {}

  // Return the unencrypted version for local state usage
  return { ...newUser, username, email };
};

const formatUserData = (data: any): User => {
  return {
    ...data,
    username: data.username ? decrypt(data.username) : '',
    email: data.email ? decrypt(data.email) : '',
    points: data.points ?? 0,
    level: data.level ?? 1,
    completedLevels: data.completedLevels || [],
    favoriteDates: data.favoriteDates || [],
    favoriteFarms: data.favoriteFarms || [],
    language: data.language || 'EN',
    theme: data.theme || 'Light',
    isAuthenticated: true,
  } as User;
};

export const getUserProfile = async (uid: string) => {
  try {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      const data = userSnap.data();
      return formatUserData(data);
    }
  } catch (error) {
    console.warn("Firestore read failed, using local fallback", error);
  }

  // Try local fallback
  try {
    const localData = await AsyncStorage.getItem(`@tamrna_user_${uid}`);
    if (localData) {
      const data = JSON.parse(localData);
      return formatUserData(data);
    }
  } catch (e) {}

  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<User>) => {
  const userRef = doc(db, 'users', uid);
  const encryptedData = { ...data };
  
  if (encryptedData.username) {
    encryptedData.username = encrypt(encryptedData.username);
  }
  if (encryptedData.email) {
    encryptedData.email = encrypt(encryptedData.email);
  }
  
  try {
    await setDoc(userRef, encryptedData, { merge: true });
  } catch (error) {
    console.warn("Firestore update failed, using local fallback", error);
  }

  // Update local fallback
  try {
    const existingStr = await AsyncStorage.getItem(`@tamrna_user_${uid}`);
    const existingObj = existingStr ? JSON.parse(existingStr) : {};
    await AsyncStorage.setItem(`@tamrna_user_${uid}`, JSON.stringify({ ...existingObj, ...encryptedData }));
  } catch (e) {}
};
