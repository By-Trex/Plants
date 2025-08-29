import { TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { Button, Text } from '@/components'
import { spacing } from '@/theme'
import { translate } from '@/i18n'
import PagingPoint from './PagingPoint'
import { colorsPalette } from '@/theme/colorsPalette'

export enum INDEXTYPE {
    ZERO = 0,
    ONE = 1,
    TWO = 2,
}

type Props = {
    onPress: () => void
    carouselData: any,
    currentIndex: number
}
const FooterButton = (props: Props) => {
    const { onPress, carouselData, currentIndex } = props

    return (
        <View style={$outer}>
            <Button
                preset='default'
                text={currentIndex === INDEXTYPE.ZERO ? translate("common:getstarted_button") : translate("common:continue")}
                onPress={() => onPress?.() ?? undefined}
                style={$buttonContainer}
            />
            {
                INDEXTYPE.ZERO !== currentIndex
                    ?
                    <PagingPoint carouselData={carouselData} currentIndex={currentIndex} />
                    :
                    <Text parseTags style={$texter} text={translate("common:tapping_text")} />
            }
        </View>
    )
}

export default FooterButton

const $buttonContainer: ViewStyle = {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.xl,
}
const $outer: ViewStyle = { marginBottom: spacing.xxl }
const $texter: TextStyle = {
    fontSize: 11,
    fontWeight: "400",
    color: colorsPalette.light2Black,
    lineHeight: 15,
    letterSpacing: .07,
    textAlign: "center",
    marginHorizontal: spacing.xxxl
}

