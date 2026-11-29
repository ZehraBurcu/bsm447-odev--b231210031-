import { useLayoutEffect } from "react";
import { Linking, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useTercihler } from "../context/TercihContext";

export default function DetayScreen({ route, navigation }) {
  // Kayıt navigasyon parametresiyle geliyor (global değişken yok).
  const { university } = route.params;
  const { ekle, cikar, kayitliMi } = useTercihler();
  const kayitli = kayitliMi(university.name);

  // Üst başlık seçilen üniversitenin adı olsun.
  useLayoutEffect(() => {
    navigation.setOptions({ title: university.name });
  }, [navigation, university.name]);

  const kaydetVeyaCikar = () => {
    kayitli ? cikar(university.name) : ekle(university);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.name}>{university.name}</Text>

      <Text style={styles.label}>Ülke</Text>
      <Text style={styles.value}>{university.country}</Text>

      <Text style={styles.label}>Alan adları</Text>
      {university.domains.map((d) => (
        <Text key={d} style={styles.value}>{d}</Text>
      ))}

      <Text style={styles.label}>Web sayfaları</Text>
      {university.web_pages.map((w) => (
        <Text key={w} style={styles.value}>{w}</Text>
      ))}

      <Pressable
        style={styles.button}
        onPress={() => Linking.openURL(university.web_pages[0])}
      >
        <Text style={styles.buttonText}>Web sitesini aç</Text>
      </Pressable>

      <Pressable
        style={[styles.button, kayitli && styles.buttonSaved]}
        onPress={kaydetVeyaCikar}
      >
        <Text style={styles.buttonText}>
          {kayitli ? "Tercih listemden çıkar" : "Tercih listeme ekle"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flexGrow: 1 },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 16 },
  label: { fontSize: 13, color: "#666", marginTop: 12 },
  value: { fontSize: 16, marginTop: 2 },
  button: {
    backgroundColor: "#1e66f5",
    borderRadius: 8,
    padding: 14,
    alignItems: "center",
    marginTop: 20,
  },
  buttonSaved: { backgroundColor: "#d20f39" },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
