import { StyleSheet, View, Text } from 'react-native'
import React from 'react'
import { Icon } from './Icon'
import { spacing } from 'app/theme'
import { colors } from '@/theme'
import { heightPercentageToDP as hp } from 'react-native-responsive-screen'
import { colorsPalette } from '@/theme/colorsPalette'

type Props = {
}

const Empty = (props: Props) => {
    return (
        <View style={styles.container}>
            <Icon icon={'a40'} size={100} color={colorsPalette.textGray} />
        </View>
    )
}

export default Empty

const styles = StyleSheet.create({
    container: {
        marginTop: hp(30),
        alignItems: "center",
        justifyContent: "center"
    },
})