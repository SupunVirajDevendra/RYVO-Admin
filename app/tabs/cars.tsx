import { Text, View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import CarCard from '../../components/cars/CarCard';
import { Car, CarStatus } from '../../types/car.types';

export default function CarsScreen() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState<'all' | CarStatus>('all');

    // Mock data
    const mockCars: Partial<Car>[] = [
        {
            id: '1',
            make: 'Honda',
            model: 'City',
            year: 2022,
            color: 'White',
            status: CarStatus.ACTIVE,
            transmissionType: 'automatic' as any,
            fuelType: 'petrol' as any,
            seatingCapacity: 5,
            totalBookings: 15,
            totalEarnings: 45000,
            averageRating: 4.8,
            images: [],
        },
        {
            id: '2',
            make: 'Maruti',
            model: 'Swift',
            year: 2021,
            color: 'Red',
            status: CarStatus.ACTIVE,
            transmissionType: 'manual' as any,
            fuelType: 'petrol' as any,
            seatingCapacity: 5,
            totalBookings: 22,
            totalEarnings: 38000,
            averageRating: 4.6,
            images: [],
        },
        {
            id: '3',
            make: 'Hyundai',
            model: 'Creta',
            year: 2023,
            color: 'Black',
            status: CarStatus.BOOKED,
            transmissionType: 'automatic' as any,
            fuelType: 'diesel' as any,
            seatingCapacity: 5,
            totalBookings: 8,
            totalEarnings: 52000,
            averageRating: 4.9,
            images: [],
        },
        {
            id: '4',
            make: 'Toyota',
            model: 'Innova',
            year: 2020,
            color: 'Silver',
            status: CarStatus.MAINTENANCE,
            transmissionType: 'manual' as any,
            fuelType: 'diesel' as any,
            seatingCapacity: 7,
            totalBookings: 30,
            totalEarnings: 95000,
            averageRating: 4.7,
            images: [],
        },
    ];

    const filters = [
        { id: 'all', label: 'All Cars' },
        { id: CarStatus.ACTIVE, label: 'Active' },
        { id: CarStatus.BOOKED, label: 'Booked' },
        { id: CarStatus.MAINTENANCE, label: 'Maintenance' },
        { id: CarStatus.INACTIVE, label: 'Inactive' },
    ];

    const filteredCars = mockCars.filter((car) => {
        const matchesSearch =
            car.make?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            car.model?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = selectedFilter === 'all' || car.status === selectedFilter;
        return matchesSearch && matchesFilter;
    });

    const handleAddCar = () => {
        router.push('/cars/add-car');
    };

    const handleCarPress = (carId: string) => {
        router.push(`/cars/${carId}` as any);
    };

    const handleEditCar = (carId: string) => {
        router.push(`/cars/edit-car?id=${carId}` as any);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Cars</Text>
                <TouchableOpacity style={styles.addButton} onPress={handleAddCar}>
                    <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <MaterialCommunityIcons name="magnify" size={20} color={Colors.text.tertiary} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search cars..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor={Colors.text.tertiary}
                />
            </View>

            {/* Filters */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filtersContainer}
                contentContainerStyle={styles.filtersContent}
            >
                {filters.map((filter) => (
                    <TouchableOpacity
                        key={filter.id}
                        style={[
                            styles.filterChip,
                            selectedFilter === filter.id && styles.filterChipActive,
                        ]}
                        onPress={() => setSelectedFilter(filter.id as any)}
                    >
                        <Text
                            style={[
                                styles.filterChipText,
                                selectedFilter === filter.id && styles.filterChipTextActive,
                            ]}
                        >
                            {filter.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Cars List */}
            <ScrollView
                style={styles.carsList}
                contentContainerStyle={styles.carsListContent}
                showsVerticalScrollIndicator={false}
            >
                {filteredCars.length > 0 ? (
                    filteredCars.map((car) => (
                        <CarCard
                            key={car.id}
                            car={car}
                            onPress={() => handleCarPress(car.id!)}
                            onEdit={() => handleEditCar(car.id!)}
                        />
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <MaterialCommunityIcons name="car-off" size={64} color={Colors.gray[300]} style={styles.emptyStateIcon} />
                        <Text style={styles.emptyStateTitle}>No Cars Found</Text>
                        <Text style={styles.emptyStateText}>
                            {searchQuery
                                ? 'Try adjusting your search'
                                : 'Add your first car to get started'}
                        </Text>
                        {!searchQuery && (
                            <TouchableOpacity style={styles.emptyStateButton} onPress={handleAddCar}>
                                <Text style={styles.emptyStateButtonText}>Add Car</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.secondary,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: Colors.background.primary,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.text.primary,
    },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary[500],
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.card,
        marginHorizontal: 20,
        marginTop: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.text.primary,
        padding: 0,
    },
    filtersContainer: {
        marginTop: 16,
        marginBottom: 8,
        maxHeight: 50,
    },
    filtersContent: {
        paddingHorizontal: 20,
    },
    filterChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: Colors.background.card,
        borderWidth: 1,
        borderColor: Colors.border.light,
        marginRight: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterChipActive: {
        backgroundColor: Colors.primary[500],
        borderColor: Colors.primary[500],
    },
    filterChipText: {
        fontSize: 13,
        color: Colors.text.secondary,
        fontWeight: '600',
    },
    filterChipTextActive: {
        color: Colors.text.inverse,
    },
    carsList: {
        flex: 1,
    },
    carsListContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 80,
    },
    emptyStateIcon: {
        marginBottom: 16,
    },
    emptyStateTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 8,
    },
    emptyStateText: {
        fontSize: 16,
        color: Colors.text.secondary,
        textAlign: 'center',
        marginBottom: 24,
    },
    emptyStateButton: {
        backgroundColor: Colors.primary[500],
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 12,
    },
    emptyStateButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text.inverse,
    },
});
