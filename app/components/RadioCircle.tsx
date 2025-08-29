import { colors, spacing } from '@/theme';
import { colorsPalette } from '@/theme/colorsPalette';
import React from 'react';
import { TouchableOpacity, View, StyleSheet, ViewStyle } from 'react-native';

type Props = {
    selected: boolean;
    onPress?: () => void;
    style?: ViewStyle
};

const RadioCircle: React.FC<Props> = ({ selected, onPress, style }) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.touchable, { ...style }]}>
            <View style={[styles.outerCircle, { borderColor: selected ? colorsPalette.buttonRed : colorsPalette.textGray }]}>
                {selected && <View style={styles.innerCircle} />}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    touchable: {
        padding: spacing.xs,
    },
    outerCircle: {
        width: spacing.md,
        height: spacing.md,
        borderRadius: spacing.xs,
        borderWidth: .5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: spacing.xxs,
        height: spacing.xxs,
        borderRadius: spacing.xxxs,
        backgroundColor: colorsPalette.buttonRed,
    },
});

export default RadioCircle;
