import { Baralho, Nivel } from "@/src/type";
import HandleNivel from "@/src/utils/handleNivel";
import { Dimensions, FlatList, Image, Pressable, Text, View } from "react-native";
import SectionTitle from "../SectionTitle";


interface CardsMediosProps {
    baralhos: Baralho[]
}

const { width } = Dimensions.get("window")

export default function SectionBaralhosProntos({ baralhos }: CardsMediosProps) {
    return (
        <View>
            <SectionTitle
                name="Baralhos Prontos"
                size="text-lg"
                label="Ver Todos"
                action={() => console.log("Clicou no ver todos")}
            />

            <View style={{ flex: 1 }}>
                <FlatList
                    data={baralhos}
                    renderItem={({ item }) => (
                        <RenderItem nivel={item.nivel} image={item.image} title={item.title} />
                    )}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToAlignment="center"
                    decelerationRate="fast"
                    pagingEnabled
                    contentContainerStyle={{
                        paddingHorizontal: (width - width * 0.85) / 2, // centraliza o 1º e último card
                    }}
                />

            </View>
        </View>
    )
}

interface RenderItemProps {
    nivel: Nivel,
    image: string | null,
    title: string
}

function RenderItem({ nivel, image, title }: RenderItemProps) {
    const cardWidth = width * 0.85;

    return (
        <Pressable className="bg-slate-600 h-52 mx-5 rounded-xl" style={{ elevation: 10, width: cardWidth }}>
            <View className="rounded-t-xl p-2" style={{ backgroundColor: HandleNivel(nivel) }}>
                <Text className="text-white">Nível: {nivel}</Text>
            </View>
            <View className='flex flex-row flex-1'>
                <Image source={{ uri: image }} className='w-1/3 h-full' style={{ borderBottomLeftRadius: 12 }} />
                <View className='flex justify-center items-center flex-1'>
                    <Text className='text-white'>{title}</Text>
                </View>
            </View>
        </Pressable>
    )
}