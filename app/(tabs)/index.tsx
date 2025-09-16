import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const userName = "Mohammed"; // TODO: اقرؤها من الستور/الـ API لاحقًا

  const medicationReminders = [
    { id: "1", name: "Metformin 500mg", time: "08:00 AM" },
    { id: "2", name: "Atorvastatin 20mg", time: "09:00 PM" },
  ];

  const vitals = [
    { id: "hr", label: "HR", value: "72 bpm", icon: "heart-outline" as const },
    { id: "bp", label: "BP", value: "118/76", icon: "fitness-outline" as const },
    { id: "st", label: "Steps", value: "3,240", icon: "walk-outline" as const },
  ];

  const nextAppointment = {
    at: "Thu, 26 Sep · 10:30 AM",
    with: "Dr. Sara Al-Qahtani",
    place: "King Saud Med Center · Rm 312",
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.hi}>Welcome back,</Text>
          <Text style={styles.name}>{userName}</Text>
        </View>
        <TouchableOpacity style={styles.notif} onPress={() => Alert.alert("Notifications", "No new alerts")}>
          <Ionicons name="notifications-outline" size={22} color="#2E86AB" />
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.row}>
        <ActionCard icon="medkit-outline" title="Medications" onPress={() => Alert.alert("Medications")} />
        <ActionCard icon="calendar-outline" title="Appointments" onPress={() => Alert.alert("Appointments")} />
      </View>
      <View style={styles.row}>
        <ActionCard icon="heart-outline" title="Vitals" onPress={() => Alert.alert("Vitals")} />
        <ActionCard icon="chatbubble-ellipses-outline" title="Alerts" onPress={() => Alert.alert("Alerts")} />
      </View>

      {/* Vitals snapshot */}
      <View style={styles.block}>
        <Text style={styles.blockTitle}>Today’s Snapshot</Text>
        <View style={styles.chipsRow}>
          {vitals.map(v => (
            <View key={v.id} style={styles.chip}>
              <Ionicons name={v.icon} size={18} color="#27AE60" />
              <Text style={styles.chipLabel}>{v.label}</Text>
              <Text style={styles.chipValue}>{v.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Reminders */}
      <View style={styles.block}>
        <Text style={styles.blockTitle}>Upcoming meds</Text>
        {medicationReminders.map(m => (
          <View key={m.id} style={styles.reminderRow}>
            <Ionicons name="time-outline" size={18} color="#2E86AB" />
            <Text style={styles.reminderText}>{m.name}</Text>
            <Text style={styles.reminderTime}>{m.time}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.linkBtn} onPress={() => Alert.alert("View all meds")}>
          <Text style={styles.linkBtnText}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* Next appointment */}
      <View style={styles.block}>
        <Text style={styles.blockTitle}>Next appointment</Text>
        <View style={styles.appBox}>
          <Ionicons name="calendar-outline" size={24} color="#2E86AB" />
          <View style={{ flex: 1 }}>
            <Text style={styles.appWhen}>{nextAppointment.at}</Text>
            <Text style={styles.appWith}>{nextAppointment.with}</Text>
            <Text style={styles.appWhere}>{nextAppointment.place}</Text>
          </View>
          <TouchableOpacity onPress={() => Alert.alert("Details")}>
            <Ionicons name="chevron-forward-outline" size={22} color="#7b8794" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Add measurement */}
      <TouchableOpacity style={styles.primaryBtn} onPress={() => Alert.alert("Add measurement")}>
        <Ionicons name="add-circle-outline" size={20} color="#fff" />
        <Text style={styles.primaryText}>Add new measurement</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ActionCard({
  icon,
  title,
  onPress,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Ionicons name={icon} size={28} color="#2E86AB" />
      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
}

const ACCENT = "#8EDBE3";

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: "#f9fafa", flexGrow: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  hi: { color: "#6b7b8c", fontSize: 14 },
  name: { color: "#2E86AB", fontSize: 22, fontWeight: "800" },
  notif: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: "#fff", alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },

  row: { flexDirection: "row", gap: 12, marginBottom: 12 },
  card: {
    flex: 1, backgroundColor: "#fff", borderRadius: 16, paddingVertical: 18, alignItems: "center", gap: 8,
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  cardText: { color: "#2E86AB", fontWeight: "700" },

  block: {
    backgroundColor: "#fff", borderRadius: 16, padding: 16, marginBottom: 12,
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2,
  },
  blockTitle: { fontSize: 16, fontWeight: "800", color: "#34495e", marginBottom: 10 },

  chipsRow: { flexDirection: "row", gap: 10 },
  chip: { flex: 1, backgroundColor: "#F8FAFC", borderRadius: 12, padding: 12, alignItems: "flex-start", gap: 4 },
  chipLabel: { color: "#7b8794", fontSize: 12, fontWeight: "700" },
  chipValue: { color: "#27AE60", fontSize: 16, fontWeight: "800" },

  reminderRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8 },
  reminderText: { flex: 1, color: "#3d4b57", fontWeight: "600" },
  reminderTime: { color: "#2E86AB", fontWeight: "700" },
  linkBtn: { alignSelf: "flex-end", marginTop: 8 },
  linkBtnText: { color: "#2E86AB", fontWeight: "700" },

  appBox: { flexDirection: "row", gap: 12, alignItems: "center" },
  appWhen: { fontWeight: "800", color: "#2c3e50" },
  appWith: { color: "#3d4b57" },
  appWhere: { color: "#6b7b8c", fontSize: 12 },

  primaryBtn: {
    height: 52, backgroundColor: ACCENT, borderRadius: 14, alignItems: "center", justifyContent: "center",
    flexDirection: "row", gap: 8, marginTop: 4,
  },
  primaryText: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
