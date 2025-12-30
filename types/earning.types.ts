// Earning Types for Car Owner App

export enum TransactionType {
    BOOKING_PAYMENT = 'booking_payment',
    REFUND = 'refund',
    PENALTY = 'penalty',
    BONUS = 'bonus',
    WITHDRAWAL = 'withdrawal',
}

export enum TransactionStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    FAILED = 'failed',
    CANCELLED = 'cancelled',
}

export enum PaymentMethod {
    CASH = 'cash',
    CARD = 'card',
    UPI = 'upi',
    BANK_TRANSFER = 'bank_transfer',
    WALLET = 'wallet',
}

export interface Transaction {
    id: string;
    ownerId: string;
    carId?: string;
    bookingId?: string;

    // Transaction Details
    type: TransactionType;
    amount: number;
    currency: string;

    // Payment Information
    paymentMethod: PaymentMethod;
    status: TransactionStatus;

    // Description
    description: string;
    notes?: string;

    // Dates
    transactionDate: string;
    completedAt?: string;

    // References
    referenceNumber?: string;
    receiptUrl?: string;
}

export interface Earning {
    id: string;
    ownerId: string;

    // Period
    period: 'daily' | 'weekly' | 'monthly' | 'yearly';
    startDate: string;
    endDate: string;

    // Earnings Breakdown
    totalEarnings: number;
    bookingEarnings: number;
    bonusEarnings: number;

    // Deductions
    totalDeductions: number;
    platformFee: number;
    penalties: number;
    refunds: number;

    // Net Earnings
    netEarnings: number;

    // Statistics
    totalBookings: number;
    completedBookings: number;
    cancelledBookings: number;

    // Currency
    currency: string;
}

export interface EarningsSummary {
    today: number;
    thisWeek: number;
    thisMonth: number;
    thisYear: number;
    allTime: number;
    currency: string;
}

export interface EarningsChart {
    labels: string[];
    data: number[];
    period: 'week' | 'month' | 'year';
}

export interface PayoutAccount {
    id: string;
    ownerId: string;
    accountType: 'bank' | 'upi' | 'wallet';
    accountHolderName: string;
    accountNumber?: string;
    ifscCode?: string;
    upiId?: string;
    isDefault: boolean;
    isVerified: boolean;
    createdAt: string;
}

export interface WithdrawalRequest {
    id: string;
    ownerId: string;
    amount: number;
    currency: string;
    payoutAccountId: string;
    status: 'pending' | 'processing' | 'completed' | 'rejected';
    requestedAt: string;
    processedAt?: string;
    rejectionReason?: string;
}
