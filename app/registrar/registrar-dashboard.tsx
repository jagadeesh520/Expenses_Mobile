import AppHeader from "@/components/AppHeader";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function RegistrarDashboard() {
  return (
    <View style={styles.container}>

      {/* 🌟 Professional Header */}
      <AppHeader
        title="Registrar Dashboard"
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subTitle}>
        Manage registrations and approvals
      </Text>

      <View style={styles.grid}>
        {/* Registrations */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("./RegistrarRequestsList")}
        >
          <Feather name="clipboard" size={34} color="#007bff" />
          <Text style={styles.cardTitle}>Registrations</Text>
          <Text style={styles.cardDesc}>View & Approve Registrations</Text>
        </TouchableOpacity>

        {/* Summary */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/registrar/Summary")}
        >
          <Feather name="bar-chart-2" size={34} color="#28a745" />
          <Text style={styles.cardTitle}>Summary</Text>
          <Text style={styles.cardDesc}>View Registration Statistics</Text>
        </TouchableOpacity>

        {/* Settings */}
        <TouchableOpacity style={styles.card}>
          <Feather name="settings" size={34} color="#fd7e14" />
          <Text style={styles.cardTitle}>Settings</Text>
          <Text style={styles.cardDesc}>Registrar Controls & Config</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button at Bottom Center */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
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
    paddingBottom: 100,
    backgroundColor: "#f8f9fa",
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
  logoutContainer: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logoutButton: {
    backgroundColor: "#dc3545",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    minWidth: 150,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

