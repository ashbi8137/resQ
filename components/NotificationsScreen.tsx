// C:\Users\ashpu\OneDrive\Desktop\ResQ-Dev\app\(tabs)\index.tsx
import { Ionicons } from "@expo/vector-icons"
import { router } from 'expo-router'
import React, { useState } from "react"
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native"

type IconName = keyof typeof Ionicons.glyphMap

export default function NotificationsScreen() {
  const [refreshing, setRefreshing] = useState(false)
  const notifications: { id: string; title: string; body: string; time: string; icon: IconName }[] = [
    { id: '1', title: 'New Alert Assigned', body: 'Assigned to incident #A1B2C3.', time: '2m ago', icon: 'alert-circle-outline' as IconName },
    { id: '2', title: 'Status Update', body: 'Incident #D4E5F6 is in progress.', time: '15m ago', icon: 'time-outline' as IconName },
    { id: '3', title: 'Evidence Uploaded', body: '2 files added to #G7H8I9.', time: '1h ago', icon: 'cloud-upload-outline' as IconName },
    { id: '4', title: 'Resolved', body: 'Incident #J1K2L3 marked resolved.', time: '3h ago', icon: 'checkmark-done-outline' as IconName },
  ]

  const handleBack = () => {
    router.back()
  }

  const onRefresh = () => {
    setRefreshing(true)
    // Simulate refresh; replace with real fetch when backend is ready
    setTimeout(() => setRefreshing(false), 800)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}> 
        <TouchableOpacity onPress={handleBack} style={styles.headerIconButton}>
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#3B82F6"]} tintColor="#3B82F6" />
        }
        ListHeaderComponent={
          <View style={styles.sectionHeader}>
            <Ionicons name="notifications-outline" size={18} color="#2563EB" />
            <Text style={styles.sectionTitle}>Recent Notifications</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>
                <Ionicons name={item.icon} size={16} color="#2563EB" />
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardTime}>{item.time}</Text>
            </View>
            <Text style={styles.cardBody}>{item.body}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Ionicons name="notifications-outline" size={40} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>All Caught Up</Text>
            <Text style={styles.emptySub}>You have no notifications right now.</Text>
          </View>
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    position: 'relative',
    backgroundColor: '#0F172A',
    paddingTop: 50,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    marginLeft: 6,
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  cardTime: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
  },
  cardBody: {
    fontSize: 13,
    color: '#374151',
  },
  emptyWrap: {
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  emptySub: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
  },
})
