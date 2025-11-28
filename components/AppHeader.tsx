import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AppHeader({
  title,
  onBackPress,
  onLogoutPress,
  onProfilePress,
}: {
  title: string;
  onBackPress?: () => void;
  onLogoutPress?: () => void;
  onProfilePress?: () => void;
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.wrapper}>
        <View style={styles.headerContainer}>

          {/* LEFT SIDE (Back → Profile → Empty) */}
          {onBackPress ? (
            <TouchableOpacity onPress={onBackPress}>
              <Ionicons name="chevron-back" size={30} color="#007aff" />
            </TouchableOpacity>
          ) : onProfilePress ? (
            <TouchableOpacity onPress={onProfilePress}>
              <Ionicons
                name="person-circle-outline"
                size={32}
                color="#007aff"
              />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 32 }} />
          )}

          {/* TITLE */}
          <Text style={styles.title}>{title}</Text>

          {/* RIGHT SIDE (Logout → Empty) */}
          {onLogoutPress ? (
            <TouchableOpacity onPress={onLogoutPress}>
              <Ionicons name="log-out-outline" size={28} color="#d9534f" />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 32 }} />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },

  wrapper: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 20,

    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },

  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
});
