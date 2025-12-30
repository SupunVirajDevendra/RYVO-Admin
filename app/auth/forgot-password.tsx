import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Colors } from '../../constants/colors';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export default function ForgotPasswordScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        // Simulate network request
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.primary[500], Colors.primary[700]]}
                style={styles.headerBackground}
            />

            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.header}>
                            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                                <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
                            </TouchableOpacity>
                            <Text style={styles.titleText}>Reset Password</Text>
                            <Text style={styles.subtitleText}>
                                {submitted
                                    ? 'Check your inbox for instructions'
                                    : 'Enter your email to receive reset link'}
                            </Text>
                        </View>

                        <View style={styles.formCard}>
                            {submitted ? (
                                <View style={styles.successContainer}>
                                    <View style={styles.successIcon}>
                                        <MaterialCommunityIcons name="email-check" size={48} color={Colors.success.main} />
                                    </View>
                                    <Text style={styles.successTitle}>Email Sent!</Text>
                                    <Text style={styles.successMessage}>
                                        We've sent password reset instructions to {email}. Please check your inbox.
                                    </Text>
                                    <Button
                                        title="Back to Login"
                                        onPress={() => router.replace('/auth/login')}
                                        fullWidth
                                        size="lg"
                                        style={{ marginTop: 24 }}
                                    />
                                </View>
                            ) : (
                                <>
                                    <Input
                                        label="Email Address"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        leftIcon="email-outline"
                                    />

                                    <Button
                                        title="Send Reset Link"
                                        onPress={handleSubmit}
                                        loading={loading}
                                        fullWidth
                                        size="lg"
                                        style={{ marginTop: 8 }}
                                    />

                                    <TouchableOpacity
                                        style={styles.backToLogin}
                                        onPress={() => router.back()}
                                    >
                                        <Text style={styles.backToLoginText}>Back to Login</Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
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
        height: '30%',
    },
    safeArea: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    header: {
        paddingTop: 16,
        paddingBottom: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    titleText: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subtitleText: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    backToLogin: {
        alignSelf: 'center',
        marginTop: 24,
        padding: 8,
    },
    backToLoginText: {
        color: Colors.text.secondary,
        fontWeight: '600',
        fontSize: 14,
    },
    successContainer: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    successIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.success.light,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 8,
    },
    successMessage: {
        fontSize: 15,
        color: Colors.text.secondary,
        textAlign: 'center',
        lineHeight: 22,
    },
});
