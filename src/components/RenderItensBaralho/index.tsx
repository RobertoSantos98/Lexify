import { Baralho } from "@/src/type";
import HandleNivel from "@/src/utils/handleNivel";
import { Text, TouchableOpacity } from "react-native";


interface RenderItensProps{
    baralho: Baralho
}

export default function RenderItensBaralho(props: RenderItensProps) {
    return (
        <TouchableOpacity className="p-2 rounded w-full mb-2" style={{backgroundColor: "rgba(72, 85, 105, 0.7)", borderLeftWidth: 8, borderColor: HandleNivel(props.baralho.nivel)}}>
            <Text className="text-white font-bold text-lg">{props.baralho.title}</Text>
            <Text className="text-slate-300">
                Criado em: {props.baralho.data.toLocaleDateString("pt-BR")}
            </Text>
        </TouchableOpacity>
    )
}