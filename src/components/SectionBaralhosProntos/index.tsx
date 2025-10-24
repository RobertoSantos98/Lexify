import { Baralho, Nivel } from "@/src/type";
import HandleNivel from "@/src/utils/handleNivel";
import { useRouter } from "expo-router";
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
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/Home`)} // 👈 navegação correta no Expo Router
      className="bg-gray-800/90 dark:bg-gray-800/90 light:bg-gray-100 h-44 mx-5 rounded-2xl overflow-hidden shadow-lg"
      style={{ elevation: 8, width: cardWidth }}
    >
      <View className="flex-row flex-1">
        {/* Imagem */}
        <Image
          source={{ uri: image }}
          className="h-full rounded-l-2xl"
          style={{
            width: cardWidth * 0.3,
            resizeMode: 'cover',
          }}
        />

        {/* Conteúdo principal */}
        <View className="flex-1 p-4 justify-center">
          <Text className="text-white dark:text-white light:text-gray-900 text-lg font-semibold text-center">
            {title}
          </Text>
        </View>

        {/* Lateral colorida do nível */}
        <View
          className="p-3 justify-center items-center rounded-r-2xl"
          style={{
            backgroundColor: HandleNivel(nivel),
            width: cardWidth * 0.25,
          }}
        >
          <Text className="text-xs text-white/90 font-medium mb-1">Nível</Text>
          <Text className="text-white text-base font-bold">{nivel}</Text>
        </View>
      </View>
    </Pressable>
  );
}