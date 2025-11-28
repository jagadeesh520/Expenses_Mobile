import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface Summary {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  paid: number;
  totalAmount: number;
  totalPaidAmount: number;
}

export default function AdminSummary() {
  const [summary, setSummary] = useState<Summary | null>(null);

  const load = async () => {
    const r = await fetch("http://192.168.0.100:5000/api/adminSummary/summary");
    const data = await r.json();
    setSummary(data);
  };

  useEffect(() => {
    load();
  }, []);

  if (!summary) {
    return (
      <View style={styles.container}>
        <Text>Loading summary...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Admin Summary</Text>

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
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#f7f9fc" },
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
