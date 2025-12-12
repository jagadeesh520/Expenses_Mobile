import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const REGION_STORAGE_KEY = "selectedRegion";

export default function RegionSelection() {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkStoredRegion();
  }, []);

  const checkStoredRegion = async () => {
    try {
      const stored = await AsyncStorage.getItem(REGION_STORAGE_KEY);
      if (stored) {
        // Region already selected, go to home
        router.replace("/(tabs)/Home");
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.error("Error checking region:", err);
      setLoading(false);
    }
  };

  const handleRegionSelect = async (region: string) => {
    try {
      await AsyncStorage.setItem(REGION_STORAGE_KEY, region);
      setSelectedRegion(region);
      // Navigate to home with region filter
      router.replace("/(tabs)/Home");
    } catch (err) {
      Alert.alert("Error", "Failed to save region selection");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>SPICON 2026</Text>
        <Text style={styles.subtitle}>Select Your Region</Text>
      </View>

      {/* Region Selection Cards */}
      <View style={styles.regionContainer}>
        {/* East Rayalaseema Card */}
        <TouchableOpacity
          style={[
            styles.regionCard,
            selectedRegion === "East Rayalaseema" && styles.regionCardSelected,
          ]}
          onPress={() => handleRegionSelect("East Rayalaseema")}
          activeOpacity={0.8}
        >
          <View style={[styles.iconContainer, styles.iconContainerEast]}>
            <Ionicons name="location" size={48} color="#007aff" />
          </View>
          <Text style={styles.regionTitle}>East Rayalaseema</Text>
          <Text style={styles.regionDesc}>
            Tap to view East Rayalaseema roles and dashboards
          </Text>
        </TouchableOpacity>

        {/* West Rayalaseema Card */}
        <TouchableOpacity
          style={[
            styles.regionCard,
            selectedRegion === "West Rayalaseema" && styles.regionCardSelected,
          ]}
          onPress={() => handleRegionSelect("West Rayalaseema")}
          activeOpacity={0.8}
        >
          <View style={[styles.iconContainer, styles.iconContainerWest]}>
            <Ionicons name="location" size={48} color="#28a745" />
          </View>
          <Text style={styles.regionTitle}>West Rayalaseema</Text>
          <Text style={styles.regionDesc}>
            Tap to view West Rayalaseema roles and dashboards
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Please select your region to continue
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fa",
    padding: 20,
    justifyContent: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6fa",
  },
  header: {
    alignItems: "center",
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    fontWeight: "500",
  },
  regionContainer: {
    gap: 20,
  },
  regionCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e0e0e0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  regionCardSelected: {
    borderColor: "#007aff",
    backgroundColor: "#e8f1ff",
  },
  iconContainer: {
    marginBottom: 20,
    padding: 15,
    borderRadius: 50,
  },
  iconContainerEast: {
    backgroundColor: "#e8f1ff",
  },
  iconContainerWest: {
    backgroundColor: "#e8f5e9",
  },
  regionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: 8,
  },
  regionDesc: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  footer: {
    marginTop: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#999",
    fontStyle: "italic",
  },
});

