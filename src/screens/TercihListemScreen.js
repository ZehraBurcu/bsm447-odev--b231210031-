import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useTercihler } from "../context/TercihContext";

export default function TercihListemScreen({ navigation }) {
  const { tercihler } = useTercihler();

  return (
    <View style={styles.container}>
      <FlatList
        data={tercihler}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate("Detay", { university: item })}
          >
            {/* Konu kartı: kayıtlar sıra numarasıyla görünsün */}
            <Text style={styles.rank}>{index + 1}.</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.subtitle}>{item.domains[0]}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Tercih listen henüz boş.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 },
  rank: { fontSize: 18, fontWeight: "700", width: 36 },
  title: { fontSize: 16, fontWeight: "600" },
  subtitle: { fontSize: 13, color: "#666", marginTop: 2 },
  empty: { textAlign: "center", marginTop: 32, color: "#666" },
});
