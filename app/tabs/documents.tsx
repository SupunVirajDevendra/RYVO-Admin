import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Theme } from '../../constants/theme';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { Document, DocumentType, DocumentStatus } from '../../types/document.types';

export default function DocumentsScreen() {
    const router = useRouter();
    const [selectedFilter, setSelectedFilter] = useState<'all' | DocumentStatus>('all');

    // Mock data
    const mockDocuments: Partial<Document>[] = [
        {
            id: '1',
            type: DocumentType.VEHICLE_REGISTRATION,
            documentNumber: 'MH01AB1234',
            status: DocumentStatus.APPROVED,
            expiryDate: '2025-12-31',
            uploadedAt: '2024-01-15',
        },
        {
            id: '2',
            type: DocumentType.INSURANCE,
            documentNumber: 'INS123456',
            status: DocumentStatus.EXPIRING_SOON,
            expiryDate: '2025-02-15',
            uploadedAt: '2024-02-10',
        },
        {
            id: '3',
            type: DocumentType.DRIVER_LICENSE,
            documentNumber: 'DL1234567890',
            status: DocumentStatus.PENDING,
            expiryDate: '2028-06-30',
            uploadedAt: '2024-12-20',
        },
        {
            id: '4',
            type: DocumentType.POLLUTION_CERTIFICATE,
            documentNumber: 'PC987654',
            status: DocumentStatus.REJECTED,
            expiryDate: '2025-06-30',
            uploadedAt: '2024-12-15',
            rejectionReason: 'Document is not clear. Please upload a better quality image.',
        },
    ];

    const filters = [
        { id: 'all', label: 'All' },
        { id: DocumentStatus.APPROVED, label: 'Approved' },
        { id: DocumentStatus.PENDING, label: 'Pending' },
        { id: DocumentStatus.EXPIRING_SOON, label: 'Expiring Soon' },
        { id: DocumentStatus.REJECTED, label: 'Rejected' },
    ];

    const filteredDocuments = mockDocuments.filter((doc) =>
        selectedFilter === 'all' ? true : doc.status === selectedFilter
    );

    const getDocumentIcon = (type: DocumentType) => {
        const icons: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
            [DocumentType.VEHICLE_REGISTRATION]: 'car-info',
            [DocumentType.INSURANCE]: 'shield-check',
            [DocumentType.DRIVER_LICENSE]: 'card-account-details',
            [DocumentType.POLLUTION_CERTIFICATE]: 'leaf',
            [DocumentType.PERMIT]: 'file-certificate',
            [DocumentType.FITNESS_CERTIFICATE]: 'check-network',
            [DocumentType.OTHER]: 'file-document',
        };
        return icons[type] || 'file-document';
    };

    const formatDocumentType = (type: DocumentType) => {
        return type.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const handleUploadDocument = () => {
        router.push('/documents/upload');
    };

    const handleDocumentPress = (docId: string) => {
        router.push(`/documents/${docId}` as any);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Documents</Text>
                <TouchableOpacity style={styles.uploadButton} onPress={handleUploadDocument}>
                    <MaterialCommunityIcons name="upload" size={24} color="#FFFFFF" />
                </TouchableOpacity>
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

            {/* Documents List */}
            <ScrollView
                style={styles.documentsList}
                contentContainerStyle={styles.documentsListContent}
                showsVerticalScrollIndicator={false}
            >
                {filteredDocuments.length > 0 ? (
                    filteredDocuments.map((doc) => (
                        <Card
                            key={doc.id}
                            style={styles.documentCard}
                            onPress={() => handleDocumentPress(doc.id!)}
                        >
                            <View style={styles.documentContent}>
                                <View style={styles.documentIcon}>
                                    <MaterialCommunityIcons name={getDocumentIcon(doc.type!)} size={24} color={Colors.primary[700]} />
                                </View>

                                <View style={styles.documentDetails}>
                                    <Text style={styles.documentType}>
                                        {formatDocumentType(doc.type!)}
                                    </Text>
                                    <Text style={styles.documentNumber}>{doc.documentNumber}</Text>
                                    <View style={styles.documentMeta}>
                                        <MaterialCommunityIcons name="clock-outline" size={12} color={Colors.text.tertiary} style={{ marginRight: 4 }} />
                                        <Text style={styles.metaText}>
                                            Expires: {formatDate(doc.expiryDate!)}
                                        </Text>
                                    </View>
                                    {doc.rejectionReason && (
                                        <Text style={styles.rejectionReason}>{doc.rejectionReason}</Text>
                                    )}
                                </View>

                                <Badge label={doc.status!} status={doc.status as any} size="sm" />
                            </View>
                        </Card>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <MaterialCommunityIcons name="file-document-outline" size={64} color={Colors.gray[300]} style={styles.emptyStateIcon} />
                        <Text style={styles.emptyStateTitle}>No Documents Found</Text>
                        <Text style={styles.emptyStateText}>
                            Upload your documents to get started
                        </Text>
                        <TouchableOpacity style={styles.emptyStateButton} onPress={handleUploadDocument}>
                            <Text style={styles.emptyStateButtonText}>Upload Document</Text>
                        </TouchableOpacity>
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
    uploadButton: {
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
    documentsList: {
        flex: 1,
    },
    documentsListContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    documentCard: {
        marginBottom: 16,
    },
    documentContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    documentIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.secondary[100],
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    documentDetails: {
        flex: 1,
    },
    documentType: {
        fontSize: 16,
        color: Colors.text.primary,
        fontWeight: '600',
        marginBottom: 2,
    },
    documentNumber: {
        fontSize: 14,
        color: Colors.text.secondary,
        marginBottom: 4,
    },
    documentMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 12,
        color: Colors.text.tertiary,
    },
    rejectionReason: {
        fontSize: 12,
        color: Colors.error.main,
        marginTop: 4,
        fontStyle: 'italic',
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
