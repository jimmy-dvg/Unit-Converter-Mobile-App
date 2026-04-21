import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Unit Converter" }} />
        <Stack.Screen
          name="metric-converter"
          options={{ title: "Metric Converter" }}
        />
        <Stack.Screen
          name="temperature-converter"
          options={{ title: "Temperature Converter" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
