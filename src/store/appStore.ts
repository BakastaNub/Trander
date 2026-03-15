import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ConversionResult, HistoryItem } from '../types';

const HISTORY_KEY = '@trander_history';
const CACHE_KEY = '@trander_cache';

interface CachedData {
  p2pPrice?: number;
  eurRate?: number;
  lastUpdate?: number;
}

interface AppState {
  usdtAmount: string;
  result: ConversionResult | null;
  isLoading: boolean;
  error: string | null;
  history: HistoryItem[];
  cachedData: CachedData;
  setUsdtAmount: (amount: string) => void;
  setResult: (result: ConversionResult) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCachedData: (data: CachedData) => void;
  addToHistory: (item: ConversionResult) => void;
  loadHistory: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  usdtAmount: '',
  result: null,
  isLoading: false,
  error: null,
  history: [],
  cachedData: {},

  setUsdtAmount: (amount) => set({ usdtAmount: amount }),

  setResult: (result) => set({ result }),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  setCachedData: (data) => {
    set({ cachedData: data });
    AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data)).catch(() => {});
  },

  addToHistory: async (item) => {
    const newItem: HistoryItem = {
      ...item,
      id: Date.now().toString(),
    };
    const newHistory = [newItem, ...get().history].slice(0, 20);
    set({ history: newHistory });
    
    try {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    } catch {
      // Silently fail
    }
  },

  loadHistory: async () => {
    try {
      const stored = await AsyncStorage.getItem(HISTORY_KEY);
      if (stored) {
        set({ history: JSON.parse(stored) });
      }
    } catch {
      // Silently fail
    }
    
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        set({ cachedData: JSON.parse(cached) });
      }
    } catch {
      // Silently fail
    }
  },
}));
