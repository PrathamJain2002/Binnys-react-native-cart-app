import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

const USERS_CACHE_KEY = 'cached_users';
const CACHE_EXPIRY_KEY = 'users_cache_expiry';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

export const fetchUsersWithCache = async (): Promise<User[]> => {
  try {
    // Check if we have cached data and if it's still valid
    const cachedData = await AsyncStorage.getItem(USERS_CACHE_KEY);
    const cacheExpiry = await AsyncStorage.getItem(CACHE_EXPIRY_KEY);
    
    if (cachedData && cacheExpiry) {
      const now = Date.now();
      const expiry = parseInt(cacheExpiry, 10);
      
      if (now < expiry) {
        console.log('Loading users from cache');
        return JSON.parse(cachedData);
      }
    }
    
    // Fetch fresh data from API
    console.log('Fetching users from API');
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: User[] = await response.json();
    
    // Cache the data
    await AsyncStorage.setItem(USERS_CACHE_KEY, JSON.stringify(users));
    await AsyncStorage.setItem(CACHE_EXPIRY_KEY, (Date.now() + CACHE_DURATION).toString());
    
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    
    // Try to return cached data even if expired
    try {
      const cachedData = await AsyncStorage.getItem(USERS_CACHE_KEY);
      if (cachedData) {
        console.log('Using expired cache data');
        return JSON.parse(cachedData);
      }
    } catch (cacheError) {
      console.error('Error loading cached data:', cacheError);
    }
    
    // Return empty array if all else fails
    return [];
  }
};

export const clearUsersCache = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(USERS_CACHE_KEY);
    await AsyncStorage.removeItem(CACHE_EXPIRY_KEY);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
