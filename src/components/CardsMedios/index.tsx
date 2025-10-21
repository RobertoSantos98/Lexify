import { Baralho } from '@/src/type';
import HandleNivel from '@/src/utils/handleNivel';
import { Image, Pressable, Text, View } from 'react-native';


interface CardsMediosProps{
    title: string,
    subTitle: string,
    baralho: Baralho
}

export default function CardsMedios(props: CardsMediosProps) {
    return (
        <View>
            <View className="px-5 py-2 flex flex-row justify-between items-center">
                <Text className="text-white font-bold text-lg ">{props.title}</Text>
                <Pressable><Text className='text-white'>{props.subTitle}</Text></Pressable>
            </View>
            <Pressable className="bg-slate-600 h-52 mx-5 rounded-xl" style={{ elevation: 10 }}>
                <View className="rounded-t-xl p-2" style={{backgroundColor: HandleNivel(props.baralho.nivel)}}>
                    <Text className="text-white">Nivel: Fácil</Text>
                </View>
                <View className='flex flex-row flex-1'>
                    <Image source={{ uri: props.baralho.image}} className='w-1/3 h-full' style={{borderBottomLeftRadius: 12}}/>
                    <View className='flex justify-center items-center flex-1'>
                        <Text className='text-white'>{props.baralho.title}</Text>
                    </View> 
                </View>
            </Pressable>
        </View>
    );
}