import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  const router = useRouter();

  // Navigation to the new dedicated settings page
  const handleProfilePress = () => {
    router.push('/settings');
  };

  const CategoryCard = ({ title, subtitle, icon, route, color, disabled = false }: any) => (
    <TouchableOpacity
      style={[styles.card, disabled && styles.disabledCard]}
      onPress={() => !disabled && router.push(route)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={28} color={disabled ? '#8E8E93' : color} />
      </View>

      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, disabled && { color: '#8E8E93' }]}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Share Stash</Text>
            <Text style={styles.headerSubtitle}>Manage your sensitive data</Text>
          </View>
          <TouchableOpacity onPress={handleProfilePress} style={styles.profileBtn}>
            <Ionicons name="person-circle-outline" size={40} color="#007AFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          <CategoryCard
            title="Passwords"
            subtitle="View and manage credentials"
            icon="key-outline"
            route="/passwords"
            color="#007AFF"
          />

          <CategoryCard
            title="Photos"
            subtitle="Encrypted image gallery"
            icon="images-outline"
            route="/home"
            color="#AF52DE"
            disabled={true}
          />

          <CategoryCard
            title="Videos"
            subtitle="Protected video storage"
            icon="videocam-outline"
            route="/home"
            color="#FF9500"
            disabled={true}
          />

          <CategoryCard
            title="Settings"
            subtitle="App and security options"
            icon="settings-outline"
            route="/home"
            color="#8E8E93"
            disabled={true}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F2F2F7' },
  container: { padding: 24 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 10
  },
  greeting: { fontSize: 34, fontWeight: '800', color: '#1C1C1E', letterSpacing: -0.5 },
  headerSubtitle: { fontSize: 16, color: '#8E8E93', marginTop: 4 },
  profileBtn: { padding: 4 },
  grid: { gap: 16 },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3
  },
  disabledCard: { opacity: 0.6 },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16
  },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1C1C1E' },
  cardSubtitle: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
});