import { Image, ImageStyle, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { Icon, Text, TextField } from '@/components'
import { colors, spacing } from '@/theme'
import { colorsPalette } from '@/theme/colorsPalette'
import { widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { translate } from '@/i18n'
import { Images } from '@/theme/images'

type Props = {
    onPress: (text: string) => void
}

const HomeHeader = (props: Props) => {
    const { onPress } = props
    return (
        <View style={$outer}>
            <Text style={$nameText} text={translate("common:hi")} />
            <Text style={$welcome} text={translate("common:goodAfter")} />
            <TextField
                onChangeText={(text) => onPress?.(text)}
                containerStyle={$textFieldContainer}
                autoCapitalize="words"
                autoCorrect={false}
                placeholder={translate("common:search")}
                inputWrapperStyle={$inputWrapper}
                placeholderTextColor={colorsPalette.textGray}
                LeftAccessory={() => {
                    return (<Icon style={$iconStyle} icon='a25' size={22} color={colorsPalette.textGray} />)
                }}
            />
            <Image source={Images.plant} style={$imageStyle} resizeMode='contain' />
        </View>
    )
}

export default HomeHeader

const $outer: ViewStyle = ({ borderBottomWidth: .2, borderBottomColor: colorsPalette.headerBorder })

const $nameText: TextStyle = {
    fontSize: 16,
    fontWeight: "400",
    letterSpacing: .07,
    color: colorsPalette.black,
    paddingLeft: spacing.lg
}

const $welcome: TextStyle = {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: "500",
    letterSpacing: .35,
    color: colorsPalette.black,
    paddingLeft: spacing.lg,
    marginTop: spacing.xxs

}

const $textFieldContainer: ViewStyle = ({
    marginVertical: spacing.lg,
    marginHorizontal: spacing.lg,
    zIndex: 999
})


const $inputWrapper: ViewStyle = ({
    backgroundColor: colorsPalette.inputBorder,
    borderColor: colors.transparent,
    borderRadius: 20,
})

const $iconStyle: ImageStyle = ({ alignSelf: "center", top: 10, left: spacing.xs })

const $imageStyle: ImageStyle = ({
    width: wp(100),
    height: 100,
    top: spacing.xxxl + spacing.xxxs - spacing.xs,
    position: "absolute"
})



