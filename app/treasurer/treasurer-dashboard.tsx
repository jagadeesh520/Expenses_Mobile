import AppHeader from "@/components/AppHeader";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function TreasurerDashboard() {
  return (
    <View style={styles.container}>

      {/* 🌟 Reusable Premium Header */}
      <AppHeader
        title="Treasurer Dashboard"
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subtitle}>Choose an action</Text>

      {/* View User Payments */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/treasurer/PaymentsList")}
      >
        <Ionicons name="list-outline" size={40} color="#34C759" />
        <Text style={styles.cardText}>View Payment Records</Text>
      </TouchableOpacity>

      {/* Summary */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/treasurer/treasurer-summary")}
      >
        <Ionicons name="stats-chart-outline" size={40} color="#FF9500" />
        <Text style={styles.cardText}>View Summary</Text>
      </TouchableOpacity>

      {/* Approved Worker Requests */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/treasurer/TreasurerApprovedRequests")}
      >
        <Ionicons name="cash-outline" size={40} color="#FF3B30" />
        <Text style={styles.cardText}>Approve Worker Payments</Text>
      </TouchableOpacity>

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
    top:60,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  subtitle: {
    fontSize: 17,
    marginTop: 20,
    marginBottom: 20,
    color: "#555",
    fontWeight: "500",
  },

  card: {
    width: "100%",
    paddingVertical: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    marginBottom: 18,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },

    elevation: 3,
    borderWidth: 1,
    borderColor: "#EFEFEF",
  },

  cardText: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: "600",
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

