import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';

interface ImagePickerButtonProps {
    onPress: () => void;
    imageUri?: string;
    label: string;
}

export default function ImagePickerButton({ onPress, imageUri, label }: ImagePickerButtonProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.image} />
            ) : (
                <View style={styles.placeholder}>
                    <Text style={styles.icon}>📷</Text>
                    <Text style={styles.label}>{label}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '48%',
        aspectRatio: 1.5,
        borderRadius: Theme.borderRadius.lg,
        overflow: 'hidden',
        marginBottom: Theme.spacing.sm,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        backgroundColor: Colors.gray[100],
        borderWidth: 2,
        borderColor: Colors.border.light,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        fontSize: 32,
        marginBottom: 4,
    },
    label: {
        ...Theme.typography.caption,
        color: Colors.text.secondary,
        textAlign: 'center',
    },
});
