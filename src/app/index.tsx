import { Feather } from "@expo/vector-icons";
import Constants from "expo-constants";
import { Text, TouchableOpacity, View } from "react-native";

const statusBarHeight = Constants.statusBarHeight;

export default function Index() {

  return (
    <View className="bg-blue-900 flex items-center w-full h-full" >
      <View className="flex flex-row justify-between w-full items-center bg-slate-100 p-2" style={{marginTop: statusBarHeight}}>
        <TouchableOpacity className="bg-white rounded p-2">
          <Feather size={24} name="menu" color={"#121212"}/>
        </TouchableOpacity>
        <Text className="text-black font-bold">Teste N 111101012201</Text>
      </View>
    </View>
  );
}
