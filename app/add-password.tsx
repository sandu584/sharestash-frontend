import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../utils/api';

export default function AddPassword() {
  const [title, setTitle] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    if (!title || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await api.post('/vault', {
        category: 'password',
        title,
        encryptedData: password,
      });
      Alert.alert("Success", "Securely saved to vault");
      router.back();
    } catch (err) {
      Alert.alert("Error", "Could not save password. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>New Entry</Text>
      <Text style={styles.subtitle}>Add a new secure password to your vault.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Service / Website Name</Text>
        <TextInput
          placeholder="e.g. Google, Netflix"
          onChangeText={setTitle}
          style={styles.input}
          placeholderTextColor="#A9A9AC"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter password"
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#A9A9AC"
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.saveButtonText}>Save to Vault</Text>
          )}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F2F2F7', justifyContent: 'center' },
  header: { fontSize: 32, fontWeight: '800', color: '#1C1C1E', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#8E8E93', marginBottom: 32 },
  form: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  label: { fontSize: 13, fontWeight: '600', color: '#8E8E93', textTransform: 'uppercase', marginBottom: 8, marginLeft: 4 },
  input: {
    backgroundColor: '#F2F2F7',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
    color: '#1C1C1E'
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10
  },
  saveButtonText: { color: '#FFF', fontSize: 17, fontWeight: '600' },
  cancelButton: { marginTop: 24, alignItems: 'center' },
  cancelText: { color: '#FF3B30', fontSize: 16, fontWeight: '500' }
});