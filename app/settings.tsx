import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SecureStore from 'expo-secure-store';

export default function Settings() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await SecureStore.deleteItemAsync('userToken');
          router.replace('/login');
        }
      }
    ]);
  };

  const SettingItem = ({ icon, title, onPress, isDestructive = false }: any) => (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.itemLeft}>
        <View style={[styles.iconBox, { backgroundColor: isDestructive ? '#FF3B3015' : '#007AFF15' }]}>
          <Ionicons name={icon} size={22} color={isDestructive ? '#FF3B30' : '#007AFF'} />
        </View>
        <Text style={[styles.itemText, { color: isDestructive ? '#FF3B30' : '#1C1C1E' }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={28} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Account</Text>
        <View style={styles.card}>
          <SettingItem
            icon="key-outline"
            title="Change Account Password"
            onPress={() => Alert.alert("Coming Soon", "The password change feature will be available in the next update.")}
          />
          <View style={styles.separator} />
          <SettingItem
            icon="moon-outline"
            title="Theme (Light/Dark)"
            onPress={() => Alert.alert("Coming Soon", "Dark mode is currently under development.")}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>App</Text>
        <View style={styles.card}>
          <SettingItem
            icon="log-out-outline"
            title="Logout"
            onPress={handleLogout}
            isDestructive={true}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  backBtn: { padding: 4 },
  section: { marginTop: 24, paddingHorizontal: 16 },
  sectionLabel: {
    fontSize: 13,
    color: '#8E8E93',
    textTransform: 'uppercase',
    marginBottom: 8,
    marginLeft: 4
  },
  card: { backgroundColor: '#FFF', borderRadius: 12, overflow: 'hidden' },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  itemText: { fontSize: 16, fontWeight: '500' },
  separator: { height: 1, backgroundColor: '#F2F2F7', marginLeft: 64 },
});