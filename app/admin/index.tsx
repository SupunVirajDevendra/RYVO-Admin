import { Redirect } from "expo-router";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminIndex() {
  return <Redirect href="/admin/approvals" />;
}
