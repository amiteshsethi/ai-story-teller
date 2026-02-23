import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: "none" }, // hides the bottom tab bar
      }}
    >
      <Tabs.Screen name="index" />
    </Tabs>
  );
}
