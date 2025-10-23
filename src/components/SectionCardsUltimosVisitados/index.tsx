import { Baralho } from '@/src/type';
import { Dimensions, ImageBackground, Text, View } from 'react-native';
import SectionTitle from '../SectionTitle';


interface Props {
    baralhos: Baralho[]
}

const width = Dimensions.get("window").width;
export const imagemNotFounded = "https://cdn-icons-png.freepik.com/512/8438/8438629.png"

export default function SectionCardsUltimosVisitados({ baralhos }: Props) {
    const widthCard = width / 3;


 return (
   <View>
        <SectionTitle name="Cards Para o Dia-a-dia" size="text-lg" label="" action={() => console.log()} />
        <View className='px-2 flex flex-row flex-wrap justify-between mt-2'>
            {baralhos.map((baralho, index) => (
                <ImageBackground source={{ uri: baralho.image ? baralho.image : imagemNotFounded }} key={index} style={{ marginBottom: 8, width: widthCard - 10, height: widthCard , justifyContent: 'flex-end', padding: 4, elevation: 8 }} className="rounded-lg overflow-hidden bg-gray-300">
                    <Text className='text-white font-semibold' style={{ textShadowColor: 'rgba(0, 0, 0, 0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 1 }}>{baralho.title}</Text>
                </ImageBackground>
            ))}
        </View>
   </View>
  );
}