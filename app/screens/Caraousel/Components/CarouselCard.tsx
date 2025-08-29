import { Image, ImageStyle, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { spacing } from '@/theme'
import { shadow } from '@/utils/shadow'
import FastImage, { ImageStyle as FastImageStyle } from "react-native-fast-image"
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { Images } from '@/theme/images'
import { INDEXTYPE } from './FooterButton'

type Props = {
    item: any
}

const CarouselCard = (props: Props) => {
    const { item } = props
    return (
        <View style={$outer}>
            <Text parseTags style={$titleText} text={item.title}
            />
            {
                item.brush &&
                <Image source={Images.brush}
                    style={[$imageBrush, { right: item.id === INDEXTYPE.TWO ? spacing.xxxl + spacing.xl : spacing.xxl }]} />
            }
            {
                item.desc && <Text style={$descText} text={item.desc} />
            }
            <FastImage
                source={item.image}
                style={[$image]}
                resizeMode={FastImage.resizeMode.contain}
            />
        </View>
    )
}

export default CarouselCard

const $image: FastImageStyle = {
    width: wp(95),
    height: hp(65),
    alignSelf: "center",
    marginTop: spacing.lg,
}

const $outer: ViewStyle = { padding: spacing.md + spacing.xxs }
const $titleText: TextStyle = {
    fontSize: 28,
    fontWeight: "500",
    color: colorsPalette.black,
    lineHeight: spacing.xl, ...shadow(1)
}
const $descText: TextStyle = {
    fontSize: 16,
    fontWeight: "400",
    marginTop: spacing.sm,
    color: colorsPalette.lightBlack,
    lineHeight: 22,
    letterSpacing: .07

}

const $imageBrush: ImageStyle = {
    width: 150,
    height: spacing.sm,
    position: "absolute",
    top: spacing.xxl + spacing.xs,
}






