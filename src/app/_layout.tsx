import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ItemMenu from "../components/itemMenu";
import '../styles/global.css';

export default function RootLayout() {
  const insets = useSafeAreaInsets();


  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          position: "absolute",
          bottom: insets.bottom + 10,
          justifyContent: "center",
          alignItems: "center",
          padding: 0,
          marginHorizontal: 30,
          paddingVertical: 2,
          height: 70,
          borderRadius: 40,
          backgroundColor: "#1e293b",
          borderWidth: 1,
          borderColor: "#475569"
        },
        tabBarItemStyle: {
          bottom: -insets.bottom,
          padding: 0
        },
        headerShown: false,
        tabBarShowLabel: false,
        animation: "shift"
      }}
    >
      <Tabs.Screen
        name="Cards/index"
        options={{
          tabBarIcon: ({ focused, color }) => {
            if (focused) {
              return <ItemMenu nameIcon="cards" title="Baralhos" />
            }
            return <MaterialCommunityIcons name="cards" size={24} color={color}/>
          }

        }}
      />

      <Tabs.Screen
        name="Home/index"
        options={{
          tabBarIcon: ({ focused, color }) => {
            if(focused){
              return <ItemMenu nameIcon="credit-card-edit" title="Criar" />
            }
            return <MaterialCommunityIcons name="credit-card-edit-outline" size={24} color={color} />
          }
        }}
      />

      <Tabs.Screen name="index" options={{ title: "Home" }} />
    </Tabs >
  )
}
