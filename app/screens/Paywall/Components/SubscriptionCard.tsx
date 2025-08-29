import { TextStyle, View, ViewStyle } from 'react-native'
import React, { useState } from 'react'
import { Button, Text } from '@/components'
import { spacing } from '@/theme'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { colorsPalette } from '@/theme/colorsPalette'
import { translate } from '@/i18n'

type Props = {}

const SubscriptionCard = (props: Props) => {

    const [selected, setselected] = useState(1)

    const subsData = [
        {
            id: 0,
            title: translate("common:month"),
            desc: translate("common:autoRene")
        },
        {
            id: 1,
            title: translate("common:year"),
            desc: translate("common:firstdays"),
            save: translate("common:save")
        },
    ]
    return (
        <View style={$subscriptionContainer}>
            {
                subsData.map((item) => {
                    return (
                        <Button onPress={() => setselected(item.id)} preset='none' key={item.id} style={[$subscriptionCard, { borderColor: item.id === selected ? colorsPalette.buttonGreen : colorsPalette.payCardWhite8 }]}>
                            <View style={[$subscriptionIconContainer, { backgroundColor: item.id === selected ? colorsPalette.buttonGreen : colorsPalette.payCardWhite7 }]}>
                                {item.id === selected && <View style={$dotView} />}
                            </View>
                            <View>
                                <Text text={item.title} style={$subscriptionTitle} />
                                <Text text={item.desc} style={$subscriptionDesc} />
                            </View>
                            {
                                item.save &&
                                <View style={$saveView}>
                                    <Text text={item.save} style={$saveText} />
                                </View>
                            }
                        </Button>
                    )
                })
            }
        </View>
    )
}

export default SubscriptionCard

const $subscriptionContainer: ViewStyle = {
    alignSelf: "center",
    marginVertical: spacing.xs,
}

const $subscriptionCard: ViewStyle = {
    width: wp(85),
    height: 50,
    borderRadius: 14,
    borderWidth: .5,
    marginTop: spacing.sm,
    alignItems: "center",
    flexDirection: "row",
}

const $subscriptionIconContainer: ViewStyle = {
    width: spacing.lg,
    height: spacing.lg,
    borderRadius: spacing.sm,
    backgroundColor: colorsPalette.payCardWhite7,
    marginLeft: spacing.md,
    justifyContent: "center",
    alignItems: "center"
}

const $dotView: ViewStyle = {
    width: spacing.xs,
    height: spacing.xs,
    borderRadius: spacing.xxs,
    backgroundColor: colorsPalette.white

}


const $subscriptionTitle: TextStyle = {
    fontWeight: "500",
    fontSize: 16,
    color: colorsPalette.white,
    marginLeft: spacing.md,
}

const $subscriptionDesc: TextStyle = {
    fontWeight: "400",
    fontSize: 12,
    color: colorsPalette.featureCardWhite3,
    marginLeft: spacing.md,
}

const $saveText: TextStyle = {
    fontWeight: "500",
    fontSize: 12,
    lineHeight: 18,
    color: colorsPalette.white

}

const $saveView: ViewStyle = {
    width: 80,
    height: 24,
    backgroundColor: colorsPalette.buttonGreen,
    position: "absolute",
    top: 0,
    right: 0,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 14,
    justifyContent: "center",
    alignItems: "center"
}
