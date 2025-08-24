import { ScrollView, Image, Text, TextInput, View, StyleSheet } from "react-native";
import { useCallback, useEffect, useState } from "react";
import { useCurrencies } from "../hooks/useCurrency";

export default function Home() {
	const { favoriteCurrencies, isLoading } = useCurrencies();

	return (
		<View style={styles.mainContainer}>
			{isLoading ? (
				<View style={styles.loadingContainer}>
					<Text>Loading...</Text>
				</View>
			) : (
				<Favorites favoriteCurrencies={favoriteCurrencies} />
			)}
		</View>
	);
}

function Favorites({ favoriteCurrencies }: {
	favoriteCurrencies: ReturnType<typeof useCurrencies>['favoriteCurrencies'];
}) {
	const [values, setValues] = useState(() => {
		const initial: Record<string, string> = {};
		const baseCurrency = favoriteCurrencies[0];
		favoriteCurrencies.forEach(c => {
			initial[c.code] = baseCurrency.code === c.code ? "1" : `${(c.rate / baseCurrency.rate).toFixed(2)}`;
		});
		return initial;
	});

	const handleInputChange = useCallback((code: string, text: string) => {
		setValues(_ => {
			const next: Record<string, string> = {};
			const baseCurrency = favoriteCurrencies.find(c => c.code === code);
			const multiplier = (parseFloat(text) || 0) / (baseCurrency ? baseCurrency.rate : 1);
			favoriteCurrencies.forEach(c => {
				next[c.code] = c.code === code ? text : `${(c.rate * multiplier).toFixed(2)}`;
			});
			return next;
		});
	}, [favoriteCurrencies]);

	return (
		<ScrollView contentContainerStyle={{ gap: 20 }} keyboardShouldPersistTaps="handled">
			{favoriteCurrencies.map(item => (
				<View key={item.code} style={styles.itemContainer}>
					{item.flag ? (
						<Image source={{ uri: item.flag }} style={styles.image} />
					) : (
						<View style={styles.emptyFlag}>
							<Text>🏳️</Text>
						</View>
					)}
					<Text style={styles.textSymbol}>{item.symbol}</Text>
					<Text style={styles.textCode}>{item.code}</Text>
					<TextInput
						style={styles.input}
						keyboardType="numeric"
						value={values[item.code]}
						onChangeText={text => handleInputChange(item.code, text)}
						placeholder="0"
					/>
				</View>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		padding: 16,
	},
	loadingContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},

	scrollViewContent: {
		gap: 20,
	},

	itemContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
	},
	image: {
		width: 32,
		height: 24,
	},
	emptyFlag: {
		width: 32,
		height: 24,
		backgroundColor: "#ccc",
		justifyContent: "center",
		alignItems: "center",
	},
	textSymbol: {
		fontSize: 18,
	},
	textCode: {
		fontSize: 16,
		width: 40,
	},
	input: {
		borderWidth: 1,
		borderColor: "#ccc",
		borderRadius: 6,
		padding: 8,
		minWidth: 80,
		fontSize: 16,
		backgroundColor: "#fff",
	},

});

