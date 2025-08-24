import { FlatList, Image, Text, View } from "react-native";
import { CURRENCY_INFO } from "../utils/api";

export default function Home() {
	return (
		<View style={{
			flex: 1,
			padding: 16,
			gap: 20,
		}} >
			<Text>Hello from Home</Text>
			<FlatList
				data={Object.values(CURRENCY_INFO)}
				keyExtractor={(item) => item.code}
				renderItem={({ item }) => (
					<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
						{item.flag ? (
							<Image source={{ uri: item.flag }} style={{ width: 32, height: 24 }} />
						) : (
							<View style={{ width: 32, height: 24, backgroundColor: "#ccc", justifyContent: "center", alignItems: "center" }}>
								<Text>🏳️</Text>
							</View>
						)}
						<Text>{item.code}</Text>
						<Text>{item.name}</Text>
					</View>
				)}
			/>
		</View>
	);
}

