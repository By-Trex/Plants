/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable complexity */
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs'
import { useScrollToTop } from '@react-navigation/native'
import lodash from 'lodash'
import React, { forwardRef, useContext, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import {
  FlatListProps,
  KeyboardAvoidingView,
  ListRenderItem,
  RefreshControl,
  StatusBar,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type StyleProp,
  type ViewStyle
} from 'react-native'
import Animated, {
  AnimatedProps,
  runOnJS,
  useAnimatedRef,
  useAnimatedScrollHandler,
  type SharedValue
} from 'react-native-reanimated'
import { withSafeAreaInsets, type EdgeInsets } from 'react-native-safe-area-context'
import { useBackButtonHandler, navigationRef } from 'app/navigators'
import { colors, spacing } from 'app/theme'
import { FLEX1 } from 'app/theme/styles'
import { Header, type HeaderProps } from './Header'

const BLUR_SIZE = 50

interface ScreenProps {
  children: React.ReactNode
  hideHeader?: boolean
  headerProps?: HeaderProps
  insets?: EdgeInsets

  footer?: any
  header?: React.ReactNode
  headerStatusBarSpacing?: boolean
  backgroundColor?: string
  contentContainerStyle?: StyleProp<ViewStyle>
  useInsets?: boolean
  useBlur?: boolean
  scrollEnabled?: boolean
  useBottomSpace?: boolean
  onLayout?: (e: LayoutChangeEvent) => void
  scrollDrag?: () => void
  transition?: SharedValue<number>
  headerBehind?: boolean
  snapToOffsets?: number[] | SharedValue<number[]>
  onRefresh?: () => void
  disableBounce?: boolean
  onEndReached?: () => void
  disableRemoveClippedSubviews?: boolean
  data?: any
  renderItem?: ListRenderItem<any> | SharedValue<ListRenderItem<any> | null | undefined> | null | undefined
  itemSeparatorComponent?: React.ComponentType<any> | SharedValue<React.ComponentType<any> | null | undefined> | null | undefined
}

export interface ScreenRefProps {
  minHeight: number
  contentSize: number
  scrollToTop: () => void
}

const Screen = (props: ScreenProps, ref: React.Ref<ScreenRefProps>) => {
  const {
    useInsets,
    children,
    useBlur,
    insets,
    contentContainerStyle,
    backgroundColor = "rgba(251, 250, 250, 1)",
    scrollEnabled = true,
    useBottomSpace = true,
    onLayout,
    scrollDrag,
    transition,
    onRefresh,
    disableBounce,
    onEndReached,
    disableRemoveClippedSubviews,
    data,
    renderItem,
    itemSeparatorComponent
  } = props

  const tabbarHeight = useContext(BottomTabBarHeightContext)
  const scrollRef = useAnimatedRef<Animated.FlatList<string>>()
  const [contentSize, setContentSize] = useState(0)
  const [layoutSize, setLayoutSize] = useState(0)
  const [headerSize, setHeaderSize] = useState(0)
  const [wrapperSize, setWrapperSize] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const shouldFetch = useRef<boolean>(false)

  const handleContentSizeChange = (w: number, h: number) => {
    h !== contentSize && setContentSize(h)
  }

  useEffect(() => {
    const screenName = navigationRef.getCurrentRoute()?.name
  }, [])

  const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }) => {
    const paddingToBottom = 50

    return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
  }

  const handleOnMomentumScrollEnd = (e: NativeScrollEvent) => {
    if (isCloseToBottom(e) && shouldFetch.current) {
      shouldFetch.current = false
      onEndReached?.()
    }
  }

  const handleLayout = (e: LayoutChangeEvent) => {
    const _layoutSize = e.nativeEvent.layout.height

    layoutSize < _layoutSize && setLayoutSize(_layoutSize)
    onLayout?.(e)
  }

  const handleWrapperLayout = (e: LayoutChangeEvent) => {
    const _layoutSize = e.nativeEvent.layout.height

    _layoutSize !== 0 && layoutSize <= _layoutSize && setWrapperSize(_layoutSize)
  }

  const handleHeaderSizeLayout = (e: LayoutChangeEvent) => {
    const _layoutSize = e.nativeEvent.layout.height

    _layoutSize !== 0 && setHeaderSize(_layoutSize)
  }

  const isScrollEnabled = contentSize > layoutSize
  const spacingBottomSize = tabbarHeight ? 0 : (useBottomSpace ? insets?.bottom : 0) ?? 0
  const minHeight = (isScrollEnabled ? contentSize : layoutSize) - (useBottomSpace ? spacingBottomSize : 0)
  const memoized = useMemo(() => children, [children])

  useScrollToTop(scrollRef)

  const memoizeStatusBar = useMemo(() => <StatusBar barStyle="default" />, [])
  let cloned = props.footer

  if (props.footer && typeof props.footer !== 'string') {
    if (props.footer?.type !== React.Fragment) {
      const paddingBottom = (props.footer?.props?.style?.paddingBottom as number) ?? 0
      const footerStyle = { ...props.footer.props.style }

      cloned = React.cloneElement(props.footer, {
        ...props.footer.props,
        style: { ...footerStyle, paddingBottom: paddingBottom + spacingBottomSize }
      })
    }
  }

  const setShouldFetch = (value: boolean) => {
    shouldFetch.current = value
  }

  const handler = useAnimatedScrollHandler({
    onBeginDrag: (e) => {
      runOnJS(setShouldFetch)(true)
    },
    onScroll: (e) => {
      if (transition) {
        transition.value = e.contentOffset.y
      }

      runOnJS(handleOnMomentumScrollEnd)(e)
    },
    onMomentumEnd: (e) => {
      runOnJS(setShouldFetch)(false)
    }
  })

  const scrollToTop = () => {
    scrollRef.current?.scrollToOffset({ offset: 0, animated: true })
  }

  useImperativeHandle(
    ref,
    () => ({
      minHeight,
      contentSize,
      scrollToTop
    }),
    []
  )

  const scrollViewProps: Omit<AnimatedProps<FlatListProps<string>>, 'data' | 'renderItem'> = {}

  if (props.snapToOffsets) {
    scrollViewProps.snapToOffsets = props.snapToOffsets
    scrollViewProps.snapToEnd = false
    scrollViewProps.decelerationRate = 'fast'
  }

  return (
    <View style={[styles.container, { backgroundColor }, useInsets && { paddingTop: insets?.top }]}>
      <KeyboardAvoidingView behavior={'padding'} style={styles.avoidingView}>
        {memoizeStatusBar}
        {!props.hideHeader && (
          <Header
            leftIconColor={props.headerProps?.leftIconColor ?? colors.text}
            onLeftPress={props.headerProps?.onLeftPress ?? useBackButtonHandler?.()}
            {...props.headerProps}
          />
        )}
        {props.header && (
          <View onLayout={handleHeaderSizeLayout} style={styles.headerContainer}>
            {props.header}
          </View>
        )}
        <View onLayout={handleWrapperLayout} style={FLEX1}>
          <Animated.FlatList
            ItemSeparatorComponent={itemSeparatorComponent}
            ListFooterComponent={<View style={{ height: renderItem ? spacingBottomSize : spacing.none }} />}
            ListHeaderComponent={
              <View
                style={{ minHeight: renderItem ? spacing.none : wrapperSize, paddingBottom: renderItem ? spacing.none : spacingBottomSize }}
              >
                <View style={{ height: headerSize }} />
                {memoized}
                {useBlur && <View style={{ height: BLUR_SIZE }} />}
              </View>
            }
            bounces={!disableBounce}
            contentContainerStyle={[contentContainerStyle]}
            data={data}
            keyboardShouldPersistTaps="handled"
            maxToRenderPerBatch={5}
            onContentSizeChange={handleContentSizeChange}
            onLayout={handleLayout}
            onScroll={handler}
            onScrollBeginDrag={scrollDrag}
            ref={scrollRef as any}
            removeClippedSubviews={!disableRemoveClippedSubviews}
            renderItem={renderItem}
            scrollEnabled={scrollEnabled}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
            style={styles.scrollView}
            windowSize={10}
            {...scrollViewProps}
            refreshControl={
              onRefresh && (
                <RefreshControl
                  onRefresh={() => {
                    setRefreshing(true)
                    onRefresh()
                    setTimeout(() => {
                      setRefreshing(false)
                    }, 350)
                  }}
                  refreshing={refreshing}
                />
              )
            }
          />
        </View>
        <View>
          {cloned}
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
export default React.memo(withSafeAreaInsets(forwardRef(Screen)), (prev, next) => lodash.isEqual(prev, next))

const styles = StyleSheet.create({
  avoidingView: {
    flex: 1
  },
  blur: {
    height: BLUR_SIZE,
    left: 0,
    position: 'absolute',
    right: 0,
    top: -BLUR_SIZE
  },
  container: {
    flex: 1
  },
  headerContainer: {
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 9999999999
  },
  scrollView: {
    flex: 1,
    overflow: 'hidden'
  }
})
