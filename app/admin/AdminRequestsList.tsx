import AppHeader from "@/components/AppHeader";
import { router } from "expo-router";
import { SetStateAction, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import WorkflowStepper from "../WorkflowStepper";

type RequestStatus = "pending" | "approved" | "rejected" | "paid" | "received";

interface RequestItem {
  _id: string;
  title: string;
  amount: number;
  description: string;
  status: RequestStatus;
  workerImages?: string[];
  cashierImages?: string[];
}

const BASE_URL = "http://192.168.0.100:5000";


/* ==========================================================
    ✔ CHILD COMPONENT — Request Card
========================================================== */
function RequestCard({ item, approve, reject, openZoom }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  const getImages = () => {
    const arr: string[] = [];
    if (item.workerImages?.length) arr.push(item.workerImages[0]);
    if (item.cashierImages?.length) arr.push(item.cashierImages[0]);
    return arr;
  };

  const images = getImages();

  const getStatusColor = (status: RequestStatus) => {
    switch (status) {
      case "pending": return "#ff9800";
      case "approved": return "#2196F3";
      case "paid": return "#9C27B0";
      case "received": return "#4CAF50";
      case "rejected": return "#f44336";
      default: return "#333";
    }
  };

  const convertToStep = (status: RequestStatus) => {
    switch (status) {
      case "pending": return "requested";
      case "approved": return "approved";
      case "paid": return "paid";
      case "received": return "received";
      default: return "requested";
    }
  };

  return (
    <View style={styles.card}>

      {/* ==== IMAGE CAROUSEL ==== */}
      {images.length > 0 && (
        <>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const x = e.nativeEvent.contentOffset.x;
              const index = Math.round(x / 300);
              setActiveIndex(index);
            }}
            scrollEventThrottle={16}
            style={{ marginBottom: 12 }}
          >
            {images.map((img, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => openZoom(`${BASE_URL}/uploads/${img}`)}
                style={{ marginRight: 12 }}
              >
                <Image
                  source={{ uri: `${BASE_URL}/uploads/${img}` }}
                  style={styles.wideImage}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* === DOTS === */}
          <View style={styles.dotContainer}>
            {images.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  { backgroundColor: activeIndex === i ? "#000" : "#ccc" },
                ]}
              />
            ))}
          </View>
        </>
      )}

      <Text style={styles.title}>{item.title}</Text>
      <Text>Amount: ₹{item.amount}</Text>
      <Text>Description: {item.description}</Text>

      {/* STATUS WITH COLOR */}
      <Text style={{ color: getStatusColor(item.status), fontWeight: "bold", marginVertical: 4 }}>
        Status: {item.status}
      </Text>

      <View style={{ marginVertical: 10 }}>
        <WorkflowStepper status={convertToStep(item.status)} />
      </View>

      {/* ACTION BUTTONS */}
      {item.status === "pending" && (
        <View style={styles.row}>
          <TouchableOpacity style={[styles.btn, { backgroundColor: "#28a745" }]} onPress={() => approve(item._id)}>
            <Text style={styles.btnText}>Approve</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, { backgroundColor: "#dc3545" }]} onPress={() => reject(item._id)}>
            <Text style={styles.btnText}>Reject</Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}


/* ==========================================================
    ✔ MAIN SCREEN
========================================================== */
export default function AdminRequestsList() {
  const [list, setList] = useState<RequestItem[]>([]);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch(`${BASE_URL}/api/admin/requests`);
    const data = await res.json();
    setList(data);
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id: string) => {
    await fetch(`${BASE_URL}/api/admin/requests/${id}/approve`, { method: "POST" });
    Alert.alert("Approved");
    load();
  };

  const reject = async (id: string) => {
    await fetch(`${BASE_URL}/api/admin/requests/${id}/reject`, { method: "POST" });
    Alert.alert("Rejected");
    load();
  };

  return (
    <View style={{ flex: 1 }}>

      {/* 🌟 HEADER */}
      <AppHeader title="Worker Requests" onBackPress={() => router.back()} />

      {/* CONTENT (must have flex:1 & smaller padding) */}
      <View style={styles.listWrapper}>
        <FlatList
          data={list}
          contentContainerStyle={{ padding: 5 }}  // 🔥 padding here is safe!
          keyExtractor={(i) => i._id}
          renderItem={({ item }) => (
            <RequestCard
              item={item}
              approve={approve}
              reject={reject}
              openZoom={(url: SetStateAction<string | null>) => setZoomImage(url)}
            />
          )}
        />
      </View>

      {/* MODAL */}
      <Modal visible={!!zoomImage} transparent animationType="fade">
        <View style={styles.modalBg}>
          <TouchableOpacity style={styles.modalCloseArea} onPress={() => setZoomImage(null)} />
          <Image source={{ uri: zoomImage! }} style={styles.zoomImage} />
          <TouchableOpacity style={styles.closeBtn} onPress={() => setZoomImage(null)}>
            <Text style={{ color: "#fff", fontSize: 16 }}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </View>
  );
}


/* ==========================================================
    ✔ STYLES
========================================================== */
const styles = StyleSheet.create({
  listWrapper: {
    flex: 1,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },

  wideImage: {
    width: 300,
    height: 200,
    borderRadius: 12,
    resizeMode: "cover",
  },

  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  btn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },

  zoomImage: {
    width: "90%",
    height: "70%",
    borderRadius: 10,
    resizeMode: "contain",
  },

  closeBtn: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#444",
    borderRadius: 8,
  },

  modalCloseArea: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
