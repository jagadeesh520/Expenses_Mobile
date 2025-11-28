import AppHeader from "@/components/AppHeader";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function PaymentsList() {
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState({
    totalAmount: 0,
    totalPaid: 0,
    balance: 0,
  });

  // Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<any>(null);
  const [amount, setAmount] = useState("");

  const navigation = useNavigation<any>();

  const load = async () => {
    try {
      const listRes = await fetch("http://192.168.0.100:5000/api/cashier/list");
      const listJson = await listRes.json();

      setPayments(listJson.data || []);

      const summaryRes = await fetch("http://192.168.0.100:5000/api/cashier/summary");
      const summaryJson = await summaryRes.json();

      setSummary(summaryJson.data || summaryJson);
    } catch (err) {
      console.log("LOAD ERROR:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onAddPayment = async () => {
    if (!amount || isNaN(Number(amount))) {
      Alert.alert("Error", "Enter a valid amount");
      return;
    }

    const r = await fetch(
      `http://192.168.0.100:5000/api/cashier/${selectedId}/transaction`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      }
    );

    const data = await r.json();
    if (!r.ok) return Alert.alert("Error", data.error || "Failed");

    Alert.alert("Success", "Payment recorded");
    setModalVisible(false);
    setAmount("");
    load();
  };

  const openModal = (id: any) => {
    setSelectedId(id);
    setAmount("");
    setModalVisible(true);
  };

  const renderRow = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/customer/${item._id}`)}
    >
      <Text style={styles.name}>
        {item.name} <Text style={styles.phone}>({item.phone})</Text>
      </Text>

      <Text style={styles.profession}>Profession: {item.profession}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Total:</Text>
        <Text style={styles.value}>{item.totalAmount}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Paid:</Text>
        <Text style={[styles.value, { color: "#28a745" }]}>{item.paidAmount}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Balance:</Text>
        <Text
          style={[
            styles.value,
            { color: item.balance === 0 ? "#28a745" : "#d9534f" },
          ]}
        >
          {item.balance}
        </Text>
      </View>

      <TouchableOpacity style={styles.paymentBtn} onPress={() => openModal(item._id)}>
        <Text style={styles.paymentBtnText}>ADD PAYMENT</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f7f9fc" }}>
      {/* ⭐ HEADER ADDED */}
      <AppHeader title="Payments" onBackPress={() => router.back()} />

      {/* ⭐ CONTENT AREA */}
      <ScrollView style={styles.safe} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Summary</Text>

          <Text style={styles.summaryText}>
            Total Amount: <Text style={styles.highlight}>{summary.totalAmount}</Text>
          </Text>

          <Text style={styles.summaryText}>
            Total Paid:{" "}
            <Text style={[styles.highlight, { color: "#28a745" }]}>
              {summary.totalPaid}
            </Text>
          </Text>

          <Text style={styles.summaryText}>
            Balance:{" "}
            <Text style={[styles.highlight, { color: "#d9534f" }]}>
              {summary.balance}
            </Text>
          </Text>
        </View>

        {/* LIST INSIDE SCROLL */}
        <FlatList
          data={payments}
          keyExtractor={(p) => p._id}
          renderItem={renderRow}
          scrollEnabled={false}
        />

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Enter Payment Amount</Text>

            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              placeholder="Amount"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#ccc" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#28a745" }]}
                onPress={onAddPayment}
              >
                <Text style={{ color: "#fff" }}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    padding: 12,
  },

  summaryCard: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
  },

  summaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },

  summaryText: {
    fontSize: 16,
    marginBottom: 5,
  },

  highlight: {
    fontWeight: "bold",
    fontSize: 17,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
  },

  name: { fontSize: 18, fontWeight: "bold", marginBottom: 3 },
  phone: { fontSize: 16, color: "#555" },
  profession: { fontSize: 15, color: "#666", marginBottom: 10 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },

  label: { fontSize: 15, color: "#444" },
  value: { fontSize: 15, fontWeight: "600" },

  paymentBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: "center",
  },

  paymentBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalCard: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    elevation: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 18,
    fontSize: 16,
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  btn: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: 5,
  },
});
