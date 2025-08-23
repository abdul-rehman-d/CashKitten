import { useRouter } from 'expo-router';
import { Text, View, Button } from "react-native";
import MenuClosed from "../assets/icons/menu-closed.svg";

export default function Home() {
	const router = useRouter();
	return (
		<View style={{ flex: 1 }}>
			<View style={{
				flexDirection: 'row',
				padding: 10,
				alignItems: 'center',
				justifyContent: 'space-between',
				borderBottomWidth: 1,
				borderBottomColor: '#ccc',
			}}>
				<Text style={{ fontSize: 20, fontWeight: 'bold' }}>CashKitten</Text>
				<MenuClosed width={24} height={24} fill="#000000" />
			</View>
			<View style={{
				flex: 1,
				alignItems: 'center',
				justifyContent: 'center',
			}} >
				<Text>Hello from Home</Text>
				<Button title="Go to About" onPress={() => router.push('/about')} />
			</View>
		</View>
	);
}

