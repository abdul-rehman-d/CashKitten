import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorite_currencies';

export const saveFavoriteCurrencies = async (favorites: string[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorite currencies:', error);
  }
};

export const getFavoriteCurrencies = async (): Promise<string[]> => {
  try {
    const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : ['USD', 'EUR', 'GBP', 'PKR'];
  } catch (error) {
    console.error('Error getting favorite currencies:', error);
    return ['USD', 'EUR', 'GBP', 'PKR'];
  }
};

export const addFavoriteCurrency = async (currencyCode: string): Promise<void> => {
  try {
    const favorites = await getFavoriteCurrencies();
    if (!favorites.includes(currencyCode)) {
      favorites.push(currencyCode);
      await saveFavoriteCurrencies(favorites);
    }
  } catch (error) {
    console.error('Error adding favorite currency:', error);
  }
};

export const removeFavoriteCurrency = async (currencyCode: string): Promise<void> => {
  try {
    const favorites = await getFavoriteCurrencies();
    const updatedFavorites = favorites.filter(code => code !== currencyCode);
    await saveFavoriteCurrencies(updatedFavorites);
  } catch (error) {
    console.error('Error removing favorite currency:', error);
  }
};
