import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Theme } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

// Mock Notification Data
const notifications = [
    {
        id: '1',
        title: 'New Booking Request',
        message: 'You have a new booking request for Honda City from John Doe.',
        time: '2 hours ago',
        type: 'booking',
        read: false,
    },
    {
        id: '2',
        title: 'Payment Received',
        message: 'LKR 2,500 has been credited to your wallet for booking #1234.',
        time: '5 hours ago',
        type: 'payment',
        read: false,
    },
    {
        id: '3',
        title: 'Document Approved',
        message: 'Your vehicle insurance document for MH01AB1234 has been approved.',
        time: '1 day ago',
        type: 'document',
        read: true,
    },
    {
        id: '4',
        title: 'Maintenance Alert',
        message: 'Your Toyota Innova is due for service next week.',
        time: '2 days ago',
        type: 'alert',
        read: true,
    },
    {
        id: '5',
        title: 'System Update',
        message: 'We have updated our terms of service. Please review the changes.',
        time: '1 week ago',
        type: 'system',
        read: true,
    },
];

export default function NotificationsScreen() {
    const router = useRouter();

    const getIcon = (type: string) => {
        switch (type) {
            case 'booking': return 'calendar-check';
            case 'payment': return 'cash-multiple';
            case 'document': return 'file-document-check';
            case 'alert': return 'alert-circle';
            case 'system': return 'information';
            default: return 'bell';
        }
    };

    const getIconColor = (type: string) => {
        switch (type) {
            case 'booking': return Colors.primary[500];
            case 'payment': return Colors.success.main;
            case 'document': return Colors.secondary[500];
            case 'alert': return Colors.warning.main;
            case 'system': return Colors.info.main;
            default: return Colors.text.secondary;
        }
    };

    const getIconBackground = (type: string) => {
        switch (type) {
            case 'booking': return Colors.primary[100];
            case 'payment': return Colors.success.light;
            case 'document': return Colors.secondary[100];
            case 'alert': return Colors.warning.light;
            case 'system': return Colors.info.light;
            default: return Colors.gray[200];
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.text.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <TouchableOpacity>
                    <Text style={styles.markReadText}>Read All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <TouchableOpacity
                            key={notification.id}
                            style={[
                                styles.notificationCard,
                                !notification.read && styles.unreadCard
                            ]}
                            activeOpacity={0.7}
                        >
                            <View style={[
                                styles.iconContainer,
                                { backgroundColor: getIconBackground(notification.type) }
                            ]}>
                                <MaterialCommunityIcons
                                    name={getIcon(notification.type) as any}
                                    size={24}
                                    color={getIconColor(notification.type)}
                                />
                            </View>

                            <View style={styles.contentContainer}>
                                <View style={styles.cardHeader}>
                                    <Text style={[
                                        styles.title,
                                        !notification.read && styles.unreadTitle
                                    ]}>
                                        {notification.title}
                                    </Text>
                                    <Text style={styles.time}>{notification.time}</Text>
                                </View>
                                <Text style={styles.message} numberOfLines={2}>
                                    {notification.message}
                                </Text>
                            </View>

                            {!notification.read && (
                                <View style={styles.unreadDot} />
                            )}
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <MaterialCommunityIcons name="bell-off-outline" size={64} color={Colors.gray[300]} />
                        <Text style={styles.emptyTitle}>No Notifications</Text>
                        <Text style={styles.emptyText}>You're all caught up!</Text>
                    </View>
                )}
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: Colors.background.primary,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    markReadText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.primary[500],
    },
    scrollContent: {
        padding: 20,
    },
    notificationCard: {
        flexDirection: 'row',
        backgroundColor: Colors.background.card,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    unreadCard: {
        backgroundColor: Colors.primary[50],
        borderColor: Colors.primary[200],
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    contentContainer: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text.primary,
        flex: 1,
        marginRight: 8,
    },
    unreadTitle: {
        fontWeight: '700',
        color: Colors.primary[900],
    },
    time: {
        fontSize: 12,
        color: Colors.text.tertiary,
    },
    message: {
        fontSize: 14,
        color: Colors.text.secondary,
        lineHeight: 20,
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.primary[500],
        marginLeft: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 100,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
        marginTop: 16,
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.text.secondary,
    },
});
