import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { API_ENDPOINTS } from "@/constants/api";

export default function TreasurerSummary() {
  const [summary, setSummary] = useState({
    totalAmount: 0,
    totalPaid: 0,
    balance: 0,
  });

  const load = async () => {
    try {
      const summaryRes = await fetch(API_ENDPOINTS.CASHIER.SUMMARY);
      const summaryJson = await summaryRes.json();
      setSummary(summaryJson.data || summaryJson);
    } catch (err) {
      console.error("Error loading summary:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <AppHeader title="Treasurer Summary" onBackPress={() => router.back()} />
      <ScrollView style={styles.scrollView}>
        <View style={styles.card}>
          <Text style={styles.title}>Payment Summary</Text>

          <Text style={styles.item}>
            Total Amount: ₹{summary.totalAmount}
          </Text>

          <Text style={[styles.item, styles.paid]}>
            Total Paid: ₹{summary.totalPaid}
          </Text>

          <Text style={[styles.item, styles.balance]}>
            Balance: ₹{summary.balance}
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
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    marginBottom: 20,
  },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  item: { fontSize: 18, marginBottom: 10 },
  paid: { color: "#28a745", fontWeight: "bold" },
  balance: { color: "#d9534f", fontWeight: "bold" },
});

