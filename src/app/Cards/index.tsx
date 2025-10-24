import RenderItensBaralho from "@/src/components/RenderItensBaralho";
import SectionBaralhosProntos from "@/src/components/SectionBaralhosProntos";
import SectionCardsUltimosVisitados from "@/src/components/SectionCardsUltimosVisitados";
import SectionUltimosVisualizados from "@/src/components/SectionUltimosVisualizados";
import { Baralho } from "@/src/type";
import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const {width} = Dimensions.get("window")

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
            nivel: "Fácil",
            image: "https://images.pexels.com/photos/5303510/pexels-photo-5303510.jpeg"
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
            nivel: "Muito Fácil",
            image: "https://images.unsplash.com/photo-1553697388-94e804e2f0f6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFnJUMzJUFBbmNpYSUyMGRlJTIwdmlhZ2Vuc3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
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
            nivel: "Difícil",
            image: null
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
            nivel: "Mediano",
            image: "https://s3.static.brasilescola.uol.com.br/be/2024/10/ilustracao-colorida-com-a-giria-lol-uma-das-girias-em-ingles-mais-conhecidas-no-brasil.jpg"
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
            nivel: "Muito Difícil",
            image: "https://blog.colombo.com.br/wp-content/uploads/2021/04/Filmes-e-series-mais-assistidos-da-Netflix.jpg"
        },
        {
            title: "Night",
            cards: [
                {
                    word: "Plot Night",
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
            nivel: "Muito Difícil",
            image: "https://img.freepik.com/vetores-gratis/noite-na-floresta_1308-69877.jpg"
        },
    ]);

    // Dividindo os baralhos em colunas de 3 itens
    const colunas: Baralho[][] = [];
    for (let i = 0; i < baralhos.length; i += 3) {
        colunas.push(baralhos.slice(i, i + 3));
    }

    const rotateValue = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(rotateValue, {
                    toValue: 1,
                    duration: 15000,
                    useNativeDriver: true,
                }),
                Animated.timing(rotateValue, {
                    toValue: 0,
                    duration: 5000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [rotateValue]);
    const rotate = rotateValue.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });



    return (
        <ScrollView className="flex-1 bg-gray-900">
            <Animated.View className="absolute w-5/6 h-96 bg-lime-400 rotate-45 -top-28 -left-20" style={{ transform: [{ rotateZ: rotate }], borderRadius: 50, elevation: 20, shadowColor: "#22c55e" }} />
            <Animated.View className="absolute w-5/6 h-80 bg-lime-400 rotate-45 top-80 -right-28" style={{ transform: [{ rotateZ: rotate }], borderRadius: 50, elevation: 20, shadowColor: "#22c55e" }} />
            <Animated.View className="absolute w-4/6 h-64 bg-lime-400 rotate-45 top-3/4 -left-28" style={{ transform: [{ rotateZ: rotate }], borderRadius: 50, elevation: 20, shadowColor: "#22c55e" }} />
            
            <Text className="text-white px-5 py-2 font-bold text-2xl" style={{ marginTop: insets.top }}>Baralhos</Text>
            <Text className="text-white px-5 mr-24 text-nowrap">Estude o quanto quiser e de onde estiver, crie os seus baralhos através de videos do youtube.</Text>

            <SectionUltimosVisualizados baralhos={baralhos} />
            
            <View className="mx-5 my-2">
                <Text className="text-white font-bold text-lg ">Baralhos Rápidos</Text>
            </View>
            <ScrollView horizontal contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
                {colunas.map((coluna, colIndex) => (
                    <View key={colIndex} style={{width: width * 0.9}}>
                        {coluna.map((b, index) => (
                            <RenderItensBaralho key={index} baralho={b} />
                        ))}
                    </View>
                ))}
            </ScrollView>

            <SectionBaralhosProntos baralhos={[baralhos[1], baralhos[2]]} />


            <SectionCardsUltimosVisitados baralhos={baralhos} />
            
            
            <SectionBaralhosProntos baralhos={[baralhos[0], baralhos[1]]} />

            <View className="pb-32" />

        </ScrollView>
    )
}