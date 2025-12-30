import { Text, View, StyleSheet, ScrollView, TouchableOpacity, Switch, Image } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

export default function SettingsScreen() {
	const router = useRouter();
	const [notificationsEnabled, setNotificationsEnabled] = useState(true);
	const [biometricEnabled, setBiometricEnabled] = useState(false);
	const [darkModeEnabled, setDarkModeEnabled] = useState(false);

	const menuItems = [
		{
			title: 'Account',
			data: [
				{ id: 'profile', icon: 'account-edit-outline', label: 'Edit Profile', route: '/profile/edit' },
				{ id: 'wallet', icon: 'wallet-outline', label: 'Payment Methods', route: '/profile/wallet' },
				{ id: 'documents', icon: 'file-document-outline', label: 'My Documents', route: '/tabs/documents' },
			]
		},
		{
			title: 'Preferences',
			data: [
				{
					id: 'notifications',
					icon: 'bell-outline',
					label: 'Push Notifications',
					type: 'toggle',
					value: notificationsEnabled,
					onToggle: () => setNotificationsEnabled(!notificationsEnabled)
				},
				{
					id: 'theme',
					icon: 'theme-light-dark',
					label: 'Dark Mode',
					type: 'toggle',
					value: darkModeEnabled,
					onToggle: () => setDarkModeEnabled(!darkModeEnabled)
				},
				{ id: 'language', icon: 'translate', label: 'Language', value: 'English (US)' },
			]
		},
		{
			title: 'Security',
			data: [
				{
					id: 'biometric',
					icon: 'fingerprint',
					label: 'Biometric Login',
					type: 'toggle',
					value: biometricEnabled,
					onToggle: () => setBiometricEnabled(!biometricEnabled)
				},
				{ id: 'password', icon: 'lock-outline', label: 'Change Password', route: '/auth/forgot-password' },
			]
		},
		{
			title: 'Support',
			data: [
				{ id: 'help', icon: 'help-circle-outline', label: 'Help Center', route: '/support/help' },
				{ id: 'privacy', icon: 'shield-check-outline', label: 'Privacy Policy', route: '/support/privacy' },
				{ id: 'terms', icon: 'file-sign', label: 'Terms of Service', route: '/support/terms' },
			]
		},
	];

	const handleLogout = () => {
		// Implement logout logic here
		router.replace('/auth/login');
	};

	return (
		<SafeAreaView style={styles.container} edges={['top']}>
			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Profile Header */}
				<View style={styles.header}>
					<View style={styles.profileInfo}>
						<LinearGradient
							colors={[Colors.primary[400], Colors.primary[600]]}
							style={styles.avatarContainer}
						>
							<Text style={styles.avatarText}>CO</Text>
							<View style={styles.editBadge}>
								<MaterialCommunityIcons name="pencil" size={12} color="#FFFFFF" />
							</View>
						</LinearGradient>
						<View>
							<Text style={styles.userName}>Car Owner</Text>
							<Text style={styles.userEmail}>owner@knect.com</Text>
							<View style={styles.ratingContainer}>
								<MaterialCommunityIcons name="star" size={14} color="#F59E0B" />
								<Text style={styles.ratingText}>4.8 Rating</Text>
							</View>
						</View>
					</View>
				</View>

				{/* Upgrade Banner */}
				<TouchableOpacity style={styles.upgradeBanner} activeOpacity={0.9}>
					<LinearGradient
						colors={[Colors.secondary[400], Colors.secondary[600]]}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 1 }}
						style={styles.upgradeGradient}
					>
						<View style={styles.upgradeContent}>
							<View style={styles.upgradeIcon}>
								<MaterialCommunityIcons name="crown" size={24} color="#FFD700" />
							</View>
							<View style={styles.upgradeTextContainer}>
								<Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
								<Text style={styles.upgradeSubtitle}>Get lower fees & priority support</Text>
							</View>
							<MaterialCommunityIcons name="chevron-right" size={24} color="#FFFFFF" />
						</View>
					</LinearGradient>
				</TouchableOpacity>

				{/* Settings Sections */}
				<View style={styles.content}>
					{menuItems.map((section) => (
						<View key={section.title} style={styles.section}>
							<Text style={styles.sectionTitle}>{section.title}</Text>
							<View style={styles.sectionCard}>
								{section.data.map((item, index) => (
									<View key={item.id}>
										<TouchableOpacity
											style={styles.menuItem}
											onPress={() => item.route && router.push(item.route as any)}
											disabled={item.type === 'toggle'}
										>
											<View style={[styles.menuIcon, { backgroundColor: Colors.primary[50] }]}>
												<MaterialCommunityIcons name={item.icon as any} size={22} color={Colors.primary[600]} />
											</View>
											<View style={styles.menuContent}>
												<Text style={styles.menuLabel}>{item.label}</Text>
												{item.value && typeof item.value === 'string' && (
													<Text style={styles.menuValue}>{item.value}</Text>
												)}
											</View>

											{item.type === 'toggle' ? (
												<Switch
													value={item.value as boolean}
													onValueChange={item.onToggle}
													trackColor={{ false: Colors.gray[300], true: Colors.primary[300] }}
													thumbColor={item.value ? Colors.primary[600] : '#f4f3f4'}
												/>
											) : (
												<MaterialCommunityIcons name="chevron-right" size={20} color={Colors.text.tertiary} />
											)}
										</TouchableOpacity>
										{index < section.data.length - 1 && <View style={styles.separator} />}
									</View>
								))}
							</View>
						</View>
					))}

					{/* Logout Button */}
					<TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
						<MaterialCommunityIcons name="logout" size={20} color={Colors.error.main} />
						<Text style={styles.logoutText}>Log Out</Text>
					</TouchableOpacity>

					<Text style={styles.versionText}>Version 1.0.0 (Build 124)</Text>
				</View>

				<View style={{ height: 100 }} />
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background.secondary,
	},
	header: {
		backgroundColor: Colors.background.primary,
		paddingHorizontal: 20,
		paddingVertical: 24,
		borderBottomLeftRadius: 30,
		borderBottomRightRadius: 30,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.05,
		shadowRadius: 10,
		elevation: 5,
		zIndex: 1,
	},
	profileInfo: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	avatarContainer: {
		width: 70,
		height: 70,
		borderRadius: 35,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 16,
		position: 'relative',
	},
	avatarText: {
		fontSize: 24,
		fontWeight: '700',
		color: '#FFFFFF',
	},
	editBadge: {
		position: 'absolute',
		bottom: 0,
		right: 0,
		backgroundColor: Colors.secondary[500],
		width: 24,
		height: 24,
		borderRadius: 12,
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 2,
		borderColor: '#FFFFFF',
	},
	userName: {
		fontSize: 22,
		fontWeight: '700',
		color: Colors.text.primary,
		marginBottom: 4,
	},
	userEmail: {
		fontSize: 14,
		color: Colors.text.secondary,
		marginBottom: 8,
	},
	ratingContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: Colors.warning.light,
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 12,
		alignSelf: 'flex-start',
	},
	ratingText: {
		fontSize: 12,
		fontWeight: '700',
		color: Colors.warning.dark,
		marginLeft: 4,
	},
	upgradeBanner: {
		marginHorizontal: 20,
		marginTop: 24,
		borderRadius: 16,
		overflow: 'hidden',
		shadowColor: Colors.secondary[500],
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.2,
		shadowRadius: 16,
		elevation: 8,
	},
	upgradeGradient: {
		padding: 16,
	},
	upgradeContent: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	upgradeIcon: {
		width: 40,
		height: 40,
		borderRadius: 20,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	upgradeTextContainer: {
		flex: 1,
	},
	upgradeTitle: {
		fontSize: 16,
		fontWeight: '700',
		color: '#FFFFFF',
		marginBottom: 2,
	},
	upgradeSubtitle: {
		fontSize: 12,
		color: 'rgba(255, 255, 255, 0.9)',
	},
	content: {
		padding: 20,
	},
	section: {
		marginBottom: 24,
	},
	sectionTitle: {
		fontSize: 14,
		fontWeight: '600',
		color: Colors.text.tertiary,
		marginBottom: 8,
		marginLeft: 4,
		textTransform: 'uppercase',
		letterSpacing: 1,
	},
	sectionCard: {
		backgroundColor: Colors.background.card,
		borderRadius: 16,
		overflow: 'hidden',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 4,
		elevation: 2,
	},
	menuItem: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 16,
	},
	menuIcon: {
		width: 40,
		height: 40,
		borderRadius: 12,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	menuContent: {
		flex: 1,
	},
	menuLabel: {
		fontSize: 16,
		fontWeight: '600',
		color: Colors.text.primary,
	},
	menuValue: {
		fontSize: 14,
		color: Colors.text.tertiary,
		marginTop: 2,
	},
	separator: {
		height: 1,
		backgroundColor: Colors.border.light,
		marginLeft: 68,
	},
	logoutButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: Colors.error.light,
		paddingVertical: 16,
		borderRadius: 16,
		marginTop: 8,
		borderWidth: 1,
		borderColor: Colors.error.light,
	},
	logoutText: {
		fontSize: 16,
		fontWeight: '700',
		color: Colors.error.main,
		marginLeft: 8,
	},
	versionText: {
		textAlign: 'center',
		fontSize: 12,
		color: Colors.text.tertiary,
		marginTop: 24,
	},
});
