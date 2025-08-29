import { View, ViewStyle } from 'react-native'
import React from 'react'
import { CENTER, JCENTER, ROW, spacing } from '@/theme'
import { colorsPalette } from '@/theme/colorsPalette'

type Props = {
    carouselData: any
    currentIndex: number
}

const PagingPoint = (props: Props) => {

    const { carouselData, currentIndex } = props

    return (
        <View style={[JCENTER, ROW, CENTER]}>
            {carouselData.map((_: any, index: React.Key | null | undefined) => (
                <View
                    key={index}
                    style={[$outer, {
                        backgroundColor: currentIndex === index ? colorsPalette.black : colorsPalette.dotGrey,
                        width: currentIndex === index ? spacing.sm - spacing.xxxs : spacing.xs - spacing.xxxs,
                        height: currentIndex === index ? spacing.sm - spacing.xxxs : spacing.xs - spacing.xxxs,
                        borderRadius: currentIndex === index ? 5 : 3,

                    }]}
                />
            ))}
        </View>
    )
}

export default PagingPoint

const $outer: ViewStyle = {
    marginHorizontal: spacing.xxs,
}
