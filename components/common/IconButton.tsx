import React from 'react';
import { TouchableOpacity, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface IconButtonProps {
    icon: React.ReactNode;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    style?: ViewStyle;
}

export default function IconButton({
    icon,
    onPress,
    variant = 'ghost',
    size = 'md',
    disabled = false,
    style,
}: IconButtonProps) {
    const getButtonStyle = (): ViewStyle => {
        const sizeMap = {
            sm: 32,
            md: 40,
            lg: 48,
        };

        const variantStyles: Record<string, ViewStyle> = {
            primary: {
                backgroundColor: Colors.primary[500],
            },
            secondary: {
                backgroundColor: Colors.secondary[400],
            },
            ghost: {
                backgroundColor: Colors.gray[100],
            },
            danger: {
                backgroundColor: Colors.error.light,
            },
        };

        return {
            width: sizeMap[size],
            height: sizeMap[size],
            borderRadius: Theme.borderRadius.full,
            justifyContent: 'center',
            alignItems: 'center',
            ...variantStyles[variant],
            ...(disabled && { opacity: 0.5 }),
        };
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.7}
        >
            {icon}
        </TouchableOpacity>
    );
}
