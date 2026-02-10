import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="admin" options={{ title: "Admin Panel" }} />
      <Stack.Screen name="book" options={{ title: "Book Session" }} />
    </Stack>
  );
}
