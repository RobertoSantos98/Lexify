import RenderItensBaralho from "@/src/components/RenderItensBaralho";
import { Baralho } from "@/src/type";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function Cards() {
    const insets = useSafeAreaInsets();

    const [baralhos, setBaralhos] = useState<Baralho[]>([
        {
            title: "Mostrando quem é que manda",
            cards: [
                {
                    word: "Pretend",
                    translation: "Fingir",
                    example: "I don't have to pretend",
                    nivel: "Fácil",
                },
            ],
            data: new Date("2025-10-10"),
            nivel: "Fácil"
        },
        {
            title: "Vocabulário de Viagem",
            cards: [
                {
                    word: "Passport",
                    translation: "Passaporte",
                    example: "Don't forget your passport",
                    nivel: "Muito Fácil",
                },
                {
                    word: "Luggage",
                    translation: "Bagagem",
                    example: "Where can I get my luggage?",
                    nivel: "Mediano",
                },
            ],
            data: new Date("2025-09-28"),
            nivel: "Muito Fácil"
        },
        {
            title: "Conversas no trabalho",
            cards: [
                {
                    word: "Deadline",
                    translation: "Prazo final",
                    example: "The deadline is tomorrow",
                    nivel: "Difícil",
                },
                {
                    word: "Meeting",
                    translation: "Reunião",
                    example: "I have a meeting at 3 PM",
                    nivel: "Fácil",
                },
            ],
            data: new Date("2025-08-14"),
            nivel: "Difícil"
        },
        {
            title: "Gírias e expressões á quem possa interessar",
            cards: [
                {
                    word: "Hang out",
                    translation: "Sair / Passar tempo",
                    example: "Let's hang out this weekend",
                    nivel: "Mediano",
                },
                {
                    word: "Break a leg",
                    translation: "Boa sorte!",
                    example: "Break a leg on your presentation!",
                    nivel: "Difícil",
                },
            ],
            data: new Date("2025-07-20"),
            nivel: "Mediano"
        },
        {
            title: "Filmes e séries",
            cards: [
                {
                    word: "Plot twist",
                    translation: "Reviravolta",
                    example: "That plot twist was amazing",
                    nivel: "Muito Difícil",
                },
                {
                    word: "Spoiler",
                    translation: "Revelação",
                    example: "No spoilers, please!",
                    nivel: "Fácil",
                },
            ],
            data: new Date("2025-05-03"),
            nivel: "Muito Difícil"
        },
    ]);

    // Dividindo os baralhos em colunas de 3 itens
    const colunas: Baralho[][] = [];
    for (let i = 0; i < baralhos.length; i += 3) {
        colunas.push(baralhos.slice(i, i + 3));
    }

    return (
        <ScrollView className="flex-1 bg-slate-700">
            <View className="absolute w-5/6 h-96 bg-lime-400 rotate-45 -top-28 -left-20" style={{ borderRadius: 50, elevation: 20, shadowColor: "#22c55e" }} />
            <View className="absolute w-5/6 h-96 bg-lime-400 rotate-45 top-80 -right-28" style={{ borderRadius: 50, elevation: 20, shadowColor: "#22c55e" }} />
            <Text className="text-white px-5 py-2 font-bold text-2xl" style={{ marginTop: insets.top }}>Baralhos</Text>
            <Text className="text-white px-5 mr-24 text-nowrap">Estude o quanto quiser e de onde estiver, crie os seus baralhos através de videos do youtube.</Text>
            <View className="mx-5 my-2">
                <Text className="text-white font-bold text-lg ">Baralhos Rápidos</Text>
            </View>
            <ScrollView horizontal className="ml-5 gap-3">
                {colunas.map((coluna, colIndex) => (
                    <View key={colIndex} className="mr-4">
                        {coluna.map((b, index) => (
                            <RenderItensBaralho key={index} baralho={b} />
                        ))}
                    </View>
                ))}
            </ScrollView>

            <View >
                <View className="mx-5 my-2">
                    <Text className="text-white font-bold text-lg ">Baralhos Prontos</Text>
                </View>
                <View className="bg-slate-600 h-52 mx-5 rounded-xl" style={{elevation: 10}}>
                    <View className="bg-green-500 rounded-t-xl p-2">
                        <Text className="text-white">Nivel: Fácil</Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    )
}