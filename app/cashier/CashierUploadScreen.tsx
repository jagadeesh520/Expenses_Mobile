import * as DocumentPicker from "expo-document-picker";
import React, { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function CashierUploadScreen() {
  const [fileInfo, setFileInfo] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [uploading, setUploading] = useState(false);

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
      type: [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel",
        "text/csv",
      ],
    });

    if (!result.assets || result.assets.length === 0) return;

    setFileInfo(result.assets[0]);
  };

  const uploadFile = async () => {
    if (!fileInfo) {
      Alert.alert("No File", "Please select an Excel/CSV file first.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", {
        uri: fileInfo.uri,
        name: fileInfo.name ?? "data.xlsx",
        type: fileInfo.mimeType ?? "application/octet-stream",
      } as any);

      setUploading(true);

      const response = await fetch("http://192.168.0.100:5000/api/cashier/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setUploading(false);

      if (!response.ok) {
        Alert.alert("Upload failed", data.error || "Something went wrong");
      } else {
        Alert.alert("Success", `Uploaded ${data.results?.length || 0} rows!`);
      }
    } catch (err) {
      setUploading(false);
      Alert.alert("Error", "Upload failed! Check network or backend logs.");
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Upload Excel / CSV File</Text>

      {/* Pick File Button */}
      <TouchableOpacity style={styles.button} onPress={pickFile}>
        <Text style={styles.buttonText}>Choose File</Text>
      </TouchableOpacity>

      {/* Show Selected File */}
      {fileInfo && (
        <Text style={styles.fileName}>📄 {fileInfo.name}</Text>
      )}

      {/* Upload Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#28a745" }]}
        onPress={uploadFile}
      >
        <Text style={styles.buttonText}>Upload</Text>
      </TouchableOpacity>

      {/* Loading Indicator */}
      {uploading && (
        <View style={styles.uploading}>
          <ActivityIndicator size="large" color="#000" />
          <Text>Uploading...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  header: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 14,
    marginBottom: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "500",
  },
  fileName: {
    fontSize: 16,
    marginBottom: 15,
    color: "#333",
    textAlign: "center",
  },
  uploading: {
    marginTop: 20,
    alignItems: "center",
  },
});
