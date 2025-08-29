import type i18n from 'i18n-js'
import { isEqual } from 'lodash'
import React from 'react'
import { type TextProps as RNTextProps, type StyleProp, type TextStyle } from 'react-native'
import Animated, { type AnimateProps } from 'react-native-reanimated'
import { connect } from 'react-redux'
import { ParseText } from 'app/components/ParseText'
import { translate, type TxKeyPath } from '../i18n'
import { colors, typography } from '../theme'
import { colorsPalette } from '@/theme/colorsPalette'

export type Sizes = keyof typeof $sizeStyle
export type Weights = keyof typeof typography.primary
type Presets = keyof typeof $presets

export interface TextProps extends AnimateProps<RNTextProps> {
  /**
   * Text which is looked up via i18n.
   */
  tx?: TxKeyPath
  /**
   * The text to display if not using `tx` or nested components.
   */
  text?: string
  /**
   * Optional options to pass to i18n. Useful for interpolation
   * as well as explicitly setting locale or translation fallbacks.
   */
  txOptions?: i18n.TranslateOptions
  /**
   * An optional style override useful for padding & margin.
   */
  style?: StyleProp<TextStyle>
  /**
   * One of the different types of text presets.
   */
  preset?: Presets
  /**
   * Text weight modifier.
   */
  weight?: Weights
  /**
   * Text size modifier.
   */
  size?: Sizes
  /**
   * Children components.
   */
  children?: React.ReactNode

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  args?: any

  parseTags?: boolean
}

/**
 * For your text displaying needs.
 * This component is a HOC over the built-in React Native one.
 *
 * - [Documentation and Examples](https://github.com/infinitered/ignite/blob/master/docs/Components-Text.md)
 */
function Text(props: TextProps) {
  const {
    weight,
    size,
    tx,
    txOptions,
    text,
    children,
    style: $styleOverride,
    args = [],
    parseTags = false,
    ...rest
  } = props

  const preset = $presets?.[props.preset!] ? props.preset : 'default'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const $styles = [$presets[preset!], $fontWeightStyles[weight!], $sizeStyle[size!], $styleOverride] as any
  const i18nText = tx && translate(tx, args)
  let content = text ?? i18nText ?? children

  if (typeof content === 'string') {
    if (parseTags) {
      content = ParseText(content, $styles)
    }
  }

  return (
    <Animated.Text maxFontSizeMultiplier={1} {...rest} style={$styles} selectable={true}>
      {content}
    </Animated.Text>
  )
}

type SizeType = Record<string, TextStyle>

export const $sizeStyle: SizeType = {
  xxxl: { fontSize: 44, lineHeight: 48 },

  xxl: { fontSize: 36, lineHeight: 44 },
  xsml: { fontSize: 32, lineHeight: 40 },
  semixl: { fontSize: 28, lineHeight: 40 },
  xl: { fontSize: 24, lineHeight: 34 },
  lg: { fontSize: 20, lineHeight: 32 },
  md: { fontSize: 18, lineHeight: 26 },
  sm: { fontSize: 16, lineHeight: 24 },
  xs: { fontSize: 14, lineHeight: 21 },
  xxs: { fontSize: 12, lineHeight: 18 },
  xxxs: { fontSize: 10 }
}

const $fontWeightStyles = Object.entries(typography.primary).reduce(
  (acc, [weight, fontFamily]) => ({ ...acc, [weight]: { fontFamily } }),
  {}
) as Record<Weights, TextStyle>

const $baseStyle: StyleProp<TextStyle> = [$sizeStyle.sm, $fontWeightStyles.normal, { color: colors.text }]

const $presets = {
  default: $baseStyle,

  bold: [$baseStyle] as StyleProp<TextStyle>,
  heading: [$baseStyle, $sizeStyle.xxl] as StyleProp<TextStyle>,
  semiHeading: [$baseStyle, $sizeStyle.xl,] as StyleProp<TextStyle>,
  subheading: [$baseStyle, $sizeStyle.lg, ,] as StyleProp<TextStyle>,
  formLabel: [$baseStyle, $fontWeightStyles.normal,] as StyleProp<TextStyle>,
  formHelper: [$baseStyle, $sizeStyle.sm, $fontWeightStyles.normal] as StyleProp<TextStyle>,
  label: [$sizeStyle.sm,],
  dialogTitle: [$sizeStyle.md],
  dialogMsg: [$sizeStyle.xs],
  widgetTitle: [$sizeStyle.lg],
  foodMenuTitle: [
    $sizeStyle.semixl,
    { color: colorsPalette.white, lineHeight: null }
  ],
  postCardText: [$baseStyle, $sizeStyle.xs, { fontWeight: '400', lineHeight: 15 }],
  placeholder: [{
    color: colors.textDim, fontSize: 14
  }],
  link: [$baseStyle, $sizeStyle.xs, { textDecorationLine: 'underline' }]
}

const mapStateToProps = (state) => ({
  language: state?.language?.selected
})

const ConnectedText = connect(mapStateToProps, undefined)(Text)
const memoized = React.memo(ConnectedText, (prev, next) => isEqual(prev, next))

export { memoized as Text }
