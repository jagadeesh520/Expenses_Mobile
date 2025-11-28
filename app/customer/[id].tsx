import AppHeader from "@/components/AppHeader";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface Transaction {
  amount: number;
  date: string;
  note?: string;
}

interface Customer {
  _id: string;
  name: string;
  phone: string;
  address: string;
  profession: string;
  totalAmount: number;
  paidAmount: number;
  balance: number;
  status: string;

  age?: string;
  gender?: string;
  district?: string;
  euEgf?: string;
  married?: string;
  spouseName?: string;
  childrenCount?: string;
  child1Name?: string;
  child1Age?: string;
  child2Name?: string;
  child2Age?: string;
  child3Name?: string;
  child3Age?: string;
  recommendedByRole?: string;
  recommenderName?: string;
  recommenderMobile?: string;
  registrationCategory?: string;
  dateOfPayment?: string;
  transactionId?: string;
  modeOfPayment?: string;

  transactions: Transaction[];
}

export default function CustomerDetails() {
  const { id } = useLocalSearchParams();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDetails = async () => {
    try {
      const res = await fetch(
        `http://192.168.0.100:5000/api/cashier/customer/${id}`
      );

      const txt = await res.text();
      console.log("DETAIL RAW RESPONSE:", txt);

      const data = JSON.parse(txt);
      setCustomer(data.data);
    } catch (err) {
      console.log("DETAIL ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, []);

  if (loading || !customer) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f7f9fc" }}>
      {/* ⭐ Header */}
      <AppHeader title="Customer Details" onBackPress={() => router.back()} />

      <ScrollView style={styles.safe} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <Text style={styles.title}>{customer.name}</Text>
          <Text style={styles.sub}>Phone: {customer.phone}</Text>
        </View>

        {/* Personal Info */}
        <View style={styles.section}>
          <Text style={styles.heading}>Personal Information</Text>
          <Text>Age: {customer.age || "-"}</Text>
          <Text>Gender: {customer.gender || "-"}</Text>
          <Text>Profession: {customer.profession || "-"}</Text>
          <Text>District: {customer.district || "-"}</Text>
          <Text>EU/EGF: {customer.euEgf || "-"}</Text>
        </View>

        {/* Family Info */}
        <View style={styles.section}>
          <Text style={styles.heading}>Family Details</Text>
          <Text>Married: {customer.married || "No"}</Text>
          <Text>Spouse: {customer.spouseName || "-"}</Text>
          <Text>Children: {customer.childrenCount || "0"}</Text>

          {customer.child1Name && (
            <Text>Child 1: {customer.child1Name} ({customer.child1Age})</Text>
          )}
          {customer.child2Name && (
            <Text>Child 2: {customer.child2Name} ({customer.child2Age})</Text>
          )}
          {customer.child3Name && (
            <Text>Child 3: {customer.child3Name} ({customer.child3Age})</Text>
          )}
        </View>

        {/* Recommendation */}
        <View style={styles.section}>
          <Text style={styles.heading}>Recommendation</Text>
          <Text>Role: {customer.recommendedByRole || "-"}</Text>
          <Text>Name: {customer.recommenderName || "-"}</Text>
          <Text>Mobile: {customer.recommenderMobile || "-"}</Text>
        </View>

        {/* Payment Summary */}
        <View style={styles.section}>
          <Text style={styles.heading}>Payment Summary</Text>
          <Text>Total Amount: {customer.totalAmount}</Text>
          <Text style={{ color: "#28a745" }}>Paid Amount: {customer.paidAmount}</Text>
          <Text style={{ color: customer.balance === 0 ? "#28a745" : "#d9534f" }}>
            Balance: {customer.balance}
          </Text>
          <Text>Status: {customer.status}</Text>
        </View>

        {/* Transactions */}
        <View style={styles.section}>
          <Text style={styles.heading}>Transactions</Text>

          {customer.transactions.length === 0 ? (
            <Text>No transactions recorded.</Text>
          ) : (
            customer.transactions.map((t, i) => (
              <View key={i} style={styles.transactionBox}>
                <Text>Amount: ₹{t.amount}</Text>
                <Text>Date: {new Date(t.date).toDateString()}</Text>
                <Text>Note: {t.note || "-"}</Text>
              </View>
            ))
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  headerCard: {
    padding: 20,
    backgroundColor: "#fff",
    marginVertical: 10,
    borderRadius: 12,
    elevation: 4,
  },

  title: { fontSize: 24, fontWeight: "bold" },
  sub: { fontSize: 16, marginTop: 4, color: "#666" },

  section: {
    backgroundColor: "#fff",
    padding: 15,
    marginTop: 15,
    borderRadius: 10,
    elevation: 3,
  },

  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },

  transactionBox: {
    padding: 12,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    marginBottom: 8,
  },
});
