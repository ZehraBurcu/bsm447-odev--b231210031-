// Tercih listesini telefonda kalıcı saklayan servis (AsyncStorage).
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@tercih_listem";

export async function getTercihler() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveTercihler(tercihler) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tercihler));
}
