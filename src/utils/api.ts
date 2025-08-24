import { ExchangeRatesResponse, CurrencyInfo } from "../types";
import currenciesData from "../data/currencies.json";

const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

export const fetchExchangeRates = async (
	baseCurrency: string = "USD",
): Promise<ExchangeRatesResponse> => {
	const response = await fetch(`${BASE_URL}/${baseCurrency}`);
	if (!response.ok) {
		throw new Error("Failed to fetch exchange rates");
	}
	console.log("Exchange rates fetched successfully");
	const data = await response.json();
	return data;
};

export const CURRENCY_INFO: CurrencyInfo = currenciesData.reduce((acc, curr) => {
	acc[curr.code] = {
		...curr,
	};
	return acc;
}, {} as CurrencyInfo);
