import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useCD } from '../context/CDContext';

export default function BorrowScreen({ navigation }) {
  const { inventory, borrowCD } = useCD();
  const [borrowerName, setBorrowerName] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const availableCDs = inventory.filter((c) => c.availableCopies > 0);

  const handleBorrow = () => {
    if (!selectedId) {
      Alert.alert('Select a CD', 'Please select a CD to borrow.');
      return;
    }
    if (!borrowerName.trim()) {
      Alert.alert('Borrower name required', 'Please enter the borrower name.');
      return;
    }
    const result = borrowCD(selectedId, borrowerName.trim());
    if (result.success) {
      Alert.alert('Success', 'CD borrowed successfully. Due in 7 days.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
      setBorrowerName('');
      setSelectedId(null);
    } else {
      Alert.alert('Not Available', result.message || 'CD not available.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Borrow a CD</Text>
          <Text style={styles.subtitle}>Create a new loan record</Text>
        </View>
        <View style={styles.stepPill}>
          <Text style={styles.stepPillText}>Step 1 of 2</Text>
        </View>
      </View>

      {availableCDs.length === 0 ? (
        <View style={styles.messageCard}>
          <Text style={styles.messageTitle}>CD not available.</Text>
          <Text style={styles.messageText}>
            There are no copies available to borrow at the moment.
          </Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Borrower name</Text>
            <TextInput
              style={styles.input}
              value={borrowerName}
              onChangeText={setBorrowerName}
              placeholder="Enter borrower name"
              placeholderTextColor="#6b7280"
              autoCapitalize="words"
            />
            <Text style={styles.helperText}>
              This will appear in the borrowed list and return screen.
            </Text>
          </View>

          <Text style={styles.label}>Select a CD</Text>
          {availableCDs.map((cd) => (
            <TouchableOpacity
              key={cd.id}
              style={[
                styles.cdCard,
                selectedId === cd.id && styles.cdCardSelected,
              ]}
              onPress={() => setSelectedId(cd.id)}
              activeOpacity={0.85}
            >
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cdTitle}>{cd.title}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cd.availableCopies} left</Text>
                </View>
              </View>
              <Text style={styles.cdArtist}>{cd.artist}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[
              styles.submitButton,
              (!selectedId || !borrowerName.trim()) && styles.submitDisabled,
            ]}
            onPress={handleBorrow}
            disabled={!selectedId || !borrowerName.trim()}
          >
            <Text style={styles.submitButtonText}>Confirm borrow</Text>
          </TouchableOpacity>
        </>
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
  label: { color: '#9ca3af', fontSize: 14, marginBottom: 8, marginTop: 12 },
  fieldGroup: { marginTop: 4 },
  input: {
    backgroundColor: '#020617',
    borderRadius: 10,
    padding: 14,
    color: '#e8e6e3',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  helperText: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 11,
  },
  cdCard: {
    backgroundColor: '#020617',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#020617',
  },
  cdCardSelected: { borderColor: '#6366f1', backgroundColor: '#1e1e32' },
  cdTitle: { color: '#e8e6e3', fontSize: 16, fontWeight: '600' },
  cdArtist: { color: '#9ca3af', fontSize: 14, marginTop: 2 },
  copies: { color: '#34d399', fontSize: 13, marginTop: 6 },
  submitButton: {
    backgroundColor: '#6366f1',
    borderRadius: 999,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  submitDisabled: { opacity: 0.5 },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  messageCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f87171',
  },
  messageTitle: { color: '#f87171', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  messageText: { color: '#9ca3af', textAlign: 'center', marginBottom: 20 },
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
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(56,189,248,0.15)',
  },
  badgeText: {
    color: '#7dd3fc',
    fontSize: 11,
    fontWeight: '600',
  },
});
