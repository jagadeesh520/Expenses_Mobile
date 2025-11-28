import AppHeader from "@/components/AppHeader";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function CashierDashboard() {
  return (
    <View style={styles.container}>

      {/* 🌟 Reusable Premium Header */}
      <AppHeader
        title="Cashier Dashboard"
        onLogoutPress={logout}
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subtitle}>Choose an action</Text>

      {/* View User Payments */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/cashier/PaymentsList")}
      >
        <Ionicons name="list-outline" size={40} color="#34C759" />
        <Text style={styles.cardText}>View Payment Records</Text>
      </TouchableOpacity>

      {/* Summary */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/cashier/cashier-summary")}
      >
        <Ionicons name="stats-chart-outline" size={40} color="#FF9500" />
        <Text style={styles.cardText}>View Summary</Text>
      </TouchableOpacity>

      {/* Approved Worker Requests */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/cashier/CashierApprovedRequests")}
      >
        <Ionicons name="cash-outline" size={40} color="#FF3B30" />
        <Text style={styles.cardText}>Approve Worker Payments</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    top:60,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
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
});
