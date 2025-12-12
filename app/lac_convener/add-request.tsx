import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_ENDPOINTS } from "@/constants/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LacConvenerAddRequest() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  /** 📸 Pick Image */
  const pickImage = async () => {
    const res = await DocumentPicker.getDocumentAsync({
      type: ["image/*"],
    });

    if (!res.assets) return;
    setImage(res.assets[0]);
  };

  /** 📤 Submit Request with Image */
  const submit = async () => {
    if (!title || !amount) {
      Alert.alert("Missing Fields", "Please enter title & amount.");
      return;
    }

    if (!image) {
      Alert.alert("Missing Image", "Please upload an image.");
      return;
    }

    setLoading(true);

    try {
      // Get user ID from storage
      const userData = await AsyncStorage.getItem("userData");
      const user = userData ? JSON.parse(userData) : {};
      const workerId = user.id || user._id || "lac_convener_" + Date.now();

      const form = new FormData();

      form.append("workerId", workerId);
      form.append("title", title);
      form.append("amount", amount);
      form.append("description", description);

      form.append("workerImage", {
        uri: image.uri,
        name: image.name,
        type: image.mimeType,
      } as any);

      const r = await fetch(API_ENDPOINTS.WORKER.REQUEST, {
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
      setImage(null);
    } catch (err) {
      setLoading(false);
      Alert.alert("Network Error", "Unable to connect to server");
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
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

      {/* 📸 Image Preview */}
      {image && (
        <Image source={{ uri: image.uri }} style={styles.preview} />
      )}

      {/* Upload Image Button */}
      <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
        <Text style={styles.uploadText}>
          {image ? "Change Image" : "Upload Image"}
        </Text>
      </TouchableOpacity>

      {/* Submit Button */}
      <TouchableOpacity style={styles.btn} onPress={submit}>
        <Text style={styles.btnText}>
          {loading ? "Submitting..." : "Submit Request"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f4f6fa", flex: 1 },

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

  preview: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: "cover",
  },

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

