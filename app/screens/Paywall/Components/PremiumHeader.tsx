import { TextStyle, View } from 'react-native'
import React from 'react'
import { Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { translate } from '@/i18n'

type Props = {}

const PremiumHeader = (props: Props) => {
    return (
        <View>
            <Text text={translate("common:plant_premium")} style={$header} />
            <Text text={translate("common:accessAll")} style={$desc} />
        </View>
    )
}

export default PremiumHeader

const $header: TextStyle = { fontWeight: "800", fontSize: 30, lineHeight: 35, color: colorsPalette.white }
const $desc: TextStyle = { fontWeight: "300", fontSize: 17, lineHeight: 24, color: colorsPalette.featureCardWhite3 }