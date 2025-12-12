import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { logout } from "../utils/logout";

export default function LacConvenerDashboard() {
  return (
    <View style={styles.container}>
      
      {/* 🌟 Premium App Header */}
      <AppHeader
        title="LAC Convener Dashboard"
        onProfilePress={() => router.push("/(tabs)/Home")}
      />

      <Text style={styles.subtitle}>Select an action</Text>

      <View style={styles.cardContainer}>
        
        {/* Raise New Request */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/lac_convener/add-request")}
        >
          <Text style={styles.cardTitle}>Raise New Request</Text>
          <Text style={styles.cardDesc}>
            Submit a new cash requirement to admin.
          </Text>
        </TouchableOpacity>

        {/* My Requests */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/lac_convener/lac_convenerRequests")}
        >
          <Text style={styles.cardTitle}>My Requests</Text>
          <Text style={styles.cardDesc}>
            Track status of your previous requests.
          </Text>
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
    top:60,
    paddingHorizontal: 20,
    paddingBottom: 100,
    backgroundColor: "#f5f7fb",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
    color: "#555",
    fontWeight: "500",
  },

  cardContainer: {
    marginTop: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },

    elevation: 3,
    borderWidth: 1,
    borderColor: "#eee",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007bff",
  },

  cardDesc: {
    color: "#666",
    marginTop: 6,
    fontSize: 14,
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

