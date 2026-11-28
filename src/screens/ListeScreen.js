import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import useUniversities from "../hooks/useUniversities";

export default function ListeScreen({ navigation }) {
  const { universities, loading, error, reload } = useUniversities();
  const [arama, setArama] = useState("");
  const [artan, setArtan] = useState(true); // true: A→Z, false: Z→A

  // Arama (büyük/küçük harfe duyarsız, Türkçe İ/ı uyumlu) + sıralama
  const gosterilen = useMemo(() => {
    const q = arama.trim().toLocaleLowerCase("tr-TR");
    const suzulmus = universities.filter((u) =>
      u.name.toLocaleLowerCase("tr-TR").includes(q)
    );
    return [...suzulmus].sort((a, b) =>
      artan ? a.name.localeCompare(b.name, "tr") : b.name.localeCompare(a.name, "tr")
    );
  }, [universities, arama, artan]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>{error}</Text>
        <Pressable style={styles.button} onPress={reload}>
          <Text style={styles.buttonText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <TextInput
          style={styles.input}
          placeholder="Üniversite ara…"
          value={arama}
          onChangeText={setArama}
        />
        {/* Ek kural 2: düğmenin yazısı o anki sırayı gösterir */}
        <Pressable style={styles.button} onPress={() => setArtan(!artan)}>
          <Text style={styles.buttonText}>{artan ? "A → Z" : "Z → A"}</Text>
        </Pressable>
      </View>

      <FlatList
        data={gosterilen}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate("Detay", { university: item })}
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.subtitle}>
              {item.domains[0]}
              {item["state-province"] ? ` · ${item["state-province"]}` : ""}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  info: { marginVertical: 12, fontSize: 16, textAlign: "center" },
  toolbar: { flexDirection: "row", padding: 12, gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  button: {
    backgroundColor: "#1e66f5",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  row: { paddingHorizontal: 16, paddingVertical: 12 },
  title: { fontSize: 16, fontWeight: "600" },
  subtitle: { fontSize: 13, color: "#666", marginTop: 2 },
  empty: { textAlign: "center", marginTop: 32, color: "#666" },
});
