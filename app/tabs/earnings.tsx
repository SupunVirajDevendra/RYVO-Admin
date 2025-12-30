import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import Card from '../../components/common/Card';
import EarningsChart from '../../components/dashboard/EarningsChart';

export default function EarningsScreen() {
    const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('week');

    // Mock data
    const earningsSummary = {
        today: 2500,
        thisWeek: 14500,
        thisMonth: 58000,
        allTime: 245000,
    };

    const weeklyData = {
        data: [1200, 1800, 1500, 2200, 1900, 2500, 2100],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    };

    const monthlyData = {
        data: [12000, 15000, 14500, 16800],
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    };

    const recentTransactions = [
        {
            id: '1',
            type: 'Booking Payment',
            amount: 2500,
            date: '2024-12-30',
            carName: 'Honda City',
            status: 'completed',
        },
        {
            id: '2',
            type: 'Booking Payment',
            amount: 1800,
            date: '2024-12-29',
            carName: 'Maruti Swift',
            status: 'completed',
        },
        {
            id: '3',
            type: 'Withdrawal',
            amount: -10000,
            date: '2024-12-28',
            carName: 'Bank Transfer',
            status: 'completed',
        },
        {
            id: '4',
            type: 'Booking Payment',
            amount: 3200,
            date: '2024-12-27',
            carName: 'Hyundai Creta',
            status: 'pending',
        },
    ];

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Earnings</Text>
                </View>

                {/* Total Earnings Card */}
                <View style={styles.section}>
                    <LinearGradient
                        colors={[Colors.primary[500], Colors.primary[700]]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.totalEarningsCard}
                    >
                        <Text style={styles.totalEarningsLabel}>Total Earnings</Text>
                        <Text style={styles.totalEarningsValue}>
                            LKR {earningsSummary.allTime.toLocaleString()}
                        </Text>
                        <View style={styles.earningsBreakdown}>
                            <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>Today</Text>
                                <Text style={styles.breakdownValue}>
                                    LKR {earningsSummary.today.toLocaleString()}
                                </Text>
                            </View>
                            <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>This Week</Text>
                                <Text style={styles.breakdownValue}>
                                    LKR {earningsSummary.thisWeek.toLocaleString()}
                                </Text>
                            </View>
                            <View style={styles.breakdownItem}>
                                <Text style={styles.breakdownLabel}>This Month</Text>
                                <Text style={styles.breakdownValue}>
                                    LKR {earningsSummary.thisMonth.toLocaleString()}
                                </Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Period Selector */}
                <View style={styles.section}>
                    <View style={styles.periodSelector}>
                        <TouchableOpacity
                            style={[
                                styles.periodButton,
                                selectedPeriod === 'week' && styles.periodButtonActive,
                            ]}
                            onPress={() => setSelectedPeriod('week')}
                        >
                            <Text
                                style={[
                                    styles.periodButtonText,
                                    selectedPeriod === 'week' && styles.periodButtonTextActive,
                                ]}
                            >
                                Weekly
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.periodButton,
                                selectedPeriod === 'month' && styles.periodButtonActive,
                            ]}
                            onPress={() => setSelectedPeriod('month')}
                        >
                            <Text
                                style={[
                                    styles.periodButtonText,
                                    selectedPeriod === 'month' && styles.periodButtonTextActive,
                                ]}
                            >
                                Monthly
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Earnings Chart */}
                <View style={styles.section}>
                    <EarningsChart
                        data={selectedPeriod === 'week' ? weeklyData.data : monthlyData.data}
                        labels={selectedPeriod === 'week' ? weeklyData.labels : monthlyData.labels}
                        period={selectedPeriod}
                    />
                </View>

                {/* Recent Transactions */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Transactions</Text>
                        <TouchableOpacity style={styles.seeAllButton}>
                            <Text style={styles.seeAllText}>See All</Text>
                            <MaterialCommunityIcons name="arrow-right" size={16} color={Colors.primary[500]} />
                        </TouchableOpacity>
                    </View>

                    {recentTransactions.map((transaction) => (
                        <Card key={transaction.id} style={styles.transactionCard}>
                            <View style={styles.transactionContent}>
                                <View
                                    style={[
                                        styles.transactionIcon,
                                        {
                                            backgroundColor:
                                                transaction.amount > 0
                                                    ? Colors.success.light
                                                    : Colors.error.light,
                                        },
                                    ]}
                                >
                                    <MaterialCommunityIcons
                                        name={transaction.amount > 0 ? "cash-plus" : "cash-minus"}
                                        size={24}
                                        color={transaction.amount > 0 ? Colors.success.dark : Colors.error.dark}
                                    />
                                </View>

                                <View style={styles.transactionDetails}>
                                    <Text style={styles.transactionType}>{transaction.type}</Text>
                                    <Text style={styles.transactionCar}>{transaction.carName}</Text>
                                    <Text style={styles.transactionDate}>
                                        {formatDate(transaction.date)}
                                    </Text>
                                </View>

                                <View style={styles.transactionAmount}>
                                    <Text
                                        style={[
                                            styles.amountText,
                                            {
                                                color:
                                                    transaction.amount > 0
                                                        ? Colors.success.dark
                                                        : Colors.error.dark,
                                            },
                                        ]}
                                    >
                                        {transaction.amount > 0 ? '+' : ''}LKR {Math.abs(transaction.amount).toLocaleString()}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.statusText,
                                            {
                                                color:
                                                    transaction.status === 'completed'
                                                        ? Colors.success.dark
                                                        : Colors.warning.dark,
                                            },
                                        ]}
                                    >
                                        {transaction.status}
                                    </Text>
                                </View>
                            </View>
                        </Card>
                    ))}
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
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: Colors.background.primary,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    section: {
        paddingHorizontal: 20,
        marginTop: 24,
    },
    totalEarningsCard: {
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
    },
    totalEarningsLabel: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
        marginBottom: 4,
    },
    totalEarningsValue: {
        fontSize: 36,
        color: '#FFFFFF',
        fontWeight: '800',
        marginBottom: 24,
    },
    earningsBreakdown: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    breakdownItem: {
        flex: 1,
    },
    breakdownLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: 2,
    },
    breakdownValue: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    periodSelector: {
        flexDirection: 'row',
        backgroundColor: Colors.background.card,
        borderRadius: 12,
        padding: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    periodButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    periodButtonActive: {
        backgroundColor: Colors.primary[500],
    },
    periodButtonText: {
        fontSize: 14,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    periodButtonTextActive: {
        color: Colors.text.inverse,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    seeAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },
    seeAllText: {
        fontSize: 14,
        color: Colors.primary[500],
        fontWeight: '600',
    },
    transactionCard: {
        marginBottom: 12,
    },
    transactionContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    transactionIcon: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    transactionDetails: {
        flex: 1,
    },
    transactionType: {
        fontSize: 16,
        color: Colors.text.primary,
        fontWeight: '600',
        marginBottom: 2,
    },
    transactionCar: {
        fontSize: 14,
        color: Colors.text.secondary,
        marginBottom: 2,
    },
    transactionDate: {
        fontSize: 12,
        color: Colors.text.tertiary,
    },
    transactionAmount: {
        alignItems: 'flex-end',
    },
    amountText: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 2,
    },
    statusText: {
        fontSize: 12,
        textTransform: 'capitalize',
        fontWeight: '600',
    },
});
