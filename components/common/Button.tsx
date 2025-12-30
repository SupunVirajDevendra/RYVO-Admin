import React from 'react';
import {
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    fullWidth?: boolean;
    icon?: React.ReactNode;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function Button({
    title,
    onPress,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    fullWidth = false,
    icon,
    style,
    textStyle,
}: ButtonProps) {
    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: Theme.borderRadius.lg,
            ...Theme.shadows.sm,
        };

        // Size styles
        const sizeStyles: Record<string, ViewStyle> = {
            sm: { paddingVertical: 8, paddingHorizontal: 16 },
            md: { paddingVertical: 12, paddingHorizontal: 24 },
            lg: { paddingVertical: 16, paddingHorizontal: 32 },
        };

        // Variant styles
        const variantStyles: Record<string, ViewStyle> = {
            primary: {
                backgroundColor: Colors.primary[500],
            },
            secondary: {
                backgroundColor: Colors.secondary[400],
            },
            outline: {
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderColor: Colors.primary[500],
            },
            ghost: {
                backgroundColor: 'transparent',
                ...Theme.shadows.none,
            },
            danger: {
                backgroundColor: Colors.error.main,
            },
        };

        return {
            ...baseStyle,
            ...sizeStyles[size],
            ...variantStyles[variant],
            ...(fullWidth && { width: '100%' }),
            ...(disabled && { opacity: 0.5 }),
        };
    };

    const getTextStyle = (): TextStyle => {
        const baseStyle: TextStyle = {
            ...Theme.typography.button,
            textAlign: 'center',
        };

        const sizeStyles: Record<string, TextStyle> = {
            sm: { fontSize: 14 },
            md: { fontSize: 16 },
            lg: { fontSize: 18 },
        };

        const variantStyles: Record<string, TextStyle> = {
            primary: { color: Colors.text.inverse },
            secondary: { color: Colors.text.primary },
            outline: { color: Colors.primary[500] },
            ghost: { color: Colors.primary[500] },
            danger: { color: Colors.text.inverse },
        };

        return {
            ...baseStyle,
            ...sizeStyles[size],
            ...variantStyles[variant],
        };
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'outline' || variant === 'ghost' ? Colors.primary[500] : Colors.text.inverse}
                    size="small"
                />
            ) : (
                <>
                    {icon && <>{icon}</>}
                    <Text style={[
                        getTextStyle(),
                        textStyle,
                        ...(icon ? [{ marginLeft: 8 }] : [])
                    ]}>
                        {title}
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
}

