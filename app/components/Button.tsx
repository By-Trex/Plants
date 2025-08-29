import { debounce } from 'lodash'
import React, { type ComponentType } from 'react'
import {
  ImageBackground,
  Pressable,
  type GestureResponderEvent,
  type ImageStyle,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type TextStyle,
  type ViewStyle
} from 'react-native'
import { colors, spacing, typography } from '../theme'
import { Icon } from './Icon'
import { Text, type TextProps } from './Text'
import { useModal } from './modal/Modal.context'
import { colorsPalette } from '@/theme/colorsPalette'

type Presets = keyof typeof $viewPresets

export interface ButtonAccessoryProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  style: StyleProp<any>
  pressableState: PressableStateCallbackType
}

export interface ButtonProps extends PressableProps {
  /**
   * Text which is looked up via i18n.
   */
  tx?: TextProps['tx']
  /**
   * The text to display if not using `tx` or nested components.
   */
  text?: TextProps['text']
  /**
   * Optional options to pass to i18n. Useful for interpolation
   * as well as explicitly setting locale or translation fallbacks.
   */
  txOptions?: TextProps['txOptions']
  /**
   * An optional style override useful for padding & margin.
   */
  style?: StyleProp<ViewStyle>
  /**
   * An optional style override for the "pressed" state.
   */
  pressedStyle?: StyleProp<ViewStyle>
  /**
   * An optional style override for the button text.
   */
  textStyle?: StyleProp<TextStyle>
  /**
   * An optional style override for the button text when in the "pressed" state.
   */
  pressedTextStyle?: StyleProp<TextStyle>
  /**
   * One of the different types of button presets.
   */
  preset?: Presets
  /**
   * An optional component to render on the right side of the text.
   * Example: `RightAccessory={(props) => <View {...props} />}`
   */
  RightAccessory?: ComponentType<ButtonAccessoryProps>
  /**
   * An optional component to render on the left side of the text.
   * Example: `LeftAccessory={(props) => <View {...props} />}`
   */
  LeftAccessory?: ComponentType<ButtonAccessoryProps>
  /**
   * Children components.
   */
  children?: React.ReactNode
  /**
   * textPreset prop.
   */
  textPreset?: TextProps['preset']
}

/**
 * A component that allows users to take actions and make choices.
 * Wraps the Text component with a Pressable component.
 *
 * - [Documentation and Examples](https://github.com/infinitered/ignite/blob/master/docs/Components-Button.md)
 */
export function Button(props: ButtonProps) {
  const {
    tx,
    text,
    txOptions,
    style: $viewStyleOverride,
    pressedStyle: $pressedViewStyleOverride,
    textStyle: $textStyleOverride,
    pressedTextStyle: $pressedTextStyleOverride,
    children,
    RightAccessory,
    LeftAccessory,
    textPreset,
    ...rest
  } = props

  const preset = $viewPresets[props.preset as string] ? props.preset : 'default'
  const { openModal, closeModal } = useModal()

  function $viewStyle({ pressed }) {
    return [
      $viewPresets[preset as string],
      !!pressed && [$pressedViewPresets[preset as string], $pressedViewStyleOverride],
      $viewStyleOverride
    ]
  }

  function $textStyle({ pressed }) {
    return [
      $textPresets[preset as string],
      $textStyleOverride,
      !!pressed && [$pressedTextPresets[preset as string], $pressedTextStyleOverride]
    ]
  }

  const handlePress = debounce(async (event: GestureResponderEvent) => {
    const knownLabel = (props.tx ?? props.text ?? '')

    // if (!['common.error_button'].includes(knownLabel)) {
    //   await crashlytics().setAttribute('known_last_pressed_action_label', (props.tx ?? props.text ?? ''))
    // }

    props.onPress?.(event)
  }, 10)

  return (
    <Pressable
      accessibilityRole="button"
      style={$viewStyle}
      {...rest}
      onPress={
        handlePress ??
        (() => {
          openModal({
            content: (
              // <ImageBackground source={require('../assets/moch/cok_yakinda2.png')} style={$buttonBack}>
              <Button onPress={closeModal} preset="none">
                <Icon color={colors.palette.neutral900} icon="close" size={25} style={$iconStyleBack} />
              </Button>
              // </ImageBackground>
            )
          })
        })
      }
    >
      {(state) => (
        <>
          {!!LeftAccessory && <LeftAccessory pressableState={state} style={$leftAccessoryStyle} />}

          {(tx ?? text) && (
            <Text preset={textPreset} style={$textStyle(state)} text={text} tx={tx} txOptions={txOptions} />
          )}
          {children}

          {!!RightAccessory && <RightAccessory pressableState={state} style={$rightAccessoryStyle} />}
        </>
      )}
    </Pressable>
  )
}

