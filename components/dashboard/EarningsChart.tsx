import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface EarningsChartProps {
    data: number[];
    labels: string[];
    period: 'week' | 'month';
}

export default function EarningsChart({ data, labels, period }: EarningsChartProps) {
    const maxValue = Math.max(...data, 1);
    const chartHeight = 150;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Earnings Overview</Text>
                <View style={styles.periodBadge}>
                    <Text style={styles.period}>{period === 'week' ? 'This Week' : 'This Month'}</Text>
                </View>
            </View>

            <View style={styles.chartContainer}>
                <View style={styles.chart}>
                    {data.map((value, index) => {
                        const barHeight = Math.max((value / maxValue) * chartHeight, 4);
                        return (
                            <View key={index} style={styles.barContainer}>
                                <View style={styles.barWrapper}>
                                    <View
                                        style={[
                                            styles.bar,
                                            {
                                                height: barHeight,
                                                backgroundColor: Colors.primary[500],
                                            },
                                        ]}
                                    />
                                </View>
                                <Text style={styles.label} numberOfLines={1}>{labels[index]}</Text>
                            </View>
                        );
                    })}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.background.card,
        borderRadius: Theme.borderRadius.xl,
        padding: Theme.spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.spacing.md,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text.primary,
    },
    periodBadge: {
        backgroundColor: Colors.secondary[100],
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    period: {
        fontSize: 11,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    chartContainer: {
        height: 180,
    },
    chart: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 150,
        paddingHorizontal: 4,
    },
    barContainer: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 2,
    },
    barWrapper: {
        flex: 1,
        justifyContent: 'flex-end',
        width: '100%',
        alignItems: 'center',
    },
    bar: {
        width: '80%',
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        minHeight: 4,
    },
    label: {
        fontSize: 10,
        color: Colors.text.tertiary,
        marginTop: 4,
    },
});
