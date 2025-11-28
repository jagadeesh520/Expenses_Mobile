import { router } from "expo-router";

export const logout = () => {
  // Clear navigation history and go to login
  router.replace("/(tabs)/Home");
};