import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Clipboard from 'expo-clipboard';
import api from '../../utils/api';

export default function PasswordDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Data States
  const [item, setItem] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [password, setPassword] = useState('');

  // UI States
  const [isVisible, setIsVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      const res = await api.get(`/vault?category=password`);
      const found = res.data.find((p: any) => p._id === id);
      if (found) {
        setItem(found);
        setTitle(found.title);
        setPassword(found.decryptedPassword);
      }
    } catch (err) {
      Alert.alert("Error", "Could not fetch details");
    } finally {
      setLoading(false);
    }
  };

  const authenticateUser = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to proceed',
    });
    if (result.success) {
      setIsVisible(true);
      return true;
    }
    return false;
  };

  const handleMenuPress = () => {
    Alert.alert(
      "Options",
      "What would you like to do?",
      [
        { text: "Update Password", onPress: handleEditRequest },
        { text: "Delete Password", onPress: confirmDelete, style: "destructive" },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleEditRequest = async () => {
    if (!isVisible) {
      const success = await authenticateUser();
      if (!success) return;
    }
    setIsEditing(true);
  };

  const handleUpdate = async () => {
    setIsUpdating(true);
    try {
      await api.patch(`/vault/${id}`, { title, encryptedData: password });
      setIsEditing(false);
      Alert.alert("Success", "Entry updated successfully");
    } catch (err) {
      Alert.alert("Error", "Failed to update");
    } finally {
      setIsUpdating(false);
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this password?",
      [
        { text: "Yes", onPress: handleDelete, style: "destructive" },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/vault/${id}`);
      router.replace('/passwords');
    } catch (err) {
      Alert.alert("Error", "Failed to delete");
    }
  };

  const copyToClipboard = async () => {
    if (!isVisible) {
      Alert.alert("Security", "Please verify your identity to copy the password.");
      return;
    }
    await Clipboard.setStringAsync(password);
    Alert.alert("Copied", "Password copied to clipboard!");
  };

  if (loading) return <ActivityIndicator size="large" color="#007AFF" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      {/* 1. Use Expo Router's Stack.Screen to manage the actual Header */}
      <Stack.Screen
        options={{
          title: "Password Details",
          headerShown: true,
          headerRight: () => (
            <TouchableOpacity onPress={handleMenuPress} style={{ marginRight: 10 }}>
              <Ionicons name="ellipsis-horizontal" size={24} color="#1C1C1E" />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.card}>
        {/* 2. Redundant Blue Back Arrow and Three-Dots are removed from inside the card */}

        <Text style={styles.label}>Title</Text>
        <TextInput
          style={[styles.input, isEditing && styles.editingInput]}
          value={title}
          onChangeText={setTitle}
          editable={isEditing}
          placeholderTextColor="#C7C7CC"
        />

        <View style={styles.separator} />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, styles.passwordInput, isEditing && styles.editingInput]}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!isVisible}
            editable={isEditing}
            placeholderTextColor="#C7C7CC"
          />
          {isVisible && !isEditing && (
            <TouchableOpacity onPress={copyToClipboard} style={styles.copyBtn}>
              <Ionicons name="copy-outline" size={22} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>

        {!isVisible && !isEditing && (
          <TouchableOpacity style={styles.verifyBtn} onPress={authenticateUser}>
            <Text style={styles.verifyBtnText}>Verify to View</Text>
          </TouchableOpacity>
        )}

        {isEditing && (
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={handleUpdate}
            disabled={isUpdating}
          >
            <Text style={styles.updateBtnText}>
              {isUpdating ? "Updating..." : "Save Changes"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7', paddingVertical: 20 },
  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 20, // Added margin to separate from top header
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  label: { fontSize: 13, color: '#8E8E93', fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
  input: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    paddingVertical: 12,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  passwordInput: { flex: 1 },
  copyBtn: {
    padding: 10,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    marginLeft: 10
  },
  editingInput: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    marginTop: 4
  },
  separator: { height: 1, backgroundColor: '#E5E5EA', marginVertical: 15 },
  verifyBtn: { backgroundColor: '#007AFF', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  verifyBtnText: { color: '#FFF', fontWeight: '600', fontSize: 16 },
  updateBtn: { backgroundColor: '#34C759', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  updateBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});