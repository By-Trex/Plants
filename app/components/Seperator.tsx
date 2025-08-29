import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import React from 'react'
import { colorsPalette } from '@/theme/colorsPalette'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { spacing } from '@/theme'

type Props = {
    style?: any
}

const Seperator = (props: Props) => {
    return (
        <View style={[$cardView, props.style]} />
    )
}

export default Seperator

const $cardView: ViewStyle = {
    backgroundColor: colorsPalette.light2Gray,
    height: 1, width: wp(60),
    marginLeft: spacing.xl + spacing.sm,
    marginVertical: spacing.xxxs
}