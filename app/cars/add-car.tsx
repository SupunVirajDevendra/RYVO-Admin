import { Text, View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import ImagePickerButton from '../../components/cars/ImagePickerButton';
import { CarFormData, FuelType, TransmissionType } from '../../types/car.types';

export default function AddCarScreen() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState<Partial<CarFormData>>({
        make: '',
        model: '',
        year: new Date().getFullYear(),
        color: '',
        licensePlate: '',
        fuelType: FuelType.PETROL,
        transmissionType: TransmissionType.MANUAL,
        seatingCapacity: 5,
        mileage: 0,
        features: {
            airConditioning: false,
            gps: false,
            bluetooth: false,
            usbCharging: false,
            sunroof: false,
            reverseCamera: false,
            parkingSensors: false,
            cruiseControl: false,
        },
        pricing: {
            hourlyRate: 0,
            dailyRate: 0,
            securityDeposit: 0,
            currency: 'INR',
        },
    });

    const [images, setImages] = useState<string[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const updateField = (field: string, value: any) => {
        setFormData({ ...formData, [field]: value });
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    const updateFeature = (feature: string, value: boolean) => {
        setFormData({
            ...formData,
            features: { ...formData.features!, [feature]: value },
        });
    };

    const updatePricing = (field: string, value: number) => {
        setFormData({
            ...formData,
            pricing: { ...formData.pricing!, [field]: value },
        });
    };

    const validateStep1 = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.make?.trim()) newErrors.make = 'Make is required';
        if (!formData.model?.trim()) newErrors.model = 'Model is required';
        if (!formData.year || formData.year < 1990 || formData.year > new Date().getFullYear() + 1) {
            newErrors.year = 'Enter a valid year';
        }
        if (!formData.color?.trim()) newErrors.color = 'Color is required';
        if (!formData.licensePlate?.trim()) newErrors.licensePlate = 'License plate is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep3 = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.pricing?.dailyRate || formData.pricing.dailyRate <= 0) {
            newErrors.dailyRate = 'Daily rate is required';
        }
        if (!formData.pricing?.securityDeposit || formData.pricing.securityDeposit <= 0) {
            newErrors.securityDeposit = 'Security deposit is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (currentStep === 1 && !validateStep1()) return;
        if (currentStep === 3 && !validateStep3()) return;

        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        } else {
            router.back();
        }
    };

    const handleSubmit = async () => {
        setLoading(true);

        // TODO: Implement actual API call to add car
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', 'Car added successfully!', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        }, 1500);
    };

    const handleImagePick = () => {
        // TODO: Implement image picker
        Alert.alert('Image Picker', 'Image picker will be implemented here');
    };

    const renderStep1 = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Basic Information</Text>

            <Input
                label="Make *"
                placeholder="e.g., Honda, Toyota"
                value={formData.make}
                onChangeText={(text) => updateField('make', text)}
                error={errors.make}
            />

            <Input
                label="Model *"
                placeholder="e.g., City, Innova"
                value={formData.model}
                onChangeText={(text) => updateField('model', text)}
                error={errors.model}
            />

            <Input
                label="Year *"
                placeholder="e.g., 2022"
                value={formData.year?.toString()}
                onChangeText={(text) => updateField('year', parseInt(text) || 0)}
                keyboardType="numeric"
                error={errors.year}
            />

            <Input
                label="Color *"
                placeholder="e.g., White, Black"
                value={formData.color}
                onChangeText={(text) => updateField('color', text)}
                error={errors.color}
            />

            <Input
                label="License Plate *"
                placeholder="e.g., MH01AB1234"
                value={formData.licensePlate}
                onChangeText={(text) => updateField('licensePlate', text.toUpperCase())}
                autoCapitalize="characters"
                error={errors.licensePlate}
            />
        </View>
    );

    const renderStep2 = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Car Photos</Text>
            <Text style={styles.stepSubtitle}>Add at least 4 photos of your car</Text>

            <View style={styles.imagesGrid}>
                <ImagePickerButton label="Front View" onPress={handleImagePick} />
                <ImagePickerButton label="Back View" onPress={handleImagePick} />
                <ImagePickerButton label="Side View" onPress={handleImagePick} />
                <ImagePickerButton label="Interior" onPress={handleImagePick} />
            </View>
        </View>
    );

    const renderStep3 = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Specifications & Features</Text>

            <View style={styles.row}>
                <View style={styles.halfWidth}>
                    <Text style={styles.label}>Fuel Type</Text>
                    <View style={styles.optionsRow}>
                        {[FuelType.PETROL, FuelType.DIESEL, FuelType.ELECTRIC].map((type) => (
                            <TouchableOpacity
                                key={type}
                                style={[
                                    styles.optionChip,
                                    formData.fuelType === type && styles.optionChipActive,
                                ]}
                                onPress={() => updateField('fuelType', type)}
                            >
                                <Text
                                    style={[
                                        styles.optionChipText,
                                        formData.fuelType === type && styles.optionChipTextActive,
                                    ]}
                                >
                                    {type}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>

            <View style={styles.row}>
                <View style={styles.halfWidth}>
                    <Text style={styles.label}>Transmission</Text>
                    <View style={styles.optionsRow}>
                        {[TransmissionType.MANUAL, TransmissionType.AUTOMATIC].map((type) => (
                            <TouchableOpacity
                                key={type}
                                style={[
                                    styles.optionChip,
                                    formData.transmissionType === type && styles.optionChipActive,
                                ]}
                                onPress={() => updateField('transmissionType', type)}
                            >
                                <Text
                                    style={[
                                        styles.optionChipText,
                                        formData.transmissionType === type && styles.optionChipTextActive,
                                    ]}
                                >
                                    {type}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>

            <Input
                label="Seating Capacity"
                placeholder="e.g., 5"
                value={formData.seatingCapacity?.toString()}
                onChangeText={(text) => updateField('seatingCapacity', parseInt(text) || 5)}
                keyboardType="numeric"
            />

            <Input
                label="Mileage (km/l)"
                placeholder="e.g., 18"
                value={formData.mileage?.toString()}
                onChangeText={(text) => updateField('mileage', parseInt(text) || 0)}
                keyboardType="numeric"
            />

            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.featuresGrid}>
                {Object.keys(formData.features || {}).map((feature) => (
                    <TouchableOpacity
                        key={feature}
                        style={[
                            styles.featureChip,
                            formData.features?.[feature as keyof typeof formData.features] &&
                            styles.featureChipActive,
                        ]}
                        onPress={() =>
                            updateFeature(
                                feature,
                                !formData.features?.[feature as keyof typeof formData.features]
                            )
                        }
                    >
                        <Text
                            style={[
                                styles.featureChipText,
                                formData.features?.[feature as keyof typeof formData.features] &&
                                styles.featureChipTextActive,
                            ]}
                        >
                            {feature.replace(/([A-Z])/g, ' $1').trim()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderStep4 = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Pricing</Text>

            <Input
                label="Hourly Rate (₹)"
                placeholder="e.g., 200"
                value={formData.pricing?.hourlyRate?.toString()}
                onChangeText={(text) => updatePricing('hourlyRate', parseInt(text) || 0)}
                keyboardType="numeric"
            />

            <Input
                label="Daily Rate (₹) *"
                placeholder="e.g., 1500"
                value={formData.pricing?.dailyRate?.toString()}
                onChangeText={(text) => updatePricing('dailyRate', parseInt(text) || 0)}
                keyboardType="numeric"
                error={errors.dailyRate}
            />

            <Input
                label="Security Deposit (₹) *"
                placeholder="e.g., 5000"
                value={formData.pricing?.securityDeposit?.toString()}
                onChangeText={(text) => updatePricing('securityDeposit', parseInt(text) || 0)}
                keyboardType="numeric"
                error={errors.securityDeposit}
            />
        </View>
    );

    const renderCurrentStep = () => {
        switch (currentStep) {
            case 1:
                return renderStep1();
            case 2:
                return renderStep2();
            case 3:
                return renderStep3();
            case 4:
                return renderStep4();
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add New Car</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Progress Indicator */}
            <View style={styles.progressContainer}>
                {[1, 2, 3, 4].map((step) => (
                    <View
                        key={step}
                        style={[styles.progressDot, currentStep >= step && styles.progressDotActive]}
                    />
                ))}
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {renderCurrentStep()}
                </ScrollView>

                {/* Action Buttons */}
                <View style={styles.actions}>
                    <Button
                        title={currentStep === 1 ? 'Cancel' : 'Back'}
                        onPress={handleBack}
                        variant="outline"
                        style={styles.actionButton}
                    />
                    <Button
                        title={currentStep === 4 ? 'Add Car' : 'Next'}
                        onPress={handleNext}
                        loading={loading}
                        style={styles.actionButton}
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Theme.spacing.lg,
        paddingVertical: Theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.light,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 24,
        color: Colors.text.primary,
    },
    headerTitle: {
        ...Theme.typography.h4,
        color: Colors.text.primary,
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: Theme.spacing.md,
        gap: Theme.spacing.sm,
    },
    progressDot: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: Colors.gray[300],
    },
    progressDotActive: {
        backgroundColor: Colors.primary[500],
    },
    keyboardView: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Theme.spacing.lg,
        paddingBottom: Theme.spacing.xl,
    },
    stepContainer: {
        paddingTop: Theme.spacing.md,
    },
    stepTitle: {
        ...Theme.typography.h3,
        color: Colors.text.primary,
        marginBottom: Theme.spacing.sm,
    },
    stepSubtitle: {
        ...Theme.typography.body1,
        color: Colors.text.secondary,
        marginBottom: Theme.spacing.lg,
    },
    imagesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    row: {
        marginBottom: Theme.spacing.md,
    },
    halfWidth: {
        flex: 1,
    },
    label: {
        ...Theme.typography.body2,
        color: Colors.text.secondary,
        marginBottom: Theme.spacing.xs,
        fontWeight: '600',
    },
    optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Theme.spacing.sm,
    },
    optionChip: {
        paddingHorizontal: Theme.spacing.md,
        paddingVertical: Theme.spacing.sm,
        borderRadius: Theme.borderRadius.lg,
        backgroundColor: Colors.gray[100],
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    optionChipActive: {
        backgroundColor: Colors.primary[500],
        borderColor: Colors.primary[500],
    },
    optionChipText: {
        ...Theme.typography.body2,
        color: Colors.text.secondary,
        textTransform: 'capitalize',
    },
    optionChipTextActive: {
        color: Colors.text.inverse,
    },
    sectionTitle: {
        ...Theme.typography.h5,
        color: Colors.text.primary,
        marginTop: Theme.spacing.md,
        marginBottom: Theme.spacing.sm,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Theme.spacing.sm,
    },
    featureChip: {
        paddingHorizontal: Theme.spacing.md,
        paddingVertical: Theme.spacing.sm,
        borderRadius: Theme.borderRadius.lg,
        backgroundColor: Colors.gray[100],
        borderWidth: 1,
        borderColor: Colors.border.light,
    },
    featureChipActive: {
        backgroundColor: Colors.secondary[200],
        borderColor: Colors.secondary[400],
    },
    featureChipText: {
        ...Theme.typography.caption,
        color: Colors.text.secondary,
        textTransform: 'capitalize',
    },
    featureChipTextActive: {
        color: Colors.text.primary,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        paddingHorizontal: Theme.spacing.lg,
        paddingVertical: Theme.spacing.md,
        gap: Theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
        backgroundColor: Colors.background.primary,
    },
    actionButton: {
        flex: 1,
    },
});
