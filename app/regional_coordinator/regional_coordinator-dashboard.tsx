import AppHeader from "@/components/AppHeader";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function RegionalCoordinatorDashboard() {
  return (
    <View style={styles.container}>

      {/* 🌟 Professional Header */}
      <AppHeader
        title="Regional Coordinator Dashboard"
        onLogoutPress={logout}
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subTitle}>
        Manage regional operations & summaries
      </Text>

      <View style={styles.grid}>
        {/* Regional Requests */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("./RegionalCoordinatorRequestsList")}
        >
          <Feather name="clipboard" size={34} color="#007bff" />
          <Text style={styles.cardTitle}>Regional Requests</Text>
          <Text style={styles.cardDesc}>View & Manage Requests</Text>
        </TouchableOpacity>

        {/* Summary */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/regional_coordinator/Summary")}
        >
          <Feather name="bar-chart-2" size={34} color="#28a745" />
          <Text style={styles.cardTitle}>Summary</Text>
          <Text style={styles.cardDesc}>View Regional Statistics</Text>
        </TouchableOpacity>

        {/* Settings */}
        <TouchableOpacity style={styles.card}>
          <Feather name="settings" size={34} color="#fd7e14" />
          <Text style={styles.cardTitle}>Settings</Text>
          <Text style={styles.cardDesc}>Regional Controls & Config</Text>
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

