// Car Types for Car Owner App

export enum CarStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    MAINTENANCE = 'maintenance',
    BOOKED = 'booked',
}

export enum FuelType {
    PETROL = 'petrol',
    DIESEL = 'diesel',
    ELECTRIC = 'electric',
    HYBRID = 'hybrid',
    CNG = 'cng',
}

export enum TransmissionType {
    MANUAL = 'manual',
    AUTOMATIC = 'automatic',
    SEMI_AUTOMATIC = 'semi_automatic',
}

export interface CarFeatures {
    airConditioning: boolean;
    gps: boolean;
    bluetooth: boolean;
    usbCharging: boolean;
    sunroof: boolean;
    reverseCamera: boolean;
    parkingSensors: boolean;
    cruiseControl: boolean;
}

export interface CarImage {
    id: string;
    uri: string;
    type: 'front' | 'back' | 'side' | 'interior' | 'other';
    isPrimary: boolean;
}

export interface CarPricing {
    hourlyRate: number;
    dailyRate: number;
    weeklyRate?: number;
    monthlyRate?: number;
    securityDeposit: number;
    currency: string;
}

export interface Car {
    id: string;
    ownerId: string;

    // Basic Information
    make: string;
    model: string;
    year: number;
    color: string;
    licensePlate: string;

    // Specifications
    fuelType: FuelType;
    transmissionType: TransmissionType;
    seatingCapacity: number;
    mileage: number; // km/l or km/charge

    // Features
    features: CarFeatures;

    // Images
    images: CarImage[];

    // Pricing
    pricing: CarPricing;

    // Status
    status: CarStatus;
    isAvailable: boolean;

    // Statistics
    totalBookings: number;
    totalEarnings: number;
    averageRating: number;
    totalReviews: number;

    // Dates
    createdAt: string;
    updatedAt: string;
    lastServiceDate?: string;
    nextServiceDate?: string;
}

export interface CarFormData {
    make: string;
    model: string;
    year: number;
    color: string;
    licensePlate: string;
    fuelType: FuelType;
    transmissionType: TransmissionType;
    seatingCapacity: number;
    mileage: number;
    features: CarFeatures;
    pricing: CarPricing;
}

export interface CarBooking {
    id: string;
    carId: string;
    driverId: string;
    driverName: string;
    driverPhone: string;
    startDate: string;
    endDate: string;
    totalAmount: number;
    status: 'pending' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
    pickupLocation: string;
    dropoffLocation: string;
    createdAt: string;
}

export interface CarMaintenance {
    id: string;
    carId: string;
    type: 'service' | 'repair' | 'inspection';
    description: string;
    cost: number;
    date: string;
    nextServiceDate?: string;
    serviceProvider: string;
}
