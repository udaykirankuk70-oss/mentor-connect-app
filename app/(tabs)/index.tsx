import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Mentor Connect
      </Text>

      <Pressable
        style={{ padding: 12, backgroundColor: "#4CAF50", marginBottom: 10 }}
        onPress={() => router.push("/admin")}
      >
        <Text style={{ color: "white" }}>Mentor Admin Panel</Text>
      </Pressable>

      <Pressable
        style={{ padding: 12, backgroundColor: "#2196F3" }}
        onPress={() => router.push("/book")}
      >
        <Text style={{ color: "white" }}>Book a Session</Text>
      </Pressable>
    </View>
  );
}
