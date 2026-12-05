import { StatusBar } from "expo-status-bar";
import { TercihProvider } from "./src/context/TercihContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <TercihProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </TercihProvider>
  );
}
