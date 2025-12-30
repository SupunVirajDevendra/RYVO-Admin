// Document Types for Car Owner App

export enum DocumentType {
    VEHICLE_REGISTRATION = 'vehicle_registration',
    INSURANCE = 'insurance',
    DRIVER_LICENSE = 'driver_license',
    POLLUTION_CERTIFICATE = 'pollution_certificate',
    PERMIT = 'permit',
    FITNESS_CERTIFICATE = 'fitness_certificate',
    OTHER = 'other',
}

export enum DocumentStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
    EXPIRED = 'expired',
    EXPIRING_SOON = 'expiring_soon',
}

export interface Document {
    id: string;
    ownerId: string;
    carId?: string; // Optional, some documents are owner-specific

    // Document Information
    type: DocumentType;
    documentNumber: string;

    // File Information
    fileUri: string;
    fileName: string;
    fileSize: number;
    mimeType: string;

    // Dates
    issueDate: string;
    expiryDate: string;
    uploadedAt: string;

    // Approval Status
    status: DocumentStatus;
    reviewedAt?: string;
    reviewedBy?: string;
    rejectionReason?: string;

    // Metadata
    notes?: string;
}

export interface DocumentUploadData {
    type: DocumentType;
    documentNumber: string;
    issueDate: string;
    expiryDate: string;
    fileUri: string;
    fileName: string;
    carId?: string;
    notes?: string;
}

export interface DocumentVerification {
    documentId: string;
    status: DocumentStatus;
    reviewedBy: string;
    reviewedAt: string;
    comments?: string;
    rejectionReason?: string;
}

export interface DocumentStats {
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    expired: number;
    expiringSoon: number;
}
