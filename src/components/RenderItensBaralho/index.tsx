import { Baralho } from "@/src/type";
import HandleNivel from "@/src/utils/handleNivel";
import { Text, TouchableOpacity } from "react-native";


interface RenderItensProps {
    baralho: Baralho
}

export default function RenderItensBaralho(props: RenderItensProps) {
    return (
        <TouchableOpacity
            className="p-2 rounded mb-1 w-full"
            style={{
                backgroundColor: "rgba(72, 85, 105, 0.6)",
                borderLeftWidth: 8,
                borderColor: HandleNivel(props.baralho.nivel),
            }}
        >
            <Text
                className="text-white font-bold text-lg"
                numberOfLines={1}
                ellipsizeMode="tail"
            >
                {props.baralho.title}
            </Text>

            <Text className="text-slate-300">
                Criado em: {props.baralho.data.toLocaleDateString("pt-BR")}
            </Text>
        </TouchableOpacity>
    )
}