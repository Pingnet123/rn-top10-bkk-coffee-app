import {
  Kanit_400Regular,
  Kanit_500Medium,
  Kanit_600SemiBold,
  Kanit_700Bold,
  useFonts,
} from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    kanitRegular: Kanit_400Regular,
    kanitMedium: Kanit_500Medium,
    kanitSemiBold: Kanit_600SemiBold,
    kanitBold: Kanit_700Bold,
  });
  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="home"
        options={{
          title: "Top10 Bangkok Coffee",
          headerTitleAlign: "center",
          headerTitleStyle: { fontFamily: "kanitRegular", color: "#ffffff" },
          headerStyle: { backgroundColor: "#57473d" },
        }}
      />
      <Stack.Screen
        name="detail"
        options={{
          title: "รายละเอียดร้านกาแฟ",
          headerTitleAlign: "center",
          headerBackButtonDisplayMode: "minimal",
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontFamily: "kanitRegular", color: "#ffffff" },
          headerStyle: { backgroundColor: "#57473d" },
        }}
      />
    </Stack>
  );
}
