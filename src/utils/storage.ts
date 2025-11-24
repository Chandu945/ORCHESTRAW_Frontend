import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'user_auth_token';
const memoryStore: Record<string, string | null> = {};

const canUseSecureStore = async () => {
  if (Platform.OS === 'web') return false;
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
};

const setItem = async (key: string, value: string) => {
  if (Platform.OS === 'web') {
    // Web fallback: localStorage
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error setting token (web):', error);
    }
    return;
  }

  if (await canUseSecureStore()) {
    try {
      await SecureStore.setItemAsync(key, value);
      return;
    } catch (error) {
      console.error('Error setting token (native):', error);
    }
  }

  // Last resort fallback: in-memory store
  memoryStore[key] = value;
};

const getItem = async (key: string) => {
  if (Platform.OS === 'web') {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      console.error('Error getting token (web):', error);
      return null;
    }
  }

  if (await canUseSecureStore()) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('Error getting token (native):', error);
      return null;
    }
  }

  return memoryStore[key] ?? null;
};

const removeItem = async (key: string) => {
  if (Platform.OS === 'web') {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing token (web):', error);
    }
    return;
  }

  if (await canUseSecureStore()) {
    try {
      await SecureStore.deleteItemAsync(key);
      return;
    } catch (error) {
      console.error('Error removing token (native):', error);
    }
  }

  memoryStore[key] = null;
};

export const storage = {
  setToken: (token: string) => setItem(TOKEN_KEY, token),
  getToken: () => getItem(TOKEN_KEY),
  removeToken: () => removeItem(TOKEN_KEY),
};
