import AppHeader from "@/components/AppHeader";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_ENDPOINTS, API_URL } from "@/constants/api";

interface RegistrationItem {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  region: string;
  registrationStatus: "pending" | "approved" | "rejected";
  uniqueId?: string;
  fullName?: string;
  title?: string;
  gender?: string;
  age?: number;
  district?: string;
  iceuEgf?: string;
  recommendedByRole?: string;
  recommenderContact?: string;
  groupType?: string;
  amountPaid?: number;
  paymentMode2?: string;
  dateOfPayment?: string;
  transactionId?: string;
  paymentScreenshot?: string;
  createdAt?: string;
}

export default function RegistrarRequestsList() {
  const [list, setList] = useState<RegistrationItem[]>([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<RegistrationItem | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const load = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.REGISTRAR.REGISTRATIONS);
      const result = await res.json();
      if (result.success) {
        console.log("Loaded registrations:", result.data.length);
        // Debug: Log first item with image
        const itemWithImage = result.data.find((item: any) => item.paymentScreenshot);
        if (itemWithImage) {
          console.log("Sample item with image:", {
            _id: itemWithImage._id,
            paymentScreenshot: itemWithImage.paymentScreenshot,
            fullImageUrl: `${API_URL}/uploads/${encodeURIComponent(itemWithImage.paymentScreenshot)}`,
            fullImageUrlOriginal: `${API_URL}/uploads/${itemWithImage.paymentScreenshot}`,
            API_URL: API_URL
          });
        }
        setList(result.data);
      }
    } catch (err) {
      console.error("Load error:", err);
      Alert.alert("Error", "Failed to load registrations");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const getRegStatus = (item: RegistrationItem) => {
    if (item.registrationStatus) return item.registrationStatus;
    return "pending";
  };

  const filteredRecords = list.filter((item) => {
    const s = search.toLowerCase();
    const status = getRegStatus(item);
    return (
      (item.name?.toLowerCase().includes(s) ||
        item.email?.toLowerCase().includes(s) ||
        item.mobile?.includes(search) ||
        item.region?.toLowerCase().includes(s)) &&
      (filterStatus === "all" || filterStatus === status)
    );
  });

  const approve = async (id: string) => {
    try {
      const userData = await AsyncStorage.getItem("userData");
      const user = userData ? JSON.parse(userData) : {};
      
      const res = await fetch(API_ENDPOINTS.REGISTRAR.APPROVE(id), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          approvedBy: user.name || user.username || "Registrar",
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        Alert.alert("Success", "Registration approved successfully! Email sent.");
        load();
      } else {
        Alert.alert("Error", result.error || "Approval failed");
      }
    } catch (err) {
      Alert.alert("Error", "Failed to approve registration");
    }
  };

  const handleReject = (id: string) => {
    setSelectedId(id);
    setShowRejectModal(true);
  };

  const confirmReject = async () => {
    if (!rejectionReason.trim()) {
      Alert.alert("Error", "Please enter a rejection reason");
      return;
    }

    if (!selectedId) return;

    try {
      const userData = await AsyncStorage.getItem("userData");
      const user = userData ? JSON.parse(userData) : {};

      const res = await fetch(API_ENDPOINTS.REGISTRAR.REJECT(selectedId), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rejectedBy: user.name || user.username || "Registrar",
          reason: rejectionReason,
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        Alert.alert("Success", "Registration rejected. Email sent.");
        setShowRejectModal(false);
        setRejectionReason("");
        setSelectedId(null);
        load();
      } else {
        Alert.alert("Error", result.error || "Rejection failed");
      }
    } catch (err) {
      Alert.alert("Error", "Failed to reject registration");
    }
  };

  const viewDetails = (item: RegistrationItem) => {
    setSelectedItem(item);
    setShowDetailsModal(true);
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Registration Approval List" onBackPress={() => router.back()} />

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Name / Email / Mobile / Region"
          value={search}
          onChangeText={setSearch}
        />
        <View style={styles.filterContainer}>
          <Text style={styles.filterLabel}>Status:</Text>
          <View style={styles.filterButtons}>
            <TouchableOpacity
              style={[styles.filterBtn, filterStatus === "all" && styles.filterBtnActive]}
              onPress={() => setFilterStatus("all")}
            >
              <Text style={[styles.filterBtnText, filterStatus === "all" && styles.filterBtnTextActive]}>All</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterBtn, filterStatus === "pending" && styles.filterBtnActive]}
              onPress={() => setFilterStatus("pending")}
            >
              <Text style={[styles.filterBtnText, filterStatus === "pending" && styles.filterBtnTextActive]}>Pending</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterBtn, filterStatus === "approved" && styles.filterBtnActive]}
              onPress={() => setFilterStatus("approved")}
            >
              <Text style={[styles.filterBtnText, filterStatus === "approved" && styles.filterBtnTextActive]}>Approved</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterBtn, filterStatus === "rejected" && styles.filterBtnActive]}
              onPress={() => setFilterStatus("rejected")}
            >
              <Text style={[styles.filterBtnText, filterStatus === "rejected" && styles.filterBtnTextActive]}>Rejected</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Table */}
      <ScrollView horizontal style={styles.tableContainer}>
        <View>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={[styles.headerCell, styles.snoCell]}>S.No</Text>
            <Text style={[styles.headerCell, styles.regionCell]}>Region</Text>
            <Text style={[styles.headerCell, styles.emailCell]}>Email</Text>
            <Text style={[styles.headerCell, styles.nameCell]}>Name</Text>
            <Text style={[styles.headerCell, styles.mobileCell]}>Mobile</Text>
            <Text style={[styles.headerCell, styles.statusCell]}>Status</Text>
            <Text style={[styles.headerCell, styles.transactionIdCell]}>Txn ID</Text>
            <Text style={[styles.headerCell, styles.imageCell]}>Image</Text>
            <Text style={[styles.headerCell, styles.actionCell]}>Action</Text>
            <Text style={[styles.headerCell, styles.detailsCell]}>Details</Text>
          </View>

          {/* Table Rows */}
          {filteredRecords.length === 0 ? (
            <View style={styles.noDataRow}>
              <Text style={styles.noDataText}>No Records Found</Text>
            </View>
          ) : (
            filteredRecords.map((item, i) => {
              const status = getRegStatus(item);
              return (
                <View key={item._id} style={styles.tableRow}>
                  <Text style={[styles.cell, styles.snoCell]}>{i + 1}</Text>
                  <Text style={[styles.cell, styles.regionCell]}>{item.region}</Text>
                  <Text style={[styles.cell, styles.emailCell]} numberOfLines={1}>{item.email}</Text>
                  <Text style={[styles.cell, styles.nameCell]}>{item.name || item.fullName}</Text>
                  <Text style={[styles.cell, styles.mobileCell]}>{item.mobile}</Text>
                  <View style={[styles.cell, styles.statusCell]}>
                    <Text style={[styles.statusText, { color: status === "approved" ? "#28a745" : status === "rejected" ? "#dc3545" : "#ff9800" }]}>
                      {status}
                    </Text>
                    {item.uniqueId && (
                      <Text style={styles.uniqueIdText}>ID: {item.uniqueId}</Text>
                    )}
                  </View>
                  <View style={[styles.cell, styles.transactionIdCell]}>
                    <Text style={styles.transactionIdText} numberOfLines={2}>
                      {item.transactionId || "-"}
                    </Text>
                  </View>
                  <View style={[styles.cell, styles.imageCell]}>
                    {item.paymentScreenshot ? (
                      imageErrors.has(item._id) ? (
                        <View style={styles.imageErrorContainer}>
                          <Text style={styles.imageErrorText}>📷</Text>
                          <Text style={styles.imageErrorTextSmall}>N/A</Text>
                        </View>
                      ) : (
                        <Pressable onPress={() => {
                          if (!imageErrors.has(item._id)) {
                            setZoomImage(item.paymentScreenshot!);
                          }
                        }}>
                          <Image
                            source={{ 
                              uri: `${API_URL}/uploads/${encodeURIComponent(item.paymentScreenshot)}`,
                            }}
                            style={styles.thumbnailImage}
                            resizeMode="cover"
                            onError={(error) => {
                              console.log("Image load error - file not found:", item.paymentScreenshot);
                              setImageErrors(prev => new Set(prev).add(item._id));
                            }}
                            onLoad={() => {
                              // Image loaded successfully - remove from errors if it was there
                              setImageErrors(prev => {
                                const newSet = new Set(prev);
                                newSet.delete(item._id);
                                return newSet;
                              });
                            }}
                          />
                        </Pressable>
                      )
                    ) : (
                      <Text style={styles.noImageText}>-</Text>
                    )}
                  </View>
                  <View style={[styles.cell, styles.actionCell]}>
                    {status === "approved" && (
                      <View style={styles.approvedBadge}>
                        <Text style={styles.approvedText}>✓</Text>
                      </View>
                    )}
                    {status === "rejected" && (
                      <View style={styles.rejectedBadge}>
                        <Text style={styles.rejectedText}>✕</Text>
                      </View>
                    )}
                    {status === "pending" && (
                      <View style={styles.actionButtons}>
                        <TouchableOpacity
                          style={[styles.actionBtn, styles.approveBtn]}
                          onPress={() => approve(item._id)}
                        >
                          <Text style={styles.actionBtnText}>Approve</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.actionBtn, styles.rejectBtn]}
                          onPress={() => handleReject(item._id)}
                        >
                          <Text style={styles.actionBtnText}>Reject</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                  <View style={[styles.cell, styles.detailsCell]}>
                    <TouchableOpacity
                      style={styles.detailsBtn}
                      onPress={() => viewDetails(item)}
                    >
                      <Text style={styles.detailsBtnText}>View</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Details Modal */}
      <Modal visible={showDetailsModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.detailsModalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Registration Details</Text>
              <TouchableOpacity onPress={() => setShowDetailsModal(false)}>
                <Text style={styles.closeModalText}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.detailsScroll}>
              {selectedItem && (
                <>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Name:</Text>
                    <Text style={styles.detailValue}>{selectedItem.name || selectedItem.fullName}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Email:</Text>
                    <Text style={styles.detailValue}>{selectedItem.email}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Mobile:</Text>
                    <Text style={styles.detailValue}>{selectedItem.mobile}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Region:</Text>
                    <Text style={styles.detailValue}>{selectedItem.region}</Text>
                  </View>
                  {selectedItem.title && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Title:</Text>
                      <Text style={styles.detailValue}>{selectedItem.title}</Text>
                    </View>
                  )}
                  {selectedItem.gender && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Gender:</Text>
                      <Text style={styles.detailValue}>{selectedItem.gender}</Text>
                    </View>
                  )}
                  {selectedItem.age && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Age:</Text>
                      <Text style={styles.detailValue}>{selectedItem.age}</Text>
                    </View>
                  )}
                  {selectedItem.district && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>District:</Text>
                      <Text style={styles.detailValue}>{selectedItem.district}</Text>
                    </View>
                  )}
                  {selectedItem.iceuEgf && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>ICEU/EGF:</Text>
                      <Text style={styles.detailValue}>{selectedItem.iceuEgf}</Text>
                    </View>
                  )}
                  {selectedItem.groupType && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Group Type:</Text>
                      <Text style={styles.detailValue}>{selectedItem.groupType}</Text>
                    </View>
                  )}
                  {selectedItem.recommendedByRole && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Recommended By:</Text>
                      <Text style={styles.detailValue}>{selectedItem.recommendedByRole}</Text>
                    </View>
                  )}
                  {selectedItem.recommenderContact && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Recommender Contact:</Text>
                      <Text style={styles.detailValue}>{selectedItem.recommenderContact}</Text>
                    </View>
                  )}
                  {selectedItem.amountPaid && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Amount Paid:</Text>
                      <Text style={styles.detailValue}>₹{selectedItem.amountPaid}</Text>
                    </View>
                  )}
                  {selectedItem.paymentMode2 && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Payment Mode:</Text>
                      <Text style={styles.detailValue}>{selectedItem.paymentMode2}</Text>
                    </View>
                  )}
                  {selectedItem.transactionId && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Transaction ID:</Text>
                      <Text style={styles.detailValue}>{selectedItem.transactionId}</Text>
                    </View>
                  )}
                  {selectedItem.paymentScreenshot && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Payment Screenshot:</Text>
                      {imageErrors.has(selectedItem._id) ? (
                        <View style={styles.missingImageContainer}>
                          <Text style={styles.missingImageText}>📷</Text>
                          <Text style={styles.missingImageLabel}>Image file not found on server</Text>
                          <Text style={styles.missingImageFilename}>{selectedItem.paymentScreenshot}</Text>
                        </View>
                      ) : (
                        <Pressable onPress={() => {
                          setShowDetailsModal(false);
                          setZoomImage(selectedItem.paymentScreenshot!);
                        }}>
                          <Image
                            source={{ 
                              uri: `${API_URL}/uploads/${encodeURIComponent(selectedItem.paymentScreenshot)}`,
                            }}
                            style={styles.detailImage}
                            resizeMode="cover"
                            onError={(error) => {
                              console.log("Detail image error - file not found:", selectedItem.paymentScreenshot);
                              setImageErrors(prev => new Set(prev).add(selectedItem._id));
                            }}
                          />
                        </Pressable>
                      )}
                    </View>
                  )}
                  {selectedItem.uniqueId && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Registration ID:</Text>
                      <Text style={[styles.detailValue, styles.uniqueIdHighlight]}>{selectedItem.uniqueId}</Text>
                    </View>
                  )}
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Status:</Text>
                    <Text style={[styles.detailValue, { color: getRegStatus(selectedItem) === "approved" ? "#28a745" : getRegStatus(selectedItem) === "rejected" ? "#dc3545" : "#ff9800", fontWeight: "bold" }]}>
                      {getRegStatus(selectedItem)}
                    </Text>
                  </View>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Image Zoom Modal */}
      <Modal visible={zoomImage !== null} transparent>
        <View style={styles.imageModalBg}>
          <Pressable style={styles.closeImageBtn} onPress={() => setZoomImage(null)}>
            <Text style={styles.closeImageText}>✕</Text>
          </Pressable>
          {zoomImage && (
            <Image
              source={{ 
                uri: `${API_URL}/uploads/${encodeURIComponent(zoomImage)}`,
              }}
              style={styles.fullImage}
              resizeMode="contain"
              onError={(error) => {
                console.log("Zoom image error:", error.nativeEvent.error);
                const encodedUrl = `${API_URL}/uploads/${encodeURIComponent(zoomImage)}`;
                console.log("Zoom image URL (encoded):", encodedUrl);
                console.log("Zoom image URL (original):", `${API_URL}/uploads/${zoomImage}`);
                Alert.alert("Error", `Failed to load image.\nURL: ${encodedUrl}`);
              }}
            />
          )}
        </View>
      </Modal>

      {/* Rejection Reason Modal */}
      <Modal visible={showRejectModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter Rejection Reason</Text>
            <TextInput
              style={styles.reasonInput}
              placeholder="Enter reason for rejection..."
              multiline
              numberOfLines={4}
              value={rejectionReason}
              onChangeText={setRejectionReason}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#6c757d" }]}
                onPress={() => {
                  setShowRejectModal(false);
                  setRejectionReason("");
                  setSelectedId(null);
                }}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: "#dc3545" }]}
                onPress={confirmReject}
              >
                <Text style={styles.modalBtnText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f9fc",
  },
  searchContainer: {
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  filterContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginRight: 10,
  },
  filterButtons: {
    flexDirection: "row",
    flex: 1,
    gap: 8,
  },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  filterBtnActive: {
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },
  filterBtnText: {
    fontSize: 12,
    color: "#666",
  },
  filterBtnTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  tableContainer: {
    flex: 1,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#343a40",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  headerCell: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  cell: {
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: 4,
  },
  snoCell: { width: 50 },
  regionCell: { width: 120 },
  emailCell: { width: 180 },
  nameCell: { width: 150 },
  mobileCell: { width: 120 },
  statusCell: { width: 120 },
  transactionIdCell: { width: 120 },
  imageCell: { width: 80 },
  actionCell: { width: 150 },
  detailsCell: { width: 80 },
  statusText: {
    fontWeight: "bold",
    fontSize: 12,
  },
  uniqueIdText: {
    fontSize: 10,
    color: "#007bff",
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 4,
  },
  actionBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    flex: 1,
  },
  approveBtn: {
    backgroundColor: "#28a745",
  },
  rejectBtn: {
    backgroundColor: "#dc3545",
  },
  actionBtnText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  approvedBadge: {
    backgroundColor: "#d4edda",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  approvedText: {
    color: "#155724",
    fontWeight: "bold",
    fontSize: 14,
  },
  rejectedBadge: {
    backgroundColor: "#f8d7da",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  rejectedText: {
    color: "#721c24",
    fontWeight: "bold",
    fontSize: 14,
  },
  detailsBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  detailsBtnText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  noDataRow: {
    padding: 40,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  noDataText: {
    fontSize: 16,
    color: "#dc3545",
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "90%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  reasonInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    minHeight: 100,
    textAlignVertical: "top",
    marginBottom: 15,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  modalBtnText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  detailsModalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    width: "90%",
    maxWidth: 500,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  closeModalText: {
    fontSize: 24,
    color: "#666",
    fontWeight: "bold",
  },
  detailsScroll: {
    padding: 20,
  },
  detailRow: {
    flexDirection: "row",
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    width: 140,
  },
  detailValue: {
    fontSize: 14,
    color: "#333",
    flex: 1,
  },
  uniqueIdHighlight: {
    color: "#007bff",
    fontWeight: "bold",
  },
  detailImage: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginTop: 8,
    backgroundColor: "#eee",
  },
  missingImageContainer: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginTop: 8,
    backgroundColor: "#f9f9f9",
    borderWidth: 2,
    borderColor: "#ddd",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  missingImageText: {
    fontSize: 48,
    color: "#ccc",
    marginBottom: 8,
  },
  missingImageLabel: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    marginBottom: 4,
  },
  missingImageFilename: {
    fontSize: 10,
    color: "#bbb",
    textAlign: "center",
    fontStyle: "italic",
  },
  transactionIdText: {
    fontSize: 11,
    color: "#333",
    textAlign: "center",
  },
  thumbnailImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: "#eee",
    alignSelf: "center",
  },
  noImageText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
  },
  imageErrorContainer: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: "#f0f0f0",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderStyle: "dashed",
  },
  imageErrorText: {
    fontSize: 20,
    color: "#999",
  },
  imageErrorTextSmall: {
    fontSize: 8,
    color: "#999",
    marginTop: 2,
  },
  imageModalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "90%",
    height: "80%",
  },
  closeImageBtn: {
    position: "absolute",
    top: 50,
    right: 30,
    zIndex: 10,
  },
  closeImageText: {
    fontSize: 35,
    color: "#fff",
    fontWeight: "bold",
  },
});
