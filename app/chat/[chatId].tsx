import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatDetailScreen() {
	const { chatId } = useLocalSearchParams<{ chatId?: string }>();

	return (
		<View>
			<Text>Chat {chatId ?? ""}</Text>
		</View>
	);
}
