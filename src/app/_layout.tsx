import { Drawer } from 'expo-router/drawer';
// import * as SplashScreen from 'expo-splash-screen';
// import { useEffect } from 'react';
import { GestureHandlerRootView, Pressable } from 'react-native-gesture-handler';
import { Text } from 'react-native';
import { DrawerHeaderProps } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuClosed from '../assets/icons/menu-closed.svg';

// SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	// useEffect(() => {
	// 	SplashScreen.hide();
	// }, []);


	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<Drawer screenOptions={{
				header: CustomHeader,
			}}>
				<Drawer.Screen
					name="index"
					options={{
						drawerLabel: 'Home',
						title: 'CashKitten',
					}}
				/>
				<Drawer.Screen
					name="about"
					options={{
						drawerLabel: 'About',
						title: 'About CashKitten',
					}}
				/>
				<Drawer.Screen
					name="settings"
					options={{
						drawerLabel: 'Settings',
						title: 'Settings',
					}}
				/>
			</Drawer>
		</GestureHandlerRootView>
	);
}

function CustomHeader(props: DrawerHeaderProps) {
	return (
		<SafeAreaView edges={['top']} style={{ flexDirection: "row", alignItems: "center", gap: 20, padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc', backgroundColor: 'transparent' }}>

			<Pressable onPress={props.navigation.toggleDrawer} style={{ padding: 5 }}>
				<MenuClosed width={20} height={20} fill="#000000" />
			</Pressable>
			<Text style={{
				fontSize: 20,
			}}>{props.options.title}</Text>
		</SafeAreaView>
	)
}

