// Alt sekmeler (Liste, Tercih listem) + üstte açılan Detay (Stack).
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import ListeScreen from "../screens/ListeScreen";
import DetayScreen from "../screens/DetayScreen";
import TercihListemScreen from "../screens/TercihListemScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: "#1e66f5" }}>
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{
          title: "Üniversiteler",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="school-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="TercihListem"
        component={TercihListemScreen}
        options={{
          title: "Tercih listem",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetayScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
