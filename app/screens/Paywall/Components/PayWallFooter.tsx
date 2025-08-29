import { TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { Button, Text } from '@/components'
import { spacing } from '@/theme'
import { colorsPalette } from '@/theme/colorsPalette'
import { translate } from '@/i18n'

type Props = {}

const PayWallFooter = (props: Props) => {
    return (
        <View style={$buttonSection}>
            <Button
                preset='default'
                text={translate("common:try_free")}
                onPress={undefined}
                style={$buttonContainer}
            />
            <Text style={$termsText} text={translate("common:after_days")} />
            <Text style={$linksText} text={translate('common:terms_privacy')} />
        </View>
    )
}

export default PayWallFooter

const $buttonSection: ViewStyle = {
    zIndex: 999,
}

const $buttonContainer: ViewStyle = {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
}

const $termsText: TextStyle = {
    fontWeight: "300",
    fontSize: 9,
    color: colorsPalette.featureCardWhite4,
    textAlign: "center",
    lineHeight: 12,
    marginTop: spacing.xs,
}

const $linksText: TextStyle = {
    fontWeight: "400",
    fontSize: 11,
    color: colorsPalette.featureCardWhite5,
    textAlign: "center",
    marginTop: spacing.xs,
}