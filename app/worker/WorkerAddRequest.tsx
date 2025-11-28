import AppHeader from "@/components/AppHeader";
import * as DocumentPicker from "expo-document-picker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function WorkerAddRequest() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const BASE_URL = "http://192.168.0.100:5000";

  /** Pick Multiple Images */
  const pickImage = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ["image/*"],
    });

    if (!res.assets) return;

    setImages([...images, res.assets[0]]);
  };

  const removeImage = (index: number) => {
    const arr = [...images];
    arr.splice(index, 1);
    setImages(arr);
  };

  const submit = async () => {
    if (!title || !amount) {
      Alert.alert("Missing Fields", "Please enter title & amount.");
      return;
    }

    if (images.length === 0) {
      Alert.alert("Missing Image", "Please upload at least 1 image.");
      return;
    }

    setLoading(true);

    try {
      const form = new FormData();

      form.append("workerId", "123");
      form.append("title", title);
      form.append("amount", amount);
      form.append("description", description);

      images.forEach((img) => {
        let type =
          img.mimeType ||
          (img.name?.toLowerCase().endsWith(".png")
            ? "image/png"
            : "image/jpeg");

        form.append("workerImages", {
          uri: img.uri,
          name: img.name || `image-${Date.now()}.jpg`,
          type,
        } as any);
      });

      const r = await fetch(`${BASE_URL}/api/worker/request`, {
        method: "POST",
        body: form,
      });

      const data = await r.json();
      setLoading(false);

      if (!r.ok) {
        return Alert.alert("Error", data.error || "Something went wrong");
      }

      Alert.alert("Success", "Request submitted!");

      setTitle("");
      setAmount("");
      setDescription("");
      setImages([]);
    } catch (err) {
      setLoading(false);
      Alert.alert("Network Error", "Unable to connect to server");
      console.error(err);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f4f6fa" }}>
      {/* ⭐ HEADER */}
      <AppHeader title="Raise Request" onBackPress={() => router.back()} />

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Raise New Request</Text>

        <TextInput
          placeholder="Enter Title"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          placeholder="Enter Amount"
          style={styles.input}
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <TextInput
          placeholder="Enter Description"
          style={[styles.input, styles.textArea]}
          multiline
          value={description}
          onChangeText={setDescription}
        />

        {/* Image List */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageBox}>
              <Image source={{ uri: img.uri }} style={styles.preview} />

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => removeImage(index)}
              >
                <Text style={styles.deleteText}>X</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        {/* Upload Button */}
        <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
          <Text style={styles.uploadText}>Upload Images</Text>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity style={styles.btn} onPress={submit}>
          <Text style={styles.btnText}>
            {loading ? "Submitting..." : "Submit Request"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2c3e50",
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    backgroundColor: "#fff",
    borderColor: "#dcdde1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
  },

  textArea: { height: 90 },

  imageBox: {
    position: "relative",
    marginRight: 10,
  },

  preview: {
    width: 140,
    height: 140,
    borderRadius: 10,
  },

  deleteBtn: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "black",
    padding: 5,
    borderRadius: 20,
  },

  deleteText: { color: "white", fontWeight: "bold" },

  uploadBtn: {
    backgroundColor: "#6c5ce7",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },

  uploadText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  btn: {
    backgroundColor: "#007bff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
});
