import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Home() {
    return (
        <View className="bg-slate-700 flex-1 justify-center">
            <View className="border border-slate-600 bg-slate-600 px-2 py-4 rounded-xl gap-2 mx-4 items-center">
                <Text className="text-white text-xl">O que você quer estudar?</Text>
                <View className="flex flex-row gap-2">
                    <TextInput className="bg-slate-500 p-2 flex-1 rounded-md text-white " placeholder="Digite ou cole um link aqui..." />
                    <TouchableOpacity className="bg-slate-800 rounded-full p-2">
                        <MaterialCommunityIcons name="credit-card-edit-outline" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}