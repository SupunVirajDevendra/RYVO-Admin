import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Colors } from '../../constants/colors';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export default function LoginScreen() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);

	const handleLogin = async () => {
		setLoading(true);
		// Simulate login delay
		setTimeout(() => {
			setLoading(false);
			router.replace('/tabs/home');
		}, 1500);
	};

	return (
		<View style={styles.container}>
			<LinearGradient
				colors={[Colors.primary[500], Colors.primary[700]]}
				style={styles.headerBackground}
			/>

			<SafeAreaView style={styles.safeArea}>
				<KeyboardAvoidingView
					behavior={Platform.OS === "ios" ? "padding" : "height"}
					style={styles.keyboardView}
				>
					<ScrollView
						contentContainerStyle={styles.scrollContent}
						showsVerticalScrollIndicator={false}
					>
						{/* Header Content */}
						<View style={styles.header}>
							<View style={styles.logoContainer}>
								<MaterialCommunityIcons name="car-connected" size={48} color={Colors.primary[500]} />
							</View>
							<Text style={styles.appName}>RYVO</Text>
							<Text style={styles.welcomeText}>Welcome Back!</Text>
							<Text style={styles.subtitleText}>Sign in to manage your fleet</Text>
						</View>

						{/* Login Form */}
						<View style={styles.formCard}>
							<Input
								label="Email Address"
								placeholder="Enter your email"
								value={email}
								onChangeText={setEmail}
								keyboardType="email-address"
								autoCapitalize="none"
								leftIcon="email-outline"
							/>

							<Input
								label="Password"
								placeholder="Enter your password"
								value={password}
								onChangeText={setPassword}
								secureTextEntry
								leftIcon="lock-outline"
							/>

							<TouchableOpacity
								style={styles.forgotPassword}
								onPress={() => router.push('/auth/forgot-password')}
							>
								<Text style={styles.forgotPasswordText}>Forgot Password?</Text>
							</TouchableOpacity>

							<Button
								title="Sign In"
								onPress={handleLogin}
								loading={loading}
								fullWidth
								size="lg"
							/>

							<View style={styles.dividerContainer}>
								<View style={styles.divider} />
								<Text style={styles.dividerText}>OR</Text>
								<View style={styles.divider} />
							</View>

							<View style={styles.socialButtons}>
								<TouchableOpacity style={styles.socialButton}>
									<MaterialCommunityIcons name="google" size={24} color="#DB4437" />
								</TouchableOpacity>
								<TouchableOpacity style={styles.socialButton}>
									<MaterialCommunityIcons name="apple" size={24} color="#000000" />
								</TouchableOpacity>
							</View>

							<View style={styles.footer}>
								<Text style={styles.footerText}>Don't have an account? </Text>
								<TouchableOpacity onPress={() => router.push('/auth/signup')}>
									<Text style={styles.signupText}>Sign Up</Text>
								</TouchableOpacity>
							</View>
						</View>
					</ScrollView>
				</KeyboardAvoidingView>
			</SafeAreaView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background.secondary,
	},
	headerBackground: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		height: '50%',
	},
	safeArea: {
		flex: 1,
	},
	keyboardView: {
		flex: 1,
	},
	scrollContent: {
		flexGrow: 1,
		paddingHorizontal: 24,
		paddingBottom: 24,
		justifyContent: 'center',
	},
	header: {
		alignItems: 'center',
		marginBottom: 32,
		marginTop: 10,
	},
	logoContainer: {
		width: 80,
		height: 80,
		backgroundColor: '#FFFFFF',
		borderRadius: 40,
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.2,
		shadowRadius: 8,
		elevation: 8,
	},
	appName: {
		fontSize: 32,
		fontWeight: '800',
		color: '#FFFFFF',
		marginBottom: 8,
		letterSpacing: 1,
	},
	welcomeText: {
		fontSize: 24,
		fontWeight: '700',
		color: 'rgba(255, 255, 255, 0.9)',
		marginBottom: 8,
	},
	subtitleText: {
		fontSize: 16,
		color: 'rgba(255, 255, 255, 0.8)',
	},
	formCard: {
		backgroundColor: '#FFFFFF',
		borderRadius: 24,
		padding: 24,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.1,
		shadowRadius: 12,
		elevation: 5,
	},
	forgotPassword: {
		alignSelf: 'flex-end',
		marginBottom: 24,
	},
	forgotPasswordText: {
		color: Colors.primary[600],
		fontWeight: '600',
		fontSize: 14,
	},
	dividerContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginVertical: 24,
	},
	divider: {
		flex: 1,
		height: 1,
		backgroundColor: Colors.border.light,
	},
	dividerText: {
		marginHorizontal: 16,
		color: Colors.text.tertiary,
		fontWeight: '600',
		fontSize: 12,
	},
	socialButtons: {
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 16,
		marginBottom: 24,
	},
	socialButton: {
		width: 50,
		height: 50,
		borderRadius: 25,
		backgroundColor: Colors.background.secondary,
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: Colors.border.light,
	},
	footer: {
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
	},
	footerText: {
		color: Colors.text.secondary,
		fontSize: 14,
	},
	signupText: {
		color: Colors.primary[600],
		fontWeight: '700',
		fontSize: 14,
	},
});
