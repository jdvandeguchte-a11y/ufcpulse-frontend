import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0f0f0f",
          borderTopColor: "#1a1a1a",
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 64,
        },
        tabBarActiveTintColor: "#dc2626",
        tabBarInactiveTintColor: "#444",
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "700",
          letterSpacing: 1,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "HOME", tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>🏠</Text> }} />
      <Tabs.Screen name="events" options={{ title: "EVENTS", tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>📅</Text> }} />
      <Tabs.Screen name="fighters" options={{ title: "FIGHTERS", tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>🥊</Text> }} />
      <Tabs.Screen name="rankings" options={{ title: "RANKINGS", tabBarIcon: ({ color }) => <Text style={{ fontSize: 18 }}>📊</Text> }} />
    </Tabs>
  );
}