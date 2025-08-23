import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	useEffect(() => {
		SplashScreen.hide();
	}, []);


	return (
		<SafeAreaView style={{ flex: 1 }}>
			<Stack screenOptions={{
				headerShown: false,
				contentStyle: { backgroundColor: 'transparent' },
			}} />
		</SafeAreaView>
	);
}

