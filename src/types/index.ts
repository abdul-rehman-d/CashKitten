export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  rate: number;
  isFavorite: boolean;
}

export interface ExchangeRatesResponse {
  base: string;
  date: string;
  rates: Record<string, number>;
}

export interface CurrencyInfo {
  [code: string]: {
    code: string;
    name: string;
    flag: string;
    symbol: string;
  };
}

export type RootStackParamList = {
  Home: undefined;
  AddCurrency: undefined;
  Settings: undefined;
  History: undefined;
};
