import { Baralho } from '@/src/type';
import { Pressable, Text, View } from 'react-native';


interface CardsMediosProps{
    title: string,
    subTitle: string,
    baralho: Baralho
}

interface Props{
    name: string,
    size: "text-lg" | "text-xl" | "text-2xl"
    label: string,
    action: () => void
}

export default function SectionTitle({name, size, label, action}: Props) {
    return (
        <View>
            <View className="px-5 py-2 flex flex-row justify-between items-center">
                <Text className={`${size} text-white font-bold text-lg`}>{name}</Text>
                <Pressable onPress={action}>
                    <Text className='text-white'>{label}</Text>
                </Pressable>
            </View>

        </View>
    );
}