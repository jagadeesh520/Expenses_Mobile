import { Stack } from "expo-router";

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,   // 🔥 hides the "admin" header
      }}
    />
  );
}
