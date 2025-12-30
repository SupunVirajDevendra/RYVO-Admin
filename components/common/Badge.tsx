import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors, StatusColors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface BadgeProps {
    label: string;
    status?: 'active' | 'inactive' | 'pending' | 'approved' | 'rejected' | 'expired' | 'maintenance';
    variant?: 'filled' | 'outlined';
    size?: 'sm' | 'md';
    style?: ViewStyle;
}

export default function Badge({
    label,
    status = 'active',
    variant = 'filled',
    size = 'md',
    style,
}: BadgeProps) {
    const getBackgroundColor = () => {
        if (variant === 'outlined') return 'transparent';

        const colorMap: Record<string, string> = {
            active: Colors.success.light,
            inactive: Colors.gray[200],
            pending: Colors.warning.light,
            approved: Colors.success.light,
            rejected: Colors.error.light,
            expired: Colors.error.light,
            maintenance: Colors.warning.light,
        };

        return colorMap[status] || Colors.gray[200];
    };

    const getTextColor = () => {
        const colorMap: Record<string, string> = {
            active: Colors.success.dark,
            inactive: Colors.gray[600],
            pending: Colors.warning.dark,
            approved: Colors.success.dark,
            rejected: Colors.error.dark,
            expired: Colors.error.dark,
            maintenance: Colors.warning.dark,
        };

        return colorMap[status] || Colors.gray[600];
    };

    const getBorderColor = () => {
        return variant === 'outlined' ? getTextColor() : 'transparent';
    };

    const badgeStyle: ViewStyle = {
        paddingHorizontal: size === 'sm' ? 8 : 12,
        paddingVertical: size === 'sm' ? 4 : 6,
        borderRadius: Theme.borderRadius.full,
        backgroundColor: getBackgroundColor(),
        borderWidth: variant === 'outlined' ? 1 : 0,
        borderColor: getBorderColor(),
        alignSelf: 'flex-start',
    };

    const textStyle: TextStyle = {
        fontSize: size === 'sm' ? 11 : 13,
        fontWeight: '600',
        color: getTextColor(),
        textTransform: 'capitalize',
    };

    return (
        <View style={[badgeStyle, style]}>
            <Text style={textStyle}>{label}</Text>
        </View>
    );
}
