import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useCD } from '../context/CDContext';

export default function HomeScreen({ navigation }) {
  const {
    inventory,
    borrowed,
    totalIncome,
    totalBorrowedCount,
    getPenaltyForBorrowed,
  } = useCD();

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const totalBorrowedCurrently = borrowed.length;
  const availableCount = inventory.reduce(
    (sum, cd) => sum + cd.availableCopies,
    0
  );

  const overdueCount = borrowed.filter(
    (b) => getPenaltyForBorrowed(b.dueDate) > 0
  ).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>CD Library</Text>
          <Text style={styles.subtitle}>Track loans, returns & penalties</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>
            {totalBorrowedCurrently} out • {availableCount} in
          </Text>
        </View>
      </View>

      {/* Totals */}
      <View style={styles.totalsRowWrap}>
        <View style={styles.totalsCard}>
          <Text style={styles.totalsLabel}>Total income</Text>
          <Text style={styles.totalsValue}>PHP {totalIncome}</Text>
          <Text style={styles.totalsHint}>From overdue penalties</Text>
        </View>
        <View style={styles.totalsCard}>
          <Text style={styles.totalsLabel}>Borrowed (all time)</Text>
          <Text style={styles.totalsValue}>{totalBorrowedCount}</Text>
          <Text style={styles.totalsHint}>
            {totalBorrowedCurrently} currently out
          </Text>
        </View>
      </View>

      {/* Available CDs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available CDs</Text>
        {inventory.filter((c) => c.availableCopies > 0).length === 0 ? (
          <Text style={styles.emptyText}>No CDs available at the moment.</Text>
        ) : (
          inventory
            .filter((c) => c.availableCopies > 0)
            .map((cd) => (
              <View key={cd.id} style={styles.availableCard}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.cdTitle}>{cd.title}</Text>
                  <View style={styles.chipAvailable}>
                    <Text style={styles.chipAvailableText}>
                      {cd.availableCopies} in stock
                    </Text>
                  </View>
                </View>
                <Text style={styles.cdArtist}>{cd.artist}</Text>
              </View>
            ))
        )}
      </View>

      {/* Borrowed CDs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitleBorrowed}>Borrowed CDs</Text>
        {borrowed.length === 0 ? (
          <Text style={styles.emptyText}>No CDs currently borrowed.</Text>
        ) : (
          borrowed.map((b) => {
            const penalty = getPenaltyForBorrowed(b.dueDate);
            const isOverdue = penalty > 0;
            return (
              <View
                key={b.id}
                style={[styles.borrowedCard, isOverdue && styles.borrowedCardOverdue]}
              >
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.cdTitle}>{b.title}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      isOverdue ? styles.statusOverdue : styles.statusOnTime,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        isOverdue ? styles.statusTextOverdue : styles.statusTextOnTime,
                      ]}
                    >
                      {isOverdue ? 'Overdue' : 'On time'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.cdArtist}>{b.artist}</Text>
                <Text style={styles.borrower}>Borrower: {b.borrowerName}</Text>
                <View style={styles.datesRow}>
                  <Text style={styles.dateLabel}>Borrowed</Text>
                  <Text style={styles.dateValue}>{formatDate(b.borrowDate)}</Text>
                </View>
                <View style={styles.datesRow}>
                  <Text style={styles.dateLabel}>Due</Text>
                  <Text style={styles.dateValue}>{formatDate(b.dueDate)}</Text>
                </View>
                <Text
                  style={[
                    styles.penalty,
                    isOverdue ? styles.penaltyOverdue : styles.penaltyNone,
                  ]}
                >
                  {isOverdue ? `Current penalty: PHP ${penalty}` : 'No penalty yet'}
                </Text>
              </View>
            );
          })
        )}
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Borrow')}
        >
          <Text style={styles.primaryButtonText}>Borrow a CD</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Return')}
        >
          <Text style={styles.secondaryButtonText}>Return a CD</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050816' },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: '#f9fafb',
  },
  subtitle: {
    marginTop: 4,
    color: '#9ca3af',
    fontSize: 13,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#374151',
  },
  pillText: {
    color: '#e5e7eb',
    fontSize: 12,
    fontWeight: '600',
  },
  totalsRowWrap: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  totalsCard: {
    flex: 1,
    backgroundColor: '#020617',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#1f2937',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  totalsLabel: { color: '#9ca3af', fontSize: 13 },
  totalsValue: {
    color: '#f9fafb',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },
  totalsHint: {
    color: '#6b7280',
    fontSize: 11,
    marginTop: 4,
  },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#34d399',
    marginBottom: 10,
  },
  sectionTitleBorrowed: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fbbf24',
    marginBottom: 10,
  },
  emptyText: { color: '#6b7280', fontStyle: 'italic', marginLeft: 4 },
  availableCard: {
    backgroundColor: '#020617',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  borrowedCard: {
    backgroundColor: '#020617',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderLeftWidth: 3,
    borderColor: '#1f2937',
    borderLeftColor: '#fbbf24',
  },
  borrowedCardOverdue: { borderLeftColor: '#f87171' },
  cdTitle: { color: '#e8e6e3', fontSize: 16, fontWeight: '600' },
  cdArtist: { color: '#9ca3af', fontSize: 14, marginTop: 2 },
  copies: { color: '#34d399', fontSize: 13, marginTop: 6 },
  borrower: { color: '#e8e6e3', fontSize: 14, marginTop: 4 },
  date: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  penalty: { fontSize: 13, marginTop: 6, fontWeight: '600' },
  penaltyOverdue: { color: '#f87171' },
  penaltyNone: { color: '#34d399' },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  chipAvailable: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(34,197,94,0.15)',
  },
  chipAvailableText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4ade80',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusOverdue: {
    backgroundColor: 'rgba(248,113,113,0.15)',
  },
  statusOnTime: {
    backgroundColor: 'rgba(52,211,153,0.15)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextOverdue: {
    color: '#fca5a5',
  },
  statusTextOnTime: {
    color: '#6ee7b7',
  },
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  dateLabel: { color: '#6b7280', fontSize: 12 },
  dateValue: { color: '#e5e7eb', fontSize: 12 },
  actions: { gap: 12, marginTop: 8 },
  primaryButton: {
    backgroundColor: '#6366f1',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6366f1',
  },
  secondaryButtonText: { color: '#a5b4fc', fontSize: 16, fontWeight: '600' },
});
