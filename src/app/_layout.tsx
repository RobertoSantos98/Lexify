import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import '../styles/global.css';

export default function RootLayout() {
  const insets = useSafeAreaInsets();


  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: insets.bottom + 2,
          marginHorizontal: 10,
          borderRadius: 30,
          borderTopWidth: 0,
          elevation: 10,
          height: 70,
          alignItems: "center",
          backgroundColor: "#1e293b"
        },
        tabBarShowLabel: false,
        tabBarItemStyle:{
          paddingVertical: 0
        }
      }}
    >
      <Tabs.Screen 
        name="Cards/index" 
        options={{ 
          title: "Cards",
          tabBarIcon: ({focused, color}) => {
            if(focused){
              return <MaterialCommunityIcons name="cards" size={32} color={"#FFF"} />
            }

            return <MaterialCommunityIcons name="cards" size={32} color={color} />
          }
          }} />

      <Tabs.Screen
        name="Home/index"
        options={{
          title: "Criar",
          tabBarIcon: ({ focused, color, size }) => {
            if (focused) {
              return (
                <View className="bg-slate-100 rounded-full flex flex-row gap-2">
                  <MaterialCommunityIcons name="credit-card-edit" size={32} color={"#1e293b"} />
                  <Text className="text-xs text-slate-700">Criar Baralho</Text>
                </View>
              )
            }
            return <MaterialCommunityIcons name="credit-card-edit" size={32} color={color} />
          },
        }} />

      <Tabs.Screen name="index" options={{ title: "Home" }} />
    </Tabs>
  )
}
