import { Baralho } from '@/src/type';
import { Dimensions, ImageBackground, ScrollView, Text, View } from 'react-native';
import { imagemNotFounded } from '../SectionCardsUltimosVisitados';
import SectionTitle from '../SectionTitle';

interface Props {
    baralhos: Baralho[]
}

const width = Dimensions.get("window").width;

export default function SectionUltimosVisualizados({ baralhos }: Props) {

    const cardWidth = width / 3;

 return (
   <View>
        <SectionTitle name="Últimos Visualizados" size="text-lg" label="" action={() => console.log()} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className='mt-2 px-2'>
            {baralhos.map((b, index)=> (
                <ImageBackground source={{ uri: b.image ? b.image : imagemNotFounded }} key={index} style={{width: cardWidth, height: cardWidth * 1.5, elevation: 4}} className="bg-gray-300 rounded-lg mr-2 overflow-hidden justify-end">
                    <Text className={`${b.image ? "text-white" : "text-slate-100"} font-semibold p-2`} style={{textShadowColor: 'rgba(0, 0, 0, 0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 1}}>{b.title}</Text>
                </ImageBackground>
            ))}
        </ScrollView>
   </View>
  );
}