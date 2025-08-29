import { ScrollView, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { Icon, Text } from '@/components'
import { colorsPalette } from '@/theme/colorsPalette'
import { spacing } from '@/theme'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { translate } from '@/i18n'

type Props = {}

const FeaturesCard = (props: Props) => {

    const featuresData = [
        {
            id: 0,
            icon: "pay1",
            text: translate("common:unlimited"),
            desc: translate("common:plantIdentify")
        },
        {
            id: 1,
            icon: "pay2",
            text: translate("common:faster"),
            desc: translate("common:process")
        },
        {
            id: 2,
            icon: "pay1",
            text: translate("common:deliver"),
            desc: translate("common:process")
        },
    ]

    return (
        <View style={$featuresContainer}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={$featuresScrollContent}
            >
                {
                    featuresData.map((item) => {
                        return (
                            <View key={item.id} style={$featureCard}>
                                <View style={$featureIconContainer}>
                                    <Icon icon={item.icon as any} size={18} color={colorsPalette.white} />
                                </View>
                                <Text text={item.text} style={$featureTitle} />
                                <Text text={item.desc} style={$featureDesc} />
                            </View>
                        )
                    })
                }
            </ScrollView>
        </View>
    )
}

export default FeaturesCard

const $featuresContainer: ViewStyle = { height: 150, }
const $featuresScrollContent: ViewStyle = { paddingHorizontal: spacing.xs, }

const $featureCard: ViewStyle = {
    width: wp(40),
    height: 150,
    backgroundColor: colorsPalette.featureCardWhite,
    borderRadius: 14,
    marginHorizontal: spacing.xs,
}

const $featureIconContainer: ViewStyle = {
    width: 36,
    height: 36,
    backgroundColor: colorsPalette.featureCardWhite2,
    justifyContent: "center",
    alignItems: "center",
    margin: spacing.md,
    borderRadius: 8,
}

const $featureTitle: TextStyle = {
    fontWeight: "500",
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: .038,
    color: colorsPalette.white,
    marginLeft: spacing.md,
}

const $featureDesc: TextStyle = {
    fontWeight: "400",
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -.008,
    color: colorsPalette.featureCardWhite3,
    marginLeft: spacing.md,
    marginTop: spacing.xxs,
}