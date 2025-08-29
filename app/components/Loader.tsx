import { useIsFetching, type Query } from '@tanstack/react-query'
import React, { useEffect } from 'react'
import { Image, Keyboard, StyleSheet, View } from 'react-native'
import Animated, {
    interpolate,
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated'
import { SILENT_SERVICES } from 'app/services/api/api.services'
import { colors } from 'app/theme'
import { CENTER, FLEX1, JCENTER } from 'app/theme/styles'

interface LoaderProps {
    children?: React.ReactNode
}

const predicate = (query: Query) =>
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    !SILENT_SERVICES.includes(query.queryKey[0])

const Loader = React.memo((props: LoaderProps) => {
    const fetchCount = useIsFetching({
        predicate,
        exact: false
    })

    const transition = useSharedValue(0)
    const logoTransition = useSharedValue(0)
    const isFetching = fetchCount > 0

    useEffect(() => {
        logoTransition.value = withRepeat(
            withSequence(withTiming(1, { duration: 2000 }), withTiming(0, { duration: 0 })),
            -1
        )
    }, [])

    useEffect(() => {
        const toValue = isFetching ? 1 : 0

        transition.value = withTiming(toValue, { duration: 350 })

        if (isFetching) {
            Keyboard.dismiss()

            logoTransition.value = withRepeat(
                withSequence(withTiming(1, { duration: 2000 }), withTiming(0, { duration: 0 })),
                -1
            )
        } else {
            logoTransition.value = withTiming(0)
        }
    }, [isFetching])

    const { children } = props

    const style = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(
            transition.value,
            [0, 1],
            [`${colors.palette.neutral900}00`, `${colors.palette.neutral900}CC`]
        )
    }))

    const logoStyle = useAnimatedStyle(() => {
        const outputRange = [1, 0.8, 1]
        const inputRange = outputRange.map((_, i) => i / (outputRange.length - 1))

        return {
            opacity: transition.value,
            transform: [
                {
                    scale: interpolate(logoTransition.value, inputRange, outputRange)
                }
            ]
        }
    })

    const pointerEvents = isFetching ? 'box-only' : 'none'
    const memoizedChildren = React.useMemo(() => children, [children])

    return (
        <View style={FLEX1}>
            {memoizedChildren}

            <Animated.View
                pointerEvents={pointerEvents}
                style={[StyleSheet.absoluteFill, JCENTER, CENTER, style]}
            >
                <Animated.View style={[JCENTER, CENTER, logoStyle]}>
                    <Image
                        source={require('../../assets/images/logo.png')}
                        style={styles.lottieContainer}
                        resizeMode="contain"
                    />
                </Animated.View>
            </Animated.View>
        </View>
    )
})

const styles = StyleSheet.create({
    lottieContainer: { position: 'absolute', width: 90 }
})

export { Loader }
