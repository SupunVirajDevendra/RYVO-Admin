import { View, Text, StyleSheet, Dimensions, Animated, Easing } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
	const router = useRouter();

	// Animation Values (Standard Animated API)
	const iconScale = useRef(new Animated.Value(0)).current;
	const iconTranslateX = useRef(new Animated.Value(-width)).current;
	const textOpacity = useRef(new Animated.Value(0)).current;
	const textTranslateY = useRef(new Animated.Value(20)).current;
	const progressWidth = useRef(new Animated.Value(0)).current;
	const pulseScale = useRef(new Animated.Value(1)).current;
	const pulseOpacity = useRef(new Animated.Value(0.4)).current;

	useEffect(() => {
		// 1. Icon Drives in
		Animated.parallel([
			Animated.spring(iconTranslateX, {
				toValue: 0,
				friction: 6,
				tension: 40,
				useNativeDriver: true,
			}),
			Animated.timing(iconScale, {
				toValue: 1,
				duration: 800,
				useNativeDriver: true,
			})
		]).start();

		// 2. Start Pulse Effect Loop
		Animated.loop(
			Animated.parallel([
				Animated.timing(pulseScale, {
					toValue: 1.5,
					duration: 1500,
					useNativeDriver: true,
				}),
				Animated.timing(pulseOpacity, {
					toValue: 0,
					duration: 1500,
					useNativeDriver: true,
				})
			])
		).start();

		// 3. Text Reveals
		Animated.sequence([
			Animated.delay(600),
			Animated.parallel([
				Animated.timing(textOpacity, {
					toValue: 1,
					duration: 800,
					useNativeDriver: true,
				}),
				Animated.spring(textTranslateY, {
					toValue: 0,
					useNativeDriver: true,
				})
			])
		]).start();

		// 4. Progress Bar Fills
		Animated.sequence([
			Animated.delay(400),
			Animated.timing(progressWidth, {
				toValue: width * 0.7,
				duration: 2500,
				easing: Easing.bezier(0.25, 0.1, 0.25, 1),
				useNativeDriver: false, // Width cannot use native driver
			})
		]).start(({ finished }) => {
			if (finished) {
				router.replace('/auth/login');
			}
		});

	}, []);

	return (
		<View style={styles.container}>
			<LinearGradient
				colors={[Colors.primary[600], Colors.primary[800]]}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.gradient}
			>
				<SafeAreaView style={styles.safeArea}>
					<View style={styles.content}>
						{/* Pulse Effect Background */}
						<Animated.View
							style={[
								styles.pulseCircle,
								{
									transform: [{ scale: pulseScale }],
									opacity: pulseOpacity
								}
							]}
						/>

						{/* Animated Icon */}
						<Animated.View
							style={[
								styles.iconContainer,
								{
									transform: [
										{ translateX: iconTranslateX },
										{ scale: iconScale }
									]
								}
							]}
						>
							<MaterialCommunityIcons name="car-connected" size={64} color={Colors.primary[600]} />
						</Animated.View>

						{/* Animated Text */}
						<Animated.View
							style={[
								styles.textContainer,
								{
									opacity: textOpacity,
									transform: [{ translateY: textTranslateY }]
								}
							]}
						>
							<Text style={styles.appName}>RYVO</Text>
							<Text style={styles.tagline}>Connected Mobility</Text>
						</Animated.View>

						{/* Loading Bar */}
						<View style={styles.progressContainer}>
							<Animated.View
								style={[
									styles.progressBar,
									{ width: progressWidth }
								]}
							/>
						</View>
					</View>
				</SafeAreaView>
			</LinearGradient>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	gradient: {
		flex: 1,
	},
	safeArea: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
	content: {
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
	},
	pulseCircle: {
		position: 'absolute',
		width: 200,
		height: 200,
		borderRadius: 100,
		backgroundColor: 'rgba(255, 255, 255, 0.1)',
		top: '25%',
		marginTop: -60,
	},
	iconContainer: {
		width: 120,
		height: 120,
		borderRadius: 60,
		backgroundColor: '#FFFFFF',
		justifyContent: 'center',
		alignItems: 'center',
		elevation: 20,
		shadowColor: 'black',
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.3,
		shadowRadius: 20,
		marginBottom: 40,
		zIndex: 10,
	},
	textContainer: {
		alignItems: 'center',
		marginBottom: 80,
	},
	appName: {
		fontSize: 48,
		fontWeight: '900',
		color: '#FFFFFF',
		letterSpacing: 2,
		marginBottom: 8,
		textShadowColor: 'rgba(0,0,0,0.2)',
		textShadowOffset: { width: 0, height: 2 },
		textShadowRadius: 4,
	},
	tagline: {
		fontSize: 16,
		color: 'rgba(255, 255, 255, 0.7)',
		letterSpacing: 4,
		textTransform: 'uppercase',
		fontWeight: '500',
	},
	progressContainer: {
		height: 6,
		width: width * 0.7,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
		borderRadius: 3,
		overflow: 'hidden',
	},
	progressBar: {
		height: '100%',
		backgroundColor: '#FFFFFF',
		borderRadius: 3,
	},
});
