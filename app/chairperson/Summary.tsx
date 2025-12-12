import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { API_ENDPOINTS } from "@/constants/api";

interface Summary {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  paid: number;
  totalAmount: number;
  totalPaidAmount: number;
}

export default function ChairpersonSummary() {
  const [summary, setSummary] = useState<Summary | null>(null);

  const load = async () => {
    const r = await fetch(API_ENDPOINTS.ADMIN.SUMMARY);
    const data = await r.json();
    setSummary(data);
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
      <AppHeader title="Summary" onBackPress={() => router.back()} />
      <ScrollView style={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Chairperson Summary</Text>

          <Text style={styles.item}>Total Requests: {summary.total}</Text>

          <Text style={[styles.item, styles.pending]}>
            Pending: {summary.pending}
          </Text>

          <Text style={[styles.item, styles.approved]}>
            Approved: {summary.approved}
          </Text>

          <Text style={[styles.item, styles.rejected]}>
            Rejected: {summary.rejected}
          </Text>

          <Text style={[styles.item, styles.paid]}>
            Paid: {summary.paid}
          </Text>

          <Text style={styles.item}>
            Total Requested Amount: ₹{summary.totalAmount}
          </Text>

          <Text style={styles.item}>
            Total Paid Amount: ₹{summary.totalPaidAmount}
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
  paid: { color: "#007bff", fontWeight: "bold" },
});

