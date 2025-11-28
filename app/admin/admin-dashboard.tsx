import AppHeader from "@/components/AppHeader";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function AdminDashboard() {
  return (
    <View style={styles.container}>

      {/* 🌟 Professional Header */}
      <AppHeader
        title="Admin Dashboard"
        onLogoutPress={logout}
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subTitle}>
        Manage all worker requests & summaries
      </Text>

      <View style={styles.grid}>
        {/* Worker Requests */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("./AdminRequestsList")}
        >
          <Feather name="clipboard" size={34} color="#007bff" />
          <Text style={styles.cardTitle}>Worker Requests</Text>
          <Text style={styles.cardDesc}>Approve or Reject Requests</Text>
        </TouchableOpacity>

        {/* Summary */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/admin/Summary")}
        >
          <Feather name="bar-chart-2" size={34} color="#28a745" />
          <Text style={styles.cardTitle}>Summary</Text>
          <Text style={styles.cardDesc}>View Total Paid & Balance</Text>
        </TouchableOpacity>

        {/* Workers */}
        <TouchableOpacity style={styles.card}>
          <Feather name="users" size={34} color="#6f42c1" />
          <Text style={styles.cardTitle}>Workers</Text>
          <Text style={styles.cardDesc}>Manage Worker Profiles</Text>
        </TouchableOpacity>

        {/* Settings */}
        <TouchableOpacity style={styles.card}>
          <Feather name="settings" size={34} color="#fd7e14" />
          <Text style={styles.cardTitle}>Settings</Text>
          <Text style={styles.cardDesc}>Admin Controls & Config</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fa",
  },

  logoutBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    flexDirection: "row",
    backgroundColor: "#dc3545",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
    zIndex: 10,
  },

  logoutText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },

  heading: {
    marginTop: 40,
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },

  subTitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 30,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
  },

  cardDesc: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },
});
