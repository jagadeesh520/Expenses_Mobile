import AppHeader from "@/components/AppHeader";
import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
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
import { API_ENDPOINTS, API_URL } from "@/constants/api";

export default function TreasurerApprovedRequests() {
  const [list, setList] = useState<any[]>([]);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  /** Load approved/paid/received items */
  const load = async () => {
    try {
      const r = await fetch(API_ENDPOINTS.CASHIER.APPROVED_REQUESTS);
      const data = await r.json();
      setList(
        data.filter(
          (r: any) =>
            r.status === "approved" ||
            r.status === "paid" ||
            r.status === "received"
        )
      );
    } catch (err) {
      console.error("Error loading requests:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  /** Upload cashier images */
  const sendMoney = async (id: string) => {
    const pick = await DocumentPicker.getDocumentAsync({
      type: ["image/*"],
      multiple: true,
      copyToCacheDirectory: true,
    });

    if (!pick.assets) return;

    const form = new FormData();

    pick.assets.forEach((file: any) => {
      form.append("cashierImages", {
        uri: file.uri,
        name: file.name || `img-${Date.now()}.jpg`,
        type: file.mimeType || "image/jpeg",
      } as any);
    });

    const response = await fetch(API_ENDPOINTS.CASHIER.PAY(id), {
      method: "POST",
      body: form,
    });

    const data = await response.json();
    if (!response.ok) return Alert.alert("Error", data.error);

    Alert.alert("Success", "Payment screenshot uploaded");
    load();
  };

  /** Status → Stepper stage */
  const convertToStep = (status: string) => {
    switch (status) {
      case "approved":
        return "approved";
      case "paid":
        return "paid";
      case "received":
        return "received";
      default:
        return "requested";
    }
  };

  /** SIDE-BY-SIDE IMAGE LIST */
  const ImageList = ({ images }: { images: string[] }) => {
    if (!images || images.length === 0) return null;

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 10 }}
        contentContainerStyle={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {images.map((img, index) => (
          <Pressable key={index} onPress={() => setZoomImage(img)}>
            <Image
              source={{ uri: `${API_URL}/uploads/${img}` }}
              style={styles.imageThumb}
            />
          </Pressable>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f4f6fa" }}>
      {/* ⭐ HEADER ADDED */}
      <AppHeader
        title="Treasurer Requests"
        onBackPress={() => router.back()}
      />

      {/* ⭐ CONTENT BELOW HEADER */}
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {list.map((item: any, idx: number) => (
          <View key={String(item._id || idx)} style={styles.card}>
            <Text style={styles.title}>{String(item.title || "")}</Text>

            <Text>Amount: ₹{String(item.amount || "")}</Text>
            <Text>Status: {String(item.status || "")}</Text>

            {/* Worker Images */}
            <Text style={styles.sectionTitle}>Worker Uploads:</Text>
            <ImageList images={item.workerImages || []} />

            {/* Cashier Images */}
            {(item.status === "paid" || item.status === "received") && (
              <>
                <Text style={styles.sectionTitle}>Treasurer Uploads:</Text>
                <ImageList images={item.cashierImages || []} />
              </>
            )}

            <View style={{ marginVertical: 10 }}>
              <WorkflowStepper status={convertToStep(item.status)} />
            </View>

            {item.status === "approved" && (
              <TouchableOpacity
                style={styles.btn}
                onPress={() => sendMoney(item._id)}
              >
                <Text style={styles.btnText}>Upload Screenshot & Mark Paid</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {/* Bottom Spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* ZOOM MODAL */}
      <Modal visible={zoomImage !== null} transparent>
        <View style={styles.modalBg}>
          <Pressable style={styles.closeBtn} onPress={() => setZoomImage(null)}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          {zoomImage && (
            <Image
              source={{ uri: `${API_URL}/uploads/${zoomImage}` }}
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
  container: { padding: 15 },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
    elevation: 4,
  },

  title: { fontSize: 20, fontWeight: "bold", color: "#222" },

  sectionTitle: {
    fontWeight: "600",
    marginTop: 10,
    color: "#333",
  },

  imageThumb: {
    width: 130,
    height: 130,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: "#eee",
    resizeMode: "cover",
  },

  btn: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },

  btnText: { color: "#fff", fontWeight: "bold", textAlign: "center" },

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

  closeText: {
    fontSize: 35,
    color: "#fff",
  },
});

