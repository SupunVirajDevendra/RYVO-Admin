import { Stack } from "expo-router";

export default function AdminLayout() {
  return (
    <Stack>
      <Stack.Screen name="approvals" options={{ title: "Approvals" }} />
      <Stack.Screen name="users" options={{ title: "Users" }} />
      <Stack.Screen name="posts" options={{ title: "Posts" }} />
    </Stack>
  );
}
