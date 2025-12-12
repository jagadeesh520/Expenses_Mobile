import AppHeader from "@/components/AppHeader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { ComponentProps, useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

const REGION_STORAGE_KEY = "selectedRegion";

// All roles with their details (grouped by region)
const allRoles = [
  // EAST RAYALASEEMA
  {
    role: "Registrar",
    region: "East Rayalaseema",
    icon: "person-outline" as IconName,
    route: "/registrar",
    username: "Registrar",
  },
  {
    role: "Treasurer",
    region: "East Rayalaseema",
    icon: "cash-outline" as IconName,
    route: "/treasurer",
    username: "Treasurer",
  },
  {
    role: "Chairperson",
    region: "East Rayalaseema",
    icon: "person-circle-outline" as IconName,
    route: "/chairperson",
    username: "Chairperson@2026",
  },
  {
    role: "Coordinator",
    region: "East Rayalaseema",
    icon: "construct-outline" as IconName,
    route: "/coordinator",
    username: "ER_COORDINATOR",
  },
  {
    role: "LAC Convener",
    region: "East Rayalaseema",
    icon: "people-outline" as IconName,
    route: "/lac_convener",
    username: "Kathi1699",
  },
  // WEST RAYALASEEMA
  {
    role: "Chairperson",
    region: "West Rayalaseema",
    icon: "person-circle-outline" as IconName,
    route: "/chairperson",
    username: "jayanna",
  },
  {
    role: "Registrar",
    region: "West Rayalaseema",
    icon: "person-outline" as IconName,
    route: "/registrar",
    username: "Persis#321",
  },
  {
    role: "Treasurer",
    region: "West Rayalaseema",
    icon: "cash-outline" as IconName,
    route: "/treasurer",
    username: "treasurer",
  },
  {
    role: "Coordinator",
    region: "West Rayalaseema",
    icon: "construct-outline" as IconName,
    route: "/coordinator",
    username: "spicon26",
  },
  {
    role: "LAC Convener",
    region: "West Rayalaseema",
    icon: "people-outline" as IconName,
    route: "/lac_convener",
    username: "PSJU7679",
  },
  {
    role: "Regional Coordinator",
    region: "West Rayalaseema",
    icon: "briefcase-outline" as IconName,
    route: "/regional_coordinator",
    username: "trrr",
  },
] as const;

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [roles, setRoles] = useState(allRoles);

  useEffect(() => {
    loadRegion();
  }, []);

  const loadRegion = async () => {
    try {
      const region = await AsyncStorage.getItem(REGION_STORAGE_KEY);
      if (region) {
        setSelectedRegion(region);
        // Filter roles by selected region
        const filtered = allRoles.filter((role) => role.region === region);
        setRoles(filtered);
      } else {
        // No region selected, redirect to region selection
        router.replace("/");
      }
    } catch (err) {
      console.error("Error loading region:", err);
      Alert.alert("Error", "Failed to load region");
    }
  };

  const handleChangeRegion = async () => {
    Alert.alert(
      "Change Region",
      "Do you want to change the selected region?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Change",
          onPress: async () => {
            await AsyncStorage.removeItem(REGION_STORAGE_KEY);
            router.replace("/");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        title={`SPICON 2026 - ${selectedRegion || "Select User"}`}
        onProfilePress={handleChangeRegion}
      />

      {/* Region Badge */}
      {selectedRegion && (
        <View style={styles.regionBadge}>
          <Ionicons name="location" size={16} color="#007aff" />
          <Text style={styles.regionBadgeText}>{selectedRegion}</Text>
          <TouchableOpacity onPress={handleChangeRegion}>
            <Text style={styles.changeRegionText}>Change</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ⭐ Scrollable area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {roles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No roles found for this region</Text>
            </View>
          ) : (
            roles.map((roleItem, index) => (
              <TouchableOpacity
                key={index}
                style={styles.card}
                activeOpacity={0.75}
                onPress={() => router.push({ pathname: roleItem.route })}
              >
                <View style={styles.iconWrapper}>
                  <Ionicons name={roleItem.icon} size={42} color="#007aff" />
                </View>
                <Text style={styles.label}>{roleItem.role}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 18,
    backgroundColor: "#f4f6fa",
  },

  scrollContent: {
    paddingTop: 10,
    paddingBottom: 40,
  },

  container: {
    padding: 5,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 30,
    alignItems: "center",
    marginBottom: 20,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  iconWrapper: {
    padding: 12,
    borderRadius: 50,
    backgroundColor: "#e8f1ff",
    marginBottom: 12,
  },

  label: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
    textAlign: "center",
    marginTop: 12,
  },
  regionBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e8f1ff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 18,
    marginTop: 10,
    borderRadius: 20,
    gap: 8,
  },
  regionBadgeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#007aff",
  },
  changeRegionText: {
    fontSize: 12,
    color: "#007aff",
    textDecorationLine: "underline",
    marginLeft: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
});
