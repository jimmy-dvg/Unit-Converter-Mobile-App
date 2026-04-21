import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unit Converter</Text>
      <Text style={styles.subtitle}>
        Convert everyday measurements quickly with metric and temperature tools.
      </Text>

      <Pressable
        style={styles.card}
        onPress={() => router.push("/metric-converter")}
      >
        <View style={styles.iconWrap}>
          <Ionicons name="resize-outline" size={32} color="#0f172a" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Metric Converter</Text>
          <Text style={styles.cardText}>mm, cm, m, km, inch, foot</Text>
        </View>
      </Pressable>

      <Pressable
        style={styles.card}
        onPress={() => router.push("/temperature-converter")}
      >
        <View style={styles.iconWrap}>
          <Ionicons name="thermometer-outline" size={32} color="#0f172a" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Temperature Converter</Text>
          <Text style={styles.cardText}>Celsius and Fahrenheit</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    backgroundColor: "#f8fafc",
  },
  title: {
    marginTop: 8,
    fontSize: 32,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 16,
    color: "#475569",
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    gap: 14,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  cardText: {
    fontSize: 14,
    color: "#64748b",
  },
});
