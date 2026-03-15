import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useCD } from '../context/CDContext';

export default function ReturnScreen({ navigation }) {
  const { borrowed, returnCD, getPenaltyForBorrowed } = useCD();

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleReturn = (record) => {
    const result = returnCD(record.id);
    if (!result.success) {
      Alert.alert('Error', 'Could not return this CD. Please try again.');
      return;
    }

    const { penalty } = result;
    const message =
      penalty > 0
        ? `CD returned. Penalty collected: PHP ${penalty}`
        : 'CD returned successfully. No penalty.';

    Alert.alert('Returned', message);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Return a CD</Text>
          <Text style={styles.subtitle}>Close an existing loan</Text>
        </View>
        <View style={styles.stepPill}>
          <Text style={styles.stepPillText}>Step 2 of 2</Text>
        </View>
      </View>

      {borrowed.length === 0 ? (
        <View style={styles.messageCard}>
          <Text style={styles.messageText}>No CDs currently borrowed.</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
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
                {isOverdue ? `Penalty: PHP ${penalty}` : 'No penalty'}
              </Text>
              <TouchableOpacity
                style={styles.returnButton}
                onPress={() => handleReturn(b)}
                activeOpacity={0.85}
              >
                <Text style={styles.returnButtonText}>Return this CD</Text>
              </TouchableOpacity>
            </View>
          );
        })
      )}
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
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#f9fafb',
  },
  subtitle: {
    marginTop: 4,
    color: '#9ca3af',
    fontSize: 13,
  },
  stepPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#374151',
  },
  stepPillText: {
    color: '#e5e7eb',
    fontSize: 11,
    fontWeight: '600',
  },
  borrowedCard: {
    backgroundColor: '#020617',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderLeftWidth: 3,
    borderColor: '#1f2937',
    borderLeftColor: '#fbbf24',
  },
  borrowedCardOverdue: { borderLeftColor: '#f87171' },
  cdTitle: { color: '#e8e6e3', fontSize: 16, fontWeight: '600' },
  cdArtist: { color: '#9ca3af', fontSize: 14, marginTop: 2 },
  borrower: { color: '#e8e6e3', fontSize: 14, marginTop: 4 },
  date: { color: '#9ca3af', fontSize: 13, marginTop: 2 },
  penalty: { fontSize: 13, marginTop: 6, fontWeight: '600' },
  penaltyOverdue: { color: '#f87171' },
  penaltyNone: { color: '#34d399' },
  tapHint: { color: '#6366f1', fontSize: 12, marginTop: 8 },
  messageCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  messageText: { color: '#9ca3af', marginBottom: 20 },
  backButton: {
    backgroundColor: '#374151',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: { color: '#e8e6e3', fontWeight: '600' },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusOverdue: { backgroundColor: 'rgba(248,113,113,0.15)' },
  statusOnTime: { backgroundColor: 'rgba(52,211,153,0.15)' },
  statusText: { fontSize: 11, fontWeight: '700' },
  statusTextOverdue: { color: '#fca5a5' },
  statusTextOnTime: { color: '#6ee7b7' },
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  dateLabel: { color: '#6b7280', fontSize: 12 },
  dateValue: { color: '#e5e7eb', fontSize: 12 },
  returnButton: {
    marginTop: 10,
    backgroundColor: '#6366f1',
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  returnButtonText: {
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: '600',
  },
});
