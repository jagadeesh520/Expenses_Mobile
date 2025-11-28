import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import WorkflowStepper from "../WorkflowStepper";

type WorkerRequestItem = {
  _id: string;
  title: string;
  amount: number;
  description: string;
  status: string;
  workerImages?: string[];
  cashierImages?: string[];
};

export default function WorkerRequests() {
  const [list, setList] = useState<WorkerRequestItem[]>([]);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const BASE_URL = "http://192.168.0.100:5000";

  const load = async () => {
    try {
      const r = await fetch(`${BASE_URL}/api/worker/my-requests/123`);
      const data = await r.json();
      setList(data);
    } catch (err) {
      console.log("Error loading:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markReceived = async (id: string) => {
    try {
      const r = await fetch(`${BASE_URL}/api/worker/request/${id}/received`, {
        method: "POST",
      });

      const data = await r.json();
      if (!r.ok) return Alert.alert("Error", data.error);

      Alert.alert("Success", "Amount marked as received!");
      load();
    } catch (err) {
      Alert.alert("Network Error");
    }
  };

  const convertToStep = (status: string) => {
    switch (status) {
      case "pending":
        return "requested";
      case "approved":
        return "approved";
      case "paid":
        return "paid";
      case "received":
      case "completed":
        return "received";
      default:
        return "requested";
    }
  };

  const ImageList = ({ images }: { images?: string[] }) => {
    if (!images || images.length === 0) return null;

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 10 }}
      >
        {images.map((img, index) => (
          <Pressable key={index} onPress={() => setZoomImage(img)}>
            <Image
              source={{ uri: `${BASE_URL}/uploads/${img}` }}
              style={styles.imageThumb}
            />
          </Pressable>
        ))}
      </ScrollView>
    );
  };

  const renderRow = ({ item }: { item: WorkerRequestItem }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.amount}>₹ {item.amount}</Text>

      <Text style={styles.status}>
        Status: <Text style={styles.statusValue}>{item.status}</Text>
      </Text>

      <Text style={styles.desc}>{item.description}</Text>

      {/* Worker images */}
      <Text style={styles.sectionTitle}>Your Uploaded Bills:</Text>
      <ImageList images={item.workerImages} />

      {/* Cashier payment screenshots */}
      {(item.status === "paid" || item.status === "received") && (
        <>
          <Text style={styles.sectionTitle}>Cashier Payment Proof:</Text>
          <ImageList images={item.cashierImages} />
        </>
      )}

      {/* Stepper */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <WorkflowStepper status={convertToStep(item.status)} />
      </ScrollView>

      {/* Mark as received */}
      {item.status === "paid" && (
        <TouchableOpacity
          style={styles.btn}
          onPress={() => markReceived(item._id)}
        >
          <Text style={styles.btnText}>Mark as Received</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f4f6fa" }}>
      {/* ⭐ HEADER */}
      <AppHeader title="My Requests" onBackPress={() => router.back()} />

      <View style={styles.container}>
        <FlatList data={list} keyExtractor={(i) => i._id} renderItem={renderRow} />
      </View>

      {/* ZOOM IMAGE MODAL */}
      <Modal visible={zoomImage !== null} transparent>
        <View style={styles.modalBg}>
          <Pressable style={styles.closeBtn} onPress={() => setZoomImage(null)}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          {zoomImage && (
            <Image
              source={{ uri: `${BASE_URL}/uploads/${zoomImage}` }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, flex: 1 },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    elevation: 3,
  },

  title: { fontSize: 18, fontWeight: "bold", color: "#2c3e50" },

  amount: {
    fontSize: 18,
    marginVertical: 6,
    color: "#007bff",
    fontWeight: "bold",
  },

  status: { fontSize: 14, color: "#555" },
  statusValue: { fontWeight: "bold", color: "#d35400" },

  desc: { marginVertical: 8, color: "#666" },

  sectionTitle: {
    fontWeight: "600",
    fontSize: 15,
    marginTop: 10,
    color: "#333",
  },

  imageThumb: {
    width: 140,
    height: 180,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#eee",
  },

  btn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "90%",
    height: "80%",
  },
  closeBtn: {
    position: "absolute",
    top: 50,
    right: 30,
    zIndex: 10,
  },
  closeText: { fontSize: 35, color: "#fff" },
});
