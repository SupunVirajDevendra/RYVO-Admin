import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

// Mock Data Types
type BookingStage = 'request' | 'docs_pending' | 'docs_verified' | 'car_arrived' | 'trip_active' | 'completed';

interface Booking {
    id: string;
    customerName: string;
    startDate: string;
    endDate: string;
    status: BookingStage;
    amount: number;
}

export default function CarDetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    // Mock Car State
    const [carStatus, setCarStatus] = useState<'active' | 'maintenance' | 'booked'>('active');
    const [statusModalVisible, setStatusModalVisible] = useState(false);

    // Mock Bookings
    const [bookings, setBookings] = useState<Booking[]>([
        {
            id: 'b1',
            customerName: 'John Doe',
            startDate: '2025-01-05',
            endDate: '2025-01-08',
            status: 'docs_verified',
            amount: 15000,
        },
        {
            id: 'b2',
            customerName: 'Alice Smith',
            startDate: '2025-01-12',
            endDate: '2025-01-15',
            status: 'request',
            amount: 12000,
        }
    ]);

    // Booking Stages Definition
    const stages: { key: BookingStage; label: string; icon: any; color: string }[] = [
        { key: 'request', label: 'Request', icon: 'file-document-outline', color: Colors.primary[500] },
        { key: 'docs_verified', label: 'Docs Verified', icon: 'file-check-outline', color: Colors.secondary[500] },
        { key: 'car_arrived', label: 'Car Arrived', icon: 'car-side', color: '#10B981' },
        { key: 'trip_active', label: 'Trip Active', icon: 'steering', color: '#F59E0B' },
        { key: 'completed', label: 'Completed', icon: 'flag-checkered', color: Colors.text.tertiary },
    ];

    const getStageIndex = (status: BookingStage) => stages.findIndex(s => s.key === status);

    const handleUpdateBookingStatus = (bookingId: string, currentStatus: BookingStage) => {
        const nextStageMap: Record<string, BookingStage> = {
            'request': 'docs_verified',
            'docs_verified': 'car_arrived',
            'car_arrived': 'trip_active',
            'trip_active': 'completed',
        };

        const nextStage = nextStageMap[currentStatus];
        if (!nextStage) return;

        Alert.alert(
            "Update Booking Stage",
            `Advance status to ${stages.find(s => s.key === nextStage)?.label}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Confirm",
                    onPress: () => {
                        setBookings(prev => prev.map(b =>
                            b.id === bookingId ? { ...b, status: nextStage } : b
                        ));
                    }
                }
            ]
        );
    };

    const StatusOption = ({ status, icon, color, label }: any) => (
        <TouchableOpacity
            style={styles.statusOption}
            onPress={() => {
                setCarStatus(status);
                setStatusModalVisible(false);
            }}
        >
            <View style={[styles.statusOptionIcon, { backgroundColor: color + '20' }]}>
                <MaterialCommunityIcons name={icon} size={24} color={color} />
            </View>
            <Text style={styles.statusOptionLabel}>{label}</Text>
            {carStatus === status && (
                <MaterialCommunityIcons name="check-circle" size={24} color={Colors.primary[500]} />
            )}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.primary[500], Colors.primary[700]]}
                style={styles.headerBackground}
            />
            <Stack.Screen options={{ headerShown: false }} />

            <SafeAreaView style={styles.safeArea} edges={['top']}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Car Details</Text>
                    <TouchableOpacity onPress={() => { }}>
                        <MaterialCommunityIcons name="dots-vertical" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    {/* Car Info Card */}
                    <View style={styles.carInfoCard}>
                        <View style={styles.carImageContainer}>
                            <MaterialCommunityIcons name="car" size={80} color={Colors.primary[200]} />
                        </View>
                        <View style={styles.carDetails}>
                            <Text style={styles.carName}>Honda City</Text>
                            <Text style={styles.carPlate}>MH 01 AB 1234</Text>
                            <View style={styles.statusBadgeContainer}>
                                <TouchableOpacity
                                    style={[
                                        styles.statusButton,
                                        { backgroundColor: carStatus === 'active' ? '#10B981' : carStatus === 'maintenance' ? '#F59E0B' : Colors.primary[500] }
                                    ]}
                                    onPress={() => setStatusModalVisible(true)}
                                >
                                    <MaterialCommunityIcons
                                        name={carStatus === 'active' ? 'check-circle' : carStatus === 'maintenance' ? 'wrench' : 'calendar-check'}
                                        size={16}
                                        color="#FFFFFF"
                                    />
                                    <Text style={styles.statusButtonText}>
                                        {carStatus === 'active' ? 'Available' : carStatus === 'maintenance' ? 'Maintenance' : 'Booked'}
                                    </Text>
                                    <MaterialCommunityIcons name="chevron-down" size={16} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Quick Stats */}
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>4.8</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={[styles.statItem, styles.statBorder]}>
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Trips</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>45k</Text>
                            <Text style={styles.statLabel}>Earned</Text>
                        </View>
                    </View>

                    {/* Bookings Section */}
                    <Text style={styles.sectionTitle}>Active Bookings</Text>
                    {bookings.map((booking) => {
                        const currentStageIndex = getStageIndex(booking.status);

                        return (
                            <View key={booking.id} style={styles.bookingCard}>
                                <View style={styles.bookingHeader}>
                                    <View>
                                        <Text style={styles.customerName}>{booking.customerName}</Text>
                                        <Text style={styles.bookingDate}>{booking.startDate} - {booking.endDate}</Text>
                                    </View>
                                    <Badge label={`LKR ${booking.amount}`} status="info" size="sm" />
                                </View>

                                {/* Stepper */}
                                <View style={styles.stepperContainer}>
                                    <View style={styles.stepperLine} />
                                    {stages.map((stage, index) => {
                                        const isActive = index <= currentStageIndex;
                                        const isCurrent = index === currentStageIndex;

                                        if (index > 3) return null; // Show only first 4 steps to fit

                                        return (
                                            <View key={stage.key} style={styles.stepWrapper}>
                                                <View
                                                    style={[
                                                        styles.stepDot,
                                                        isActive && { backgroundColor: stage.color, borderColor: stage.color },
                                                        isCurrent && styles.stepDotPulse
                                                    ]}
                                                >
                                                    <MaterialCommunityIcons
                                                        name={stage.icon}
                                                        size={12}
                                                        color={isActive ? '#FFFFFF' : Colors.gray[400]}
                                                    />
                                                </View>
                                                <Text style={[styles.stepLabel, isActive && { color: stage.color }]}>
                                                    {stage.label.split(' ')[0]}
                                                </Text>
                                            </View>
                                        );
                                    })}
                                </View>

                                {/* Action Button */}
                                {booking.status !== 'completed' && (
                                    <Button
                                        title={`Mark as ${stages[getStageIndex(booking.status) + 1]?.label || 'Next Stage'}`}
                                        onPress={() => handleUpdateBookingStatus(booking.id, booking.status)}
                                        size="sm"
                                        fullWidth
                                        style={styles.actionButton}
                                    />
                                )}
                            </View>
                        );
                    })}

                    {/* Calendar / Schedule Placeholder */}
                    <View style={styles.calendarSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Availability Calendar</Text>
                            <TouchableOpacity>
                                <Text style={styles.seeAllText}>View All</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.calendarCard}>
                            <View style={styles.calendarRow}>
                                {[...Array(7)].map((_, i) => (
                                    <View key={i} style={[styles.calendarDay, i === 2 && styles.calendarDayActive]}>
                                        <Text style={[styles.dayName, i === 2 && styles.contentWhite]}>{['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}</Text>
                                        <Text style={[styles.dayNum, i === 2 && styles.contentWhite]}>{10 + i}</Text>
                                        {i === 2 && <View style={styles.dot} />}
                                    </View>
                                ))}
                            </View>
                            <View style={styles.eventItem}>
                                <View style={styles.eventTime}>
                                    <Text style={styles.timeText}>10:00 AM</Text>
                                    <Text style={styles.timeText}>10 Jan</Text>
                                </View>
                                <View style={styles.eventContent}>
                                    <Text style={styles.eventTitle}>Vehicle Inspection</Text>
                                    <Text style={styles.eventSubtitle}>Scheduled maintenance check</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={{ height: 100 }} />
                </ScrollView>
            </SafeAreaView>

            {/* Status Change Modal */}
            <Modal
                transparent
                visible={statusModalVisible}
                animationType="fade"
                onRequestClose={() => setStatusModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setStatusModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Update Car Status</Text>
                        <StatusOption
                            status="active"
                            label="Available"
                            icon="check-circle"
                            color="#10B981"
                        />
                        <StatusOption
                            status="maintenance"
                            label="Maintenance"
                            icon="wrench"
                            color="#F59E0B"
                        />
                        <StatusOption
                            status="booked"
                            label="Booked / Busy"
                            icon="calendar-lock"
                            color={Colors.primary[500]}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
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
        height: 180,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    backButton: {
        padding: 4,
    },
    scrollContent: {
        padding: 20,
    },
    carInfoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 20,
    },
    carImageContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.secondary[50], // Light blue bg
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    carDetails: {
        flex: 1,
    },
    carName: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 4,
    },
    carPlate: {
        fontSize: 14,
        color: Colors.text.secondary,
        marginBottom: 8,
    },
    statusBadgeContainer: {
        alignSelf: 'flex-start',
    },
    statusButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    statusButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        justifyContent: 'space-around',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statBorder: {
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: Colors.border.light,
    },
    statValue: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        color: Colors.text.tertiary,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 16,
    },
    bookingCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    bookingHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    customerName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 4,
    },
    bookingDate: {
        fontSize: 13,
        color: Colors.text.secondary,
    },
    stepperContainer: {
        position: 'relative',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    stepperLine: {
        position: 'absolute',
        top: 14,
        left: 20,
        right: 20,
        height: 2,
        backgroundColor: Colors.gray[200],
        zIndex: -1,
    },
    stepWrapper: {
        alignItems: 'center',
        width: 60,
    },
    stepDot: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: Colors.gray[300],
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 6,
    },
    stepDotPulse: {
        borderColor: Colors.primary[500],
        transform: [{ scale: 1.1 }],
    },
    stepLabel: {
        fontSize: 10,
        color: Colors.text.tertiary,
        textAlign: 'center',
        fontWeight: '600',
    },
    actionButton: {
        marginTop: 8,
    },
    calendarSection: {
        marginTop: 8,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    seeAllText: {
        color: Colors.primary[500],
        fontSize: 14,
        fontWeight: '600',
    },
    calendarCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    calendarDay: {
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 12,
    },
    calendarDayActive: {
        backgroundColor: Colors.primary[500],
    },
    dayName: {
        fontSize: 12,
        color: Colors.text.tertiary,
        marginBottom: 4,
    },
    dayNum: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    contentWhite: {
        color: '#FFFFFF',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#FFFFFF',
        marginTop: 4,
    },
    eventItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.secondary,
        padding: 12,
        borderRadius: 12,
        borderLeftWidth: 3,
        borderLeftColor: Colors.warning.main,
    },
    eventTime: {
        marginRight: 16,
        alignItems: 'center',
    },
    timeText: {
        fontSize: 12,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    eventContent: {
        flex: 1,
    },
    eventTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    eventSubtitle: {
        fontSize: 12,
        color: Colors.text.secondary,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        gap: 12,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 12,
        textAlign: 'center',
    },
    statusOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: Colors.background.secondary,
        borderRadius: 16,
    },
    statusOptionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    statusOptionLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text.primary,
    },
});
