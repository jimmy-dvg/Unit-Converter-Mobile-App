import { useMemo, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

type MetricUnit = "mm" | "cm" | "m" | "km" | "inch" | "foot";

const METRIC_UNITS: MetricUnit[] = ["mm", "cm", "m", "km", "inch", "foot"];

const TO_METER: Record<MetricUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  inch: 0.0254,
  foot: 0.3048,
};

function formatNumber(value: number) {
  return Number.isFinite(value) ? value.toFixed(6).replace(/\.?0+$/, "") : "0";
}

function UnitSelector({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: MetricUnit;
  onSelect: (unit: MetricUnit) => void;
}) {
  return (
    <View style={styles.selectorWrap}>
      <Text style={styles.label}>{label}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.unitRow}
      >
        {METRIC_UNITS.map((unit) => {
          const active = selected === unit;
          return (
            <Pressable
              key={unit}
              onPress={() => onSelect(unit)}
              style={[styles.unitButton, active && styles.unitButtonActive]}
            >
              <Text style={[styles.unitText, active && styles.unitTextActive]}>
                {unit}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

export default function MetricConverterScreen() {
  const [value, setValue] = useState("1");
  const [fromUnit, setFromUnit] = useState<MetricUnit>("m");
  const [toUnit, setToUnit] = useState<MetricUnit>("cm");

  const result = useMemo(() => {
    const numericValue = Number.parseFloat(value);
    if (Number.isNaN(numericValue)) {
      return "Enter a valid number";
    }

    const resultInMeters = numericValue * TO_METER[fromUnit];
    const converted = resultInMeters / TO_METER[toUnit];
    return formatNumber(converted);
  }, [fromUnit, toUnit, value]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Metric Converter</Text>
      <Text style={styles.subtitle}>
        Convert between mm, cm, m, km, inch, and foot.
      </Text>

      <Text style={styles.label}>Value</Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        keyboardType="decimal-pad"
        placeholder="Enter number"
        style={styles.input}
      />

      <UnitSelector label="From" selected={fromUnit} onSelect={setFromUnit} />
      <UnitSelector label="To" selected={toUnit} onSelect={setToUnit} />

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Result</Text>
        <Text style={styles.resultValue}>{result}</Text>
        <Text style={styles.resultMeta}>
          {value || "0"} {fromUnit} = {result} {toUnit}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 14,
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 15,
    color: "#475569",
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    backgroundColor: "#ffffff",
    color: "#0f172a",
  },
  selectorWrap: {
    gap: 8,
  },
  unitRow: {
    gap: 8,
    paddingRight: 20,
  },
  unitButton: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "#ffffff",
  },
  unitButtonActive: {
    borderColor: "#0f172a",
    backgroundColor: "#0f172a",
  },
  unitText: {
    color: "#334155",
    fontWeight: "600",
  },
  unitTextActive: {
    color: "#f8fafc",
  },
  resultCard: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 16,
    backgroundColor: "#ffffff",
    padding: 16,
    gap: 6,
  },
  resultLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748b",
  },
  resultValue: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0f172a",
  },
  resultMeta: {
    fontSize: 14,
    color: "#475569",
  },
});
