import AppHeader from "@/components/AppHeader";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { ComponentProps } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

const departments = [
  { name: "Admin", icon: "person-circle-outline" as IconName, route: "/admin" },
  { name: "Cashier", icon: "cash-outline" as IconName, route: "/cashier" },
  { name: "Worker", icon: "construct-outline" as IconName, route: "/worker" },
  { name: "Manager", icon: "briefcase-outline" as IconName, route: "/manager" },
  { name: "HR", icon: "people-outline" as IconName, route: "/hr" },
] as const;

export default function Home() {
  return (
    <View style={styles.screen}>
      <AppHeader title="Select Department" />

      {/* ⭐ Scrollable area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container}>
          {departments.map((d, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              activeOpacity={0.75}
              onPress={() => router.push({ pathname: d.route })}
            >
              <View style={styles.iconWrapper}>
                <Ionicons name={d.icon} size={42} color="#007aff" />
              </View>
              <Text style={styles.label}>{d.name}</Text>
            </TouchableOpacity>
          ))}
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
    fontSize: 17,
    fontWeight: "600",
    color: "#222",
  },
});
