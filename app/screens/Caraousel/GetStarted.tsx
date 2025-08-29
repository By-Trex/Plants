import React, { useRef, useState } from 'react'
import Screen from '@/components/Screen'
import Carousel from "react-native-reanimated-carousel";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen'
import FooterButton from './Components/FooterButton'
import { translate } from '@/i18n'
import CarouselCard from './Components/CarouselCard';
import { navigate } from '@/navigators';
import { Images } from '@/theme/images';

type Props = {}

const GetStarted = (props: Props) => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const carouselRef = useRef<any>(null)
    const carouselData = [
        {
            id: 0,
            title: translate("common:welcome_plant"),
            desc: translate("common:more_than"),
            image: Images.carousel1,
        },
        {
            id: 1,
            title: translate("common:carousel_take_ptoho"),
            image: Images.carousel2,
            brush: true
        },
        {
            id: 2,
            title: translate("common:carousel_get_plant"),
            image: Images.carousel3,
            brush: true
        },
    ]

    const handleNext = () => {
        const isLast = currentIndex >= carouselData.length - 1
        if (isLast) {
            navigate({ name: 'HomeTab', params: {} })
            return
        }
        const nextIndex = currentIndex + 1
        try {
            carouselRef.current?.scrollTo?.({ index: nextIndex, animated: true })
        } catch { }
        setCurrentIndex(nextIndex)
    }

    return (
        <Screen
            footer={<FooterButton currentIndex={currentIndex} carouselData={carouselData} onPress={handleNext} />}
            hideHeader
            useInsets
        >
            <Carousel
                ref={carouselRef}
                width={wp(100)}
                height={hp(82)}
                data={carouselData}
                loop={false}
                snapEnabled
                onSnapToItem={(index) => setCurrentIndex(index)}
                renderItem={({ item }) => (<CarouselCard item={item} />)}
            />
        </Screen >
    )
}

export default GetStarted