const $baseViewStyle: ViewStyle = {
  minHeight: 56,
  borderRadius: 4,
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'row',
  paddingVertical: spacing.sm,
  paddingHorizontal: spacing.sm,
  overflow: 'hidden'
}

export const $baseTextStyle: TextStyle = {
  fontSize: 16,
  lineHeight: 20,
  fontFamily: typography.primary.normal,
  textAlign: 'center',
  flexShrink: 1,
  flexGrow: 0,
  zIndex: 2,
  color: colors.palette.white,
  fontWeight: "600"
}

const $rightAccessoryStyle: ViewStyle = { marginStart: spacing.xs, zIndex: 1 }
const $leftAccessoryStyle: ViewStyle = { marginEnd: spacing.xs, zIndex: 1 }

const $viewPresets = {
  default: [
    $baseViewStyle,
    {
      backgroundColor: colorsPalette.buttonGreen,
      marginTop: spacing.sm,
      borderRadius: spacing.sm,
    }
  ] as StyleProp<ViewStyle>,

  reversed: [$baseViewStyle, { backgroundColor: colors.palette.neutral800 }] as StyleProp<ViewStyle>,
  link: [$baseViewStyle] as StyleProp<ViewStyle>,
  row: { flexDirection: 'row', alignItems: 'center' },
  ghost: [
    $baseViewStyle,
    {
      backgroundColor: colors.transparent,
      minHeight: 43,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.palette.neutral_04
    }
  ],
  disabled: [
    $baseViewStyle,
    {
      backgroundColor: `${colors.palette.secondary600}66`,
      marginTop: spacing.sm,
      borderRadius: spacing.sm
    }
  ] as StyleProp<ViewStyle>,

  none: {}
}

const $textPresets: Record<Presets, StyleProp<TextStyle>> = {
  default: $baseTextStyle,
  disabled: $baseTextStyle,
  reversed: [$baseTextStyle, { color: colors.palette.neutral100 }],
  link: [$baseTextStyle, { color: colors.link, fontWeight: '500', fontSize: 14 }],
  ghost: [$baseTextStyle, { color: colors.palette.secondary200, fontFamily: typography.primary.normal }],
  row: [],
  none: []
}

const $pressedViewPresets: Record<Presets, StyleProp<ViewStyle>> = {
  default: { backgroundColor: colors.palette.neutral200 },
  disabled: { backgroundColor: colors.palette.neutral200 },
  reversed: { backgroundColor: colors.palette.neutral700 },
  link: { backgroundColor: colors.transparent },
  row: { backgroundColor: colors.transparent },
  ghost: { backgroundColor: colors.transparent },
  none: {}
}

const $pressedTextPresets: Record<Presets, StyleProp<TextStyle>> = {
  default: { opacity: 0.9 },
  disabled: { opacity: 0.9 },
  reversed: { opacity: 0.9 },
  link: { opacity: 0.9 },
  row: { opacity: 0.9 },
  ghost: { opacity: 0.9 },
  none: {}
}

const $buttonBack: ImageStyle = {
  width: '100%',
  height: 250
}

const $iconStyleBack: ImageStyle = {
  position: 'absolute',
  right: spacing.sm,
  top: spacing.sm
}
