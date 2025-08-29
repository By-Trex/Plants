import { Image, ImageStyle, TextStyle, View, ViewStyle } from 'react-native'
import React, { useState } from 'react'
import { Button, Icon, Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { spacing } from '@/theme'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import Paywall from '@/screens/Paywall/Paywall'
import { Images } from '@/theme/images'
import { translate } from '@/i18n'

type Props = {}

const PremiumCard = (props: Props) => {

    const [isVisible, setisVisible] = useState(false)

    return (
        <Button preset='none' onPress={() => setisVisible(true)} style={$outer}>
            <Image source={Images.free} style={$image} resizeMode='contain' />
            <View style={$textContainer}>
                <Text style={$freeText} text={translate("common:free_pre")} />
                <Text style={$tapText} text={translate("common:taptoUpgrade")} />
            </View>
            <Icon icon='caretRight' size={20} color={colorsPalette.yellow} style={$imageIcon} />
            <Paywall isVisible={isVisible} onClose={() => setisVisible(false)} />
        </Button>
    )
}

export default PremiumCard

const $outer: ViewStyle = {
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    width: wp(88),
    backgroundColor: colorsPalette.paywallBlack,
    height: 64,
    borderRadius: 12,
    alignSelf: "center",
    marginVertical: spacing.lg
}

const $textContainer: ViewStyle = { position: "absolute", left: spacing.xxxl + spacing.md }

const $freeText: TextStyle = {
    color: colorsPalette.yellow,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "600"
}

const $tapText: TextStyle = {
    color: colorsPalette.yellow,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: "400"
}

const $image: ImageStyle = { height: 50, alignContent: "center", top: spacing.xxs }
const $imageIcon: ImageStyle = { right: spacing.sm }