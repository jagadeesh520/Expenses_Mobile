import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { API_ENDPOINTS } from "@/constants/api";

interface RegistrationSummary {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export default function RegistrarSummary() {
  const [summary, setSummary] = useState<RegistrationSummary | null>(null);

  const load = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.REGISTRAR.REGISTRATIONS);
      const result = await res.json();
      if (result.success) {
        const data = result.data;
        const stats = {
          total: data.length,
          pending: data.filter((r: any) => r.registrationStatus === "pending").length,
          approved: data.filter((r: any) => r.registrationStatus === "approved").length,
          rejected: data.filter((r: any) => r.registrationStatus === "rejected").length,
        };
        setSummary(stats);
      }
    } catch (err) {
      console.error("Error loading summary:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!summary) {
    return (
      <View style={styles.container}>
        <AppHeader title="Summary" onBackPress={() => router.back()} />
        <View style={styles.loadingContainer}>
          <Text>Loading summary...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader title="Registration Summary" onBackPress={() => router.back()} />
      <ScrollView style={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Registration Statistics</Text>

          <Text style={styles.item}>Total Registrations: {summary.total}</Text>

          <Text style={[styles.item, styles.pending]}>
            Pending: {summary.pending}
          </Text>

          <Text style={[styles.item, styles.approved]}>
            Approved: {summary.approved}
          </Text>

          <Text style={[styles.item, styles.rejected]}>
            Rejected: {summary.rejected}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f9fc",
  },
  scrollView: {
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    marginBottom: 20,
  },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  item: { fontSize: 18, marginBottom: 10 },
  pending: { color: "orange", fontWeight: "bold" },
  approved: { color: "green", fontWeight: "bold" },
  rejected: { color: "red", fontWeight: "bold" },
});

