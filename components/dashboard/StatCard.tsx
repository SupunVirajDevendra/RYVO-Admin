import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface StatCardProps {
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    label: string;
    value: string | number;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    gradient?: [string, string];
    style?: ViewStyle;
}

export default function StatCard({
    icon,
    label,
    value,
    trend,
    gradient = [Colors.primary[500], Colors.primary[700]],
    style,
}: StatCardProps) {
    return (
        <View style={[styles.wrapper, style]}>
            <LinearGradient
                colors={[gradient[0], gradient[1]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.container}
            >
                <View style={styles.iconContainer}>
                    <MaterialCommunityIcons name={icon} size={24} color="#FFFFFF" />
                </View>

                <View style={styles.content}>
                    <Text style={styles.label}>{label}</Text>
                    <Text style={styles.value} numberOfLines={1}>{value}</Text>

                    {trend && (
                        <View style={styles.trendContainer}>
                            <MaterialCommunityIcons
                                name={trend.isPositive ? 'trending-up' : 'trending-down'}
                                size={16}
                                color={trend.isPositive ? '#10B981' : '#EF4444'}
                            />
                            <Text style={[styles.trendText, { color: trend.isPositive ? '#10B981' : '#EF4444' }]}>
                                {trend.isPositive ? '+' : ''}{trend.value}%
                            </Text>
                        </View>
                    )}
                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    container: {
        borderRadius: Theme.borderRadius.xl,
        padding: Theme.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 100,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Theme.spacing.md,
    },
    content: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.9)',
        marginBottom: 4,
    },
    value: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: '700',
    },
    trendContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4
    },
    trendText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});
