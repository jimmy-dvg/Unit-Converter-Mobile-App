import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type TemperatureUnit = "Celsius" | "Fahrenheit";

const TEMPERATURE_UNITS: TemperatureUnit[] = ["Celsius", "Fahrenheit"];

function toCelsius(value: number, from: TemperatureUnit) {
  return from === "Celsius" ? value : ((value - 32) * 5) / 9;
}

function fromCelsius(value: number, to: TemperatureUnit) {
  return to === "Celsius" ? value : (value * 9) / 5 + 32;
}

function formatNumber(value: number) {
  return Number.isFinite(value) ? value.toFixed(4).replace(/\.?0+$/, "") : "0";
}

function UnitPill({
  unit,
  active,
  onPress,
}: {
  unit: TemperatureUnit;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.unitPill, active && styles.unitPillActive]}
    >
      <Text style={[styles.unitPillText, active && styles.unitPillTextActive]}>
        {unit}
      </Text>
    </Pressable>
  );
}

export default function TemperatureConverterScreen() {
  const [value, setValue] = useState("0");
  const [fromUnit, setFromUnit] = useState<TemperatureUnit>("Celsius");
  const [toUnit, setToUnit] = useState<TemperatureUnit>("Fahrenheit");

  const result = useMemo(() => {
    const numericValue = Number.parseFloat(value);
    if (Number.isNaN(numericValue)) {
      return "Enter a valid number";
    }

    const celsiusValue = toCelsius(numericValue, fromUnit);
    const converted = fromCelsius(celsiusValue, toUnit);
    return formatNumber(converted);
  }, [fromUnit, toUnit, value]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Temperature Converter</Text>
      <Text style={styles.subtitle}>
        Convert between Celsius and Fahrenheit.
      </Text>

      <Text style={styles.label}>Temperature</Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        keyboardType="decimal-pad"
        placeholder="Enter temperature"
        style={styles.input}
      />

      <Text style={styles.label}>From</Text>
      <View style={styles.unitRow}>
        {TEMPERATURE_UNITS.map((unit) => (
          <UnitPill
            key={unit}
            unit={unit}
            active={fromUnit === unit}
            onPress={() => setFromUnit(unit)}
          />
        ))}
      </View>

      <Text style={styles.label}>To</Text>
      <View style={styles.unitRow}>
        {TEMPERATURE_UNITS.map((unit) => (
          <UnitPill
            key={unit}
            unit={unit}
            active={toUnit === unit}
            onPress={() => setToUnit(unit)}
          />
        ))}
      </View>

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
  },
  label: {
    marginTop: 2,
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
  unitRow: {
    flexDirection: "row",
    gap: 10,
  },
  unitPill: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  unitPillActive: {
    borderColor: "#0f172a",
    backgroundColor: "#0f172a",
  },
  unitPillText: {
    fontWeight: "700",
    color: "#334155",
  },
  unitPillTextActive: {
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
