import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import Badge from '../common/Badge';
import { Car } from '../../types/car.types';

interface CarCardProps {
    car: Partial<Car>;
    onPress?: () => void;
    onEdit?: () => void;
}

export default function CarCard({ car, onPress, onEdit }: CarCardProps) {
    const primaryImage = car.images?.find((img) => img.isPrimary)?.uri || car.images?.[0]?.uri;

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.8}
        >
            {/* Car Image */}
            <View style={styles.imageContainer}>
                {primaryImage ? (
                    <Image source={{ uri: primaryImage }} style={styles.image} />
                ) : (
                    <View style={styles.placeholderImage}>
                        <MaterialCommunityIcons name="car" size={60} color={Colors.primary[500]} />
                    </View>
                )}
                <Badge
                    label={car.status || 'active'}
                    status={car.status as any}
                    size="sm"
                    style={styles.statusBadge}
                />
            </View>

            {/* Car Details */}
            <View style={styles.details}>
                <View style={styles.header}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.carName} numberOfLines={1}>
                            {car.make} {car.model}
                        </Text>
                        <Text style={styles.carYear}>{car.year}</Text>
                    </View>
                    {onEdit && (
                        <TouchableOpacity onPress={onEdit} style={styles.editButton}>
                            <MaterialCommunityIcons name="pencil" size={18} color={Colors.primary[500]} />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.specs}>
                    <View style={styles.specItem}>
                        <MaterialCommunityIcons name="car-shift-pattern" size={14} color={Colors.text.secondary} />
                        <Text style={styles.specText}>{car.transmissionType || 'Auto'}</Text>
                    </View>
                    <View style={styles.specSpacer} />
                    <View style={styles.specItem}>
                        <MaterialCommunityIcons name="gas-station" size={14} color={Colors.text.secondary} />
                        <Text style={styles.specText}>{car.fuelType || 'Petrol'}</Text>
                    </View>
                    <View style={styles.specSpacer} />
                    <View style={styles.specItem}>
                        <MaterialCommunityIcons name="seat" size={14} color={Colors.text.secondary} />
                        <Text style={styles.specText}>{car.seatingCapacity || 5} Seats</Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <View style={styles.statsContainer}>
                        <View style={styles.stat}>
                            <Text style={styles.statLabel}>Bookings</Text>
                            <Text style={styles.statValue}>{car.totalBookings || 0}</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={styles.statLabel}>Earnings</Text>
                            <Text style={styles.statValue}>LKR {car.totalEarnings?.toLocaleString() || 0}</Text>
                        </View>
                        <View style={styles.stat}>
                            <Text style={styles.statLabel}>Rating</Text>
                            <View style={styles.ratingContainer}>
                                <MaterialCommunityIcons name="star" size={14} color="#F59E0B" />
                                <Text style={styles.statValue}> {car.averageRating || 0}</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.background.card,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: 16,
        overflow: 'hidden',
    },
    imageContainer: {
        position: 'relative',
        height: 180,
        backgroundColor: Colors.gray[100],
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.secondary[100],
    },
    statusBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
    },
    details: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    titleContainer: {
        flex: 1,
    },
    carName: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 2,
    },
    carYear: {
        fontSize: 14,
        color: Colors.text.secondary,
    },
    editButton: {
        padding: 4,
    },
    specs: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    specSpacer: {
        width: 12,
    },
    specItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: Colors.gray[100],
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },
    specText: {
        fontSize: 12,
        color: Colors.text.secondary,
        textTransform: 'capitalize',
        marginLeft: 4,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: Colors.border.light,
        paddingTop: 12,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    stat: {
        alignItems: 'center',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        color: Colors.text.tertiary,
        marginBottom: 2,
    },
    statValue: {
        fontSize: 14,
        color: Colors.text.primary,
        fontWeight: '600',
    },
});
