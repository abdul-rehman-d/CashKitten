import { useRouter } from 'expo-router';
import { Text, View, Button } from "react-native";

export default function Home() {
	const router = useRouter();
	return (
		<View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
			<Text>Hello from Home</Text>
			<Button title="Go to About" onPress={() => router.push('/about')} />
		</View>
	);
}

