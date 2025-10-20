import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface ItemMenuProps {
    nameIcon: keyof typeof MaterialCommunityIcons.glyphMap;
    title: string
}

export default function ItemMenu(props: ItemMenuProps) {
    return (
    <View className="flex flex-row items-center justify-center rounded-full px-3 py-1 bg-lime-400" style={{height: 55, width: 90}}>
      <MaterialCommunityIcons name={props.nameIcon} size={24} color="#1e293b" />
      <Text className="ml-1 text-sm text-slate-700 font-semibold">{props.title}</Text>
    </View>
    )
}