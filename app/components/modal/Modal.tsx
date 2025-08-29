import React, { useEffect, useRef, useState } from 'react'
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  StatusBar,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle
} from 'react-native'

import { Gesture, GestureDetector, ScrollView } from 'react-native-gesture-handler'
import Animated, {
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'
import { withSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context'
import { colors, spacing } from 'app/theme'
import { type ModalContextProps } from './Modal.context'

const { height } = Dimensions.get('window')
const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView)
const SNAP_THRESHOLD = 15
export const MODAL_TIMING = 500

interface CustomModalProps extends ModalContextProps {
  insets?: EdgeInsets
  isDynamicModal?: boolean
}

const Modal = (props: CustomModalProps) => {
  const { visible, modal, closeModal } = props

  const progress = useSharedValue(0)
  const translationY = useSharedValue(0)
  const scrollOffsetY = useSharedValue(0)
  const onStartValue = useSharedValue(0)
  const ref: any = useAnimatedRef()

  const [contentHeight, setContentHeight] = useState(300) // fallback
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  const [stickySize, setStickySize] = useState({ top: 0, bottom: 0 })
  const prevVisible = useRef(visible)

  useEffect(() => {
    const keyboardDidShow = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardHeight(Keyboard.metrics()?.height ?? 0)
    })
    const keyboardDidHide = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0)
    })

    return () => {
      keyboardDidShow.remove()
      keyboardDidHide.remove()
    }
  }, [])

  const style = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [`${colors.palette.neutral900}00`, `${colors.palette.neutral900}cc`]
    )
    return { backgroundColor }
  })

  const contentStyle = useAnimatedStyle(() => {
    const bodyTranslateY = interpolate(progress.value, [0, 1], [contentHeight, 0])
    const translateY = bodyTranslateY + translationY.value

    return {
      transform: [{ translateY }],
      opacity: progress.value === 0 ? 0 : 1
    }
  })

  const pointerEvents = visible ? 'auto' : 'none'

  const onScroll = useAnimatedScrollHandler((event) => {
    scrollOffsetY.value = event.contentOffset.y
  })

  const handleLayout = (event) => {
    const { height } = event.nativeEvent.layout
    if (height > 0) {
      setContentHeight(height)
    }
  }

  const handleStickySizeChange =
    (sticky: keyof ModalContextProps['modal']['sticky'] | string) => (event: LayoutChangeEvent) => {
      const height = event.nativeEvent?.layout?.height ?? 0
      height > 0 && setStickySize((prev) => ({ ...prev, [sticky]: height }))
    }

  const gesturePan = Gesture.Pan()
    .onStart((event) => {
      onStartValue.value = event.translationY + scrollOffsetY.value
    })
    .onUpdate((event) => {
      translationY.value = event.translationY - onStartValue.value > 0 ? event.translationY - onStartValue.value : 0
    })
    .onEnd((event) => {
      if (event.translationY > SNAP_THRESHOLD && scrollOffsetY.value === 0) {
        runOnJS(closeModal)()
      } else {
        translationY.value = withTiming(0, { duration: MODAL_TIMING })
      }
    })
    .simultaneousWithExternalGesture(ref)

  const gestureTap = Gesture.Tap().onStart((event) => {
    if (event.absoluteY < height - contentHeight - keyboardHeight) {
      runOnJS(closeModal)()
    }
  })

  const scrollViewStyle: StyleProp<Animated.AnimateStyle<StyleProp<ViewStyle>>> = {}
  scrollViewStyle.maxHeight =
    Dimensions.get('window').height -
    (stickySize.bottom +
      stickySize.top +
      (props.insets?.top ?? 0) +
      (props.insets?.bottom ?? 0) +
      (StatusBar.currentHeight ?? 0)) - 100

  useEffect(() => {
    if (prevVisible.current === visible) return
    prevVisible.current = visible

    if (visible) {
      // İlk kare: görünmez başlasın
      progress.value = 0
      translationY.value = contentHeight

      requestAnimationFrame(() => {
        translationY.value = withTiming(0, { duration: MODAL_TIMING })
        progress.value = withTiming(1, { duration: MODAL_TIMING })
      })
    } else {
      // Kapatma
      translationY.value = withTiming(0, { duration: MODAL_TIMING })
      progress.value = withTiming(0, { duration: MODAL_TIMING })
    }
  }, [visible, contentHeight])

  return (
    <GestureDetector gesture={gestureTap}>
      <Animated.View
        pointerEvents={pointerEvents}
        style={[styles.container, style, props.isDynamicModal && styles.topIndex]}
      >
        <GestureDetector gesture={gesturePan}>
          <KeyboardAvoidingView behavior="padding">
            <Animated.View onLayout={handleLayout} style={[styles.body, contentStyle]}>
              <View style={{ backgroundColor: colors.background }}>
                <View style={styles.line} />
                <View style={{ paddingBottom: props.insets?.bottom }}>
                  <View onLayout={handleStickySizeChange('top')}>{modal?.sticky?.top}</View>
                  <AnimatedScrollView
                    bounces={false}
                    onScroll={onScroll}
                    ref={ref}
                    scrollEventThrottle={16}
                    showsVerticalScrollIndicator={false}
                    style={scrollViewStyle}
                  >
                    {modal?.content}
                  </AnimatedScrollView>
                  <View onLayout={handleStickySizeChange('bottom')}>{modal?.sticky?.bottom}</View>
                </View>
              </View>
            </Animated.View>
          </KeyboardAvoidingView>
        </GestureDetector>
      </Animated.View>
    </GestureDetector>
  )
}

export default React.memo(withSafeAreaInsets(Modal))

const styles = StyleSheet.create({
  body: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden'
  },
  container: {
    bottom: 0,
    justifyContent: 'flex-end',
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0
  },
  line: {
    alignSelf: 'center',
    backgroundColor: colors.palette.noche,
    borderRadius: 1.5,
    height: 3,
    marginTop: spacing.xs,
    position: 'absolute',
    top: 0,
    width: 38,
    zIndex: 2
  },
  topIndex: {
    zIndex: 999
  }
})
