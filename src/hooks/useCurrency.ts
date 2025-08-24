import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchExchangeRates, CURRENCY_INFO } from '../utils/api';
import { getFavoriteCurrencies, saveFavoriteCurrencies } from '../utils/storage';
import { Currency } from '../types';

export const useExchangeRates = (baseCurrency: string = 'USD') => {
  return useQuery({
    queryKey: ['exchangeRates', baseCurrency],
    queryFn: () => fetchExchangeRates(baseCurrency),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (gcTime replaces cacheTime in newer versions)
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};

export const useFavoriteCurrencies = () => {
  const queryClient = useQueryClient();

  const favoritesQuery = useQuery({
    queryKey: ['favoriteCurrencies'],
    queryFn: getFavoriteCurrencies,
    staleTime: Infinity,
  });

  const updateFavoritesMutation = useMutation({
    mutationFn: saveFavoriteCurrencies,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favoriteCurrencies'] });
    },
  });

  return {
    favorites: favoritesQuery.data || [],
    isLoading: favoritesQuery.isLoading,
    updateFavorites: updateFavoritesMutation.mutate,
  };
};

export const useCurrencies = (baseCurrency: string = 'USD') => {
  const { data: exchangeRates, isLoading: ratesLoading, error } = useExchangeRates(baseCurrency);
  const { favorites, isLoading: favoritesLoading } = useFavoriteCurrencies();

  const currencies: Currency[] = exchangeRates?.rates
    ? Object.entries(exchangeRates.rates).map(([code, rate]) => ({
      code,
      name: CURRENCY_INFO[code].name,
      symbol: CURRENCY_INFO[code].symbol,
      flag: CURRENCY_INFO[code].flag,
      rate: rate as number,
      isFavorite: favorites.includes(code),
    }))
    : [];

  // Add base currency
  if (exchangeRates && !currencies.find(c => c.code === baseCurrency)) {
    currencies.unshift({
      code: baseCurrency,
      name: CURRENCY_INFO[baseCurrency]?.name || baseCurrency,
      symbol: CURRENCY_INFO[baseCurrency]?.symbol,
      flag: CURRENCY_INFO[baseCurrency].flag,
      rate: 1,
      isFavorite: favorites.includes(baseCurrency),
    });
  }

  return {
    currencies,
    favoriteCurrencies: currencies.filter(c => c.isFavorite),
    isLoading: ratesLoading || favoritesLoading,
    error,
  };
};
