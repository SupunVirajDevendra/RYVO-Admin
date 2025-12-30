import { Text, View, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Animated } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import StatCard from '../../components/dashboard/StatCard';
import EarningsChart from '../../components/dashboard/EarningsChart';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

export default function HomeScreen() {
	const router = useRouter();
	const [refreshing, setRefreshing] = useState(false);
	const fadeAnim = useRef(new Animated.Value(0)).current;
	const slideAnim = useRef(new Animated.Value(50)).current;

	useEffect(() => {
		Animated.parallel([
			Animated.timing(fadeAnim, {
				toValue: 1,
				duration: 800,
				useNativeDriver: true,
			}),
			Animated.timing(slideAnim, {
				toValue: 0,
				duration: 600,
				useNativeDriver: true,
			}),
		]).start();
	}, []);

	const stats = {
		totalCars: 5,
		activeBookings: 3,
		totalEarnings: 45250,
		rating: 4.8,
	};

	const earningsData = {
		data: [1200, 1800, 1500, 2200, 1900, 2500, 2100],
		labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
	};

	const recentActivities = [
		{
			id: '1',
			type: 'booking',
			title: 'New Booking Request',
			description: 'Honda City - 3 days',
			time: '2 hours ago',
			status: 'pending',
		},
		{
			id: '2',
			type: 'payment',
			title: 'Payment Received',
			description: 'LKR 2,500 from booking #1234',
			time: '5 hours ago',
			status: 'approved',
		},
		{
			id: '3',
			type: 'document',
			title: 'Document Approved',
			description: 'Insurance certificate verified',
			time: '1 day ago',
			status: 'approved',
		},
	];

	const quickActions = [
		{ id: '1', icon: 'car-multiple', label: 'Add Car', route: '/cars/add-car', colors: [Colors.primary[400], Colors.primary[600]] },
		{ id: '2', icon: 'file-document-outline', label: 'Upload Doc', route: '/documents/upload', colors: [Colors.secondary[300], Colors.secondary[500]] },
		{ id: '3', icon: 'chart-bar', label: 'Analytics', route: '/tabs/earnings', colors: ['#10B981', '#059669'] },
		{ id: '4', icon: 'bell-ring-outline', label: 'Alerts', route: '/tabs/settings', colors: ['#F59E0B', '#D97706'] },
	];

	const onRefresh = async () => {
		setRefreshing(true);
		setTimeout(() => {
			setRefreshing(false);
		}, 1500);
	};

	const getActivityIcon = (type: string) => {
		switch (type) {
			case 'booking': return 'calendar-clock';
			case 'payment': return 'cash-multiple';
			case 'document': return 'file-check-outline';
			default: return 'pin';
		}
	};

	return (
		<View style={styles.container}>
			{/* Premium Header */}
			<LinearGradient
				colors={[Colors.primary[500], Colors.primary[600], Colors.primary[700]]}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={styles.headerGradient}
			>
				<SafeAreaView edges={['top']}>
					<View style={styles.header}>
						<View>
							<Text style={styles.greeting}>Welcome back! 👋</Text>
							<Text style={styles.userName}>Car Owner</Text>
						</View>
						<View style={styles.headerActions}>
							<TouchableOpacity
								style={styles.notificationButton}
								onPress={() => router.push('/notifications' as any)}
							>
								<View style={styles.notificationBadge}>
									<Text style={styles.notificationCount}>3</Text>
								</View>
								<MaterialCommunityIcons name="bell-outline" size={24} color="#FFFFFF" />
							</TouchableOpacity>

						</View>
					</View>
				</SafeAreaView>
			</LinearGradient>

			<ScrollView
				showsVerticalScrollIndicator={false}
				refreshControl={
					<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary[500]} />
				}
				contentContainerStyle={styles.scrollContent}
			>
				{/* Statistics Cards */}
				<Animated.View style={[styles.statsContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
					{/* Hero Earnings Card */}
					<TouchableOpacity
						style={styles.heroCard}
						activeOpacity={0.9}
						onPress={() => router.push('/tabs/earnings')}
					>
						<LinearGradient
							colors={['#059669', '#10B981']}
							start={{ x: 0, y: 0 }}
							end={{ x: 1, y: 1 }}
							style={styles.heroGradient}
						>
							<View style={styles.heroContent}>
								<View>
									<Text style={styles.heroLabel}>Total Balance</Text>
									<Text style={styles.heroValue}>LKR {stats.totalEarnings.toLocaleString()}</Text>
									<View style={styles.heroTrend}>
										<View style={styles.trendBadge}>
											<MaterialCommunityIcons name="trending-up" size={16} color="#065F46" />
											<Text style={styles.trendText}>+12.5%</Text>
										</View>
										<Text style={styles.trendLabel}>vs last month</Text>
									</View>
								</View>
								<View style={styles.heroIconContainer}>
									<MaterialCommunityIcons name="wallet" size={32} color="#FFFFFF" />
								</View>
							</View>
							<View style={styles.heroFooter}>
								<Text style={styles.heroFooterText}>Tap to view details</Text>
								<MaterialCommunityIcons name="chevron-right" size={20} color="rgba(255,255,255,0.8)" />
							</View>
						</LinearGradient>
					</TouchableOpacity>

					{/* Secondary Stats Grid */}
					<View style={styles.statsGrid}>
						<StatCard
							icon="car"
							label="Total Cars"
							value={stats.totalCars}
							gradient={[Colors.primary[400], Colors.primary[600]]}
							style={styles.halfWidthCard}
						/>
						<View style={{ width: 16 }} />
						<StatCard
							icon="calendar-check"
							label="Active Bookings"
							value={stats.activeBookings}
							gradient={[Colors.secondary[300], Colors.secondary[500]]}
							style={styles.halfWidthCard}
						/>
					</View>

					{/* Rating Card - Optional or separate row */}
					<View style={[styles.statsGrid, { marginTop: 16 }]}>
						<StatCard
							icon="star"
							label="Overall Rating"
							value={stats.rating}
							gradient={['#F59E0B', '#D97706']}
							style={styles.fullWidthCard}
						/>
					</View>
				</Animated.View>

				{/* Quick Actions */}
				<View style={styles.section}>
					<View style={styles.sectionHeader}>
						<Text style={styles.sectionTitle}>Quick Actions</Text>
						<View style={styles.sectionDivider} />
					</View>
					<View style={styles.quickActionsGrid}>
						{quickActions.map((action) => (
							<TouchableOpacity
								key={action.id}
								style={styles.quickActionCard}
								onPress={() => router.push(action.route as any)}
								activeOpacity={0.8}
							>
								<LinearGradient
									colors={action.colors as [string, string, ...string[]]}
									start={{ x: 0, y: 0 }}
									end={{ x: 1, y: 1 }}
									style={styles.quickActionGradient}
								>
									<View style={styles.quickActionIconContainer}>
										<MaterialCommunityIcons name={action.icon as any} size={28} color="#FFFFFF" />
									</View>
									<Text style={styles.quickActionLabel}>{action.label}</Text>
									<View style={styles.quickActionArrow}>
										<MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
									</View>
								</LinearGradient>
							</TouchableOpacity>
						))}
					</View>
				</View>

				{/* Earnings Chart */}
				<View style={styles.section}>
					<EarningsChart
						data={earningsData.data}
						labels={earningsData.labels}
						period="week"
					/>
				</View>

				{/* Recent Activities */}
				<View style={styles.section}>
					<View style={styles.sectionHeader}>
						<Text style={styles.sectionTitle}>Recent Activities</Text>
						<TouchableOpacity style={styles.seeAllButton}>
							<Text style={styles.seeAllText}>See All</Text>
							<MaterialCommunityIcons name="arrow-right" size={16} color={Colors.primary[600]} />
						</TouchableOpacity>
					</View>

					{recentActivities.map((activity, index) => (
						<Card key={activity.id} style={styles.activityCard}>
							<View style={styles.activityContent}>
								<View style={[
									styles.activityIcon,
									{ backgroundColor: index % 2 === 0 ? Colors.secondary[100] : Colors.primary[100] }
								]}>
									<MaterialCommunityIcons name={getActivityIcon(activity.type) as any} size={24} color={Colors.primary[800]} />
								</View>
								<View style={styles.activityDetails}>
									<Text style={styles.activityTitle}>{activity.title}</Text>
									<Text style={styles.activityDescription}>{activity.description}</Text>
									<Text style={styles.activityTime}>{activity.time}</Text>
								</View>
								<Badge label={activity.status} status={activity.status as any} size="sm" />
							</View>
						</Card>
					))}
				</View>

				<View style={{ height: 100 }} />
			</ScrollView>

			{/* Floating Action Button */}
			<TouchableOpacity
				style={styles.fab}
				onPress={() => router.push('/cars/add-car')}
				activeOpacity={0.8}
			>
				<LinearGradient
					colors={[Colors.primary[400], Colors.primary[600]]}
					start={{ x: 0, y: 0 }}
					end={{ x: 1, y: 1 }}
					style={styles.fabGradient}
				>
					<MaterialCommunityIcons name="plus" size={32} color="#FFFFFF" />
				</LinearGradient>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#F8F9FA',
	},
	headerGradient: {
		paddingBottom: 20,
		borderBottomLeftRadius: 30,
		borderBottomRightRadius: 30,
		shadowColor: Colors.primary[500],
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.3,
		shadowRadius: 20,
		elevation: 10,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingTop: 12,
		paddingBottom: 20,
	},
	greeting: {
		fontSize: 15,
		color: 'rgba(255, 255, 255, 0.9)',
	},
	userName: {
		fontSize: 28,
		color: '#FFFFFF',
		marginTop: 4,
		fontWeight: '800',
	},
	headerActions: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	notificationButton: {
		position: 'relative',
		width: 45,
		height: 45,
		borderRadius: 22.5,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: 'rgba(255, 255, 255, 0.3)',
	},
	notificationBadge: {
		position: 'absolute',
		top: -2,
		right: -2,
		backgroundColor: Colors.error.main,
		borderRadius: 10,
		width: 20,
		height: 20,
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 2,
		borderColor: Colors.primary[500],
		zIndex: 1,
	},
	notificationCount: {
		color: '#FFFFFF',
		fontSize: 10,
		fontWeight: '700',
	},
	scrollContent: {
		paddingTop: 0,
	},
	statsContainer: {
		paddingHorizontal: 20,
		marginTop: 20,
	},
	heroCard: {
		borderRadius: 24,
		marginBottom: 20,
		shadowColor: '#10B981',
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.2,
		shadowRadius: 16,
		elevation: 8,
	},
	heroGradient: {
		borderRadius: 24,
		padding: 24,
	},
	heroContent: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
		marginBottom: 20,
	},
	heroLabel: {
		fontSize: 14,
		color: 'rgba(255, 255, 255, 0.9)',
		marginBottom: 8,
		fontWeight: '600',
	},
	heroValue: {
		fontSize: 32,
		color: '#FFFFFF',
		fontWeight: '800',
		marginBottom: 12,
	},
	heroTrend: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	trendBadge: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#FFFFFF',
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 12,
		gap: 4,
	},
	trendText: {
		fontSize: 12,
		fontWeight: '700',
		color: '#065F46',
	},
	trendLabel: {
		fontSize: 12,
		color: 'rgba(255, 255, 255, 0.8)',
	},
	heroIconContainer: {
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: 'rgba(255, 255, 255, 0.3)',
	},
	heroFooter: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		borderTopWidth: 1,
		borderTopColor: 'rgba(255, 255, 255, 0.2)',
		paddingTop: 16,
	},
	heroFooterText: {
		fontSize: 14,
		color: 'rgba(255, 255, 255, 0.9)',
		fontWeight: '600',
	},
	statsGrid: {
		flexDirection: 'row',
	},
	halfWidthCard: {
		flex: 1,
	},
	fullWidthCard: {
		width: '100%',
	},
	statsRow: {
		flexDirection: 'row',
		marginBottom: 16,
	},
	section: {
		paddingHorizontal: 20,
		marginTop: 40,
	},
	sectionHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 16,
	},
	sectionTitle: {
		fontSize: 20,
		color: Colors.text.primary,
		fontWeight: '700',
	},
	sectionDivider: {
		flex: 1,
		height: 2,
		backgroundColor: Colors.secondary[200],
		marginLeft: 16,
		borderRadius: 1,
	},
	seeAllButton: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: Colors.primary[50],
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		gap: 4
	},
	seeAllText: {
		fontSize: 14,
		color: Colors.primary[600],
		fontWeight: '600',
	},
	quickActionsGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
	},
	quickActionCard: {
		width: '48%',
		borderRadius: 16,
		overflow: 'hidden',
		marginBottom: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 6 },
		shadowOpacity: 0.15,
		shadowRadius: 12,
		elevation: 8,
	},
	quickActionGradient: {
		padding: 20,
		minHeight: 140,
		justifyContent: 'space-between',
	},
	quickActionIconContainer: {
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: 'rgba(255, 255, 255, 0.25)',
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 2,
		borderColor: 'rgba(255, 255, 255, 0.3)',
	},
	quickActionLabel: {
		fontSize: 18,
		color: '#FFFFFF',
		fontWeight: '700',
		marginTop: 8,
	},
	quickActionArrow: {
		alignSelf: 'flex-end',
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: 'rgba(255, 255, 255, 0.2)',
		justifyContent: 'center',
		alignItems: 'center',
	},
	activityCard: {
		marginBottom: 12,
	},
	activityContent: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	activityIcon: {
		width: 48,
		height: 48,
		borderRadius: 24,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 16,
	},
	activityDetails: {
		flex: 1,
	},
	activityTitle: {
		fontSize: 16,
		color: Colors.text.primary,
		fontWeight: '700',
		marginBottom: 4,
	},
	activityDescription: {
		fontSize: 14,
		color: Colors.text.secondary,
		marginBottom: 4,
	},
	activityTime: {
		fontSize: 12,
		color: Colors.text.tertiary,
		fontStyle: 'italic',
	},
	fab: {
		position: 'absolute',
		bottom: 24,
		right: 24,
		borderRadius: 32,
		shadowColor: Colors.primary[500],
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.4,
		shadowRadius: 16,
		elevation: 16,
	},
	fabGradient: {
		width: 64,
		height: 64,
		borderRadius: 32,
		justifyContent: 'center',
		alignItems: 'center',
	},
});
