import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface InputProps {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    error?: string;
    disabled?: boolean;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    leftIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
    rightIcon?: keyof typeof MaterialCommunityIcons.glyphMap;
    onRightIconPress?: () => void;
    multiline?: boolean;
    numberOfLines?: number;
    style?: ViewStyle;
}

export default function Input({
    label,
    placeholder,
    value,
    onChangeText,
    error,
    disabled = false,
    secureTextEntry = false,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    leftIcon,
    rightIcon,
    onRightIconPress,
    multiline = false,
    numberOfLines = 1,
    style,
}: InputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const containerStyle: ViewStyle = {
        marginBottom: Theme.spacing.md,
    };

    const inputContainerStyle: ViewStyle = {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: error
            ? Colors.error.main
            : isFocused
                ? Colors.primary[500]
                : Colors.border.main,
        borderRadius: Theme.borderRadius.lg,
        backgroundColor: disabled ? Colors.gray[100] : Colors.background.primary,
        paddingHorizontal: Theme.spacing.md,
        paddingVertical: multiline ? Theme.spacing.md : Theme.spacing.sm,
    };

    const labelStyle: TextStyle = {
        ...Theme.typography.body2,
        color: Colors.text.secondary,
        marginBottom: Theme.spacing.xs,
        fontWeight: '600',
    };

    const inputStyle: TextStyle = {
        ...Theme.typography.body1,
        flex: 1,
        color: Colors.text.primary,
        paddingVertical: Theme.spacing.xs,
    };

    const errorStyle: TextStyle = {
        ...Theme.typography.caption,
        color: Colors.error.main,
        marginTop: Theme.spacing.xs,
    };

    const handleTogglePassword = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    return (
        <View style={[containerStyle, style]}>
            {label && <Text style={labelStyle}>{label}</Text>}

            <View style={inputContainerStyle}>
                {leftIcon && (
                    <View style={{ marginRight: Theme.spacing.sm }}>
                        <MaterialCommunityIcons name={leftIcon} size={20} color={isFocused ? Colors.primary[500] : Colors.text.tertiary} />
                    </View>
                )}

                <TextInput
                    style={inputStyle}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.text.tertiary}
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    editable={!disabled}
                    secureTextEntry={secureTextEntry && !isPasswordVisible}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                />

                {secureTextEntry ? (
                    <TouchableOpacity onPress={handleTogglePassword} style={{ marginLeft: Theme.spacing.sm }}>
                        <MaterialCommunityIcons
                            name={isPasswordVisible ? 'eye-off' : 'eye'}
                            size={20}
                            color={Colors.text.tertiary}
                        />
                    </TouchableOpacity>
                ) : rightIcon ? (
                    <TouchableOpacity
                        onPress={onRightIconPress}
                        disabled={!onRightIconPress}
                        style={{ marginLeft: Theme.spacing.sm }}
                    >
                        <MaterialCommunityIcons name={rightIcon} size={20} color={Colors.text.tertiary} />
                    </TouchableOpacity>
                ) : null}
            </View>

            {error && <Text style={errorStyle}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({});
