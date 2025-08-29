import {
  Image,
  ImageStyle,
  StyleProp,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewProps,
  ViewStyle,
} from "react-native"
import { useAppTheme } from "@/utils/useAppTheme"

export type IconTypes = keyof typeof iconRegistry

type BaseIconProps = {
  /**
   * The name of the icon
   */
  icon: IconTypes

  /**
   * An optional tint color for the icon
   */
  color?: string

  /**
   * An optional size for the icon. If not provided, the icon will be sized to the icon's resolution.
   */
  size?: number

  /**
   * Style overrides for the icon image
   */
  style?: StyleProp<ImageStyle>

  /**
   * Style overrides for the icon container
   */
  containerStyle?: StyleProp<ViewStyle>
}

type PressableIconProps = Omit<TouchableOpacityProps, "style"> & BaseIconProps
type IconProps = Omit<ViewProps, "style"> & BaseIconProps

/**
 * A component to render a registered icon.
 * It is wrapped in a <TouchableOpacity />
 * @see [Documentation and Examples]{@link https://docs.infinite.red/ignite-cli/boilerplate/app/components/Icon/}
 * @param {PressableIconProps} props - The props for the `PressableIcon` component.
 * @returns {JSX.Element} The rendered `PressableIcon` component.
 */
export function PressableIcon(props: PressableIconProps) {
  const {
    icon,
    color,
    size,
    style: $imageStyleOverride,
    containerStyle: $containerStyleOverride,
    ...pressableProps
  } = props

  const { theme } = useAppTheme()

  const $imageStyle: StyleProp<ImageStyle> = [
    $imageStyleBase,
    { tintColor: color ?? theme.colors.text },
    size !== undefined && { width: size, height: size },
    $imageStyleOverride,
  ]

  return (
    <TouchableOpacity {...pressableProps} style={$containerStyleOverride}>
      <Image style={$imageStyle} source={iconRegistry[icon]} />
    </TouchableOpacity>
  )
}

/**
 * A component to render a registered icon.
 * It is wrapped in a <View />, use `PressableIcon` if you want to react to input
 * @see [Documentation and Examples]{@link https://docs.infinite.red/ignite-cli/boilerplate/app/components/Icon/}
 * @param {IconProps} props - The props for the `Icon` component.
 * @returns {JSX.Element} The rendered `Icon` component.
 */
export function Icon(props: IconProps) {
  const {
    icon,
    color,
    size,
    style: $imageStyleOverride,
    containerStyle: $containerStyleOverride,
    ...viewProps
  } = props

  const { theme } = useAppTheme()

  const $imageStyle: StyleProp<ImageStyle> = [
    $imageStyleBase,
    { tintColor: color ?? theme.colors.text },
    size !== undefined && { width: size, height: size },
    $imageStyleOverride,
  ]

  return (
    <View {...viewProps} style={$containerStyleOverride}>
      <Image style={$imageStyle} source={iconRegistry[icon]} />
    </View>
  )
}

export const iconRegistry = {
  back: require("../../assets/icons/back.png"),
  bell: require("../../assets/icons/bell.png"),
  caretLeft: require("../../assets/icons/caretLeft.png"),
  caretRight: require("../../assets/icons/caretRight.png"),
  check: require("../../assets/icons/check.png"),
  clap: require("../../assets/icons/demo/clap.png"),
  community: require("../../assets/icons/demo/community.png"),
  components: require("../../assets/icons/demo/components.png"),
  debug: require("../../assets/icons/demo/debug.png"),
  github: require("../../assets/icons/demo/github.png"),
  heart: require("../../assets/icons/demo/heart.png"),
  hidden: require("../../assets/icons/hidden.png"),
  ladybug: require("../../assets/icons/ladybug.png"),
  lock: require("../../assets/icons/lock.png"),
  menu: require("../../assets/icons/menu.png"),
  more: require("../../assets/icons/more.png"),
  pin: require("../../assets/icons/demo/pin.png"),
  podcast: require("../../assets/icons/demo/podcast.png"),
  settings: require("../../assets/icons/settings.png"),
  slack: require("../../assets/icons/demo/slack.png"),
  view: require("../../assets/icons/view.png"),
  x: require("../../assets/icons/x.png"),
  alerti: require("../../assets/images/alerti.png"),
  a1: require("../../assets/icons/1.png"),
  a2: require("../../assets/icons/2.png"),
  a3: require("../../assets/icons/3.png"),
  a4: require("../../assets/icons/4.png"),
  a5: require("../../assets/icons/5.png"),
  a6: require("../../assets/icons/6.png"),
  a7: require("../../assets/icons/7.png"),
  a8: require("../../assets/icons/8.png"),
  a9: require("../../assets/icons/9.png"),
  a10: require("../../assets/icons/10.png"),
  a11: require("../../assets/icons/11.png"),
  a12: require("../../assets/icons/12.png"),
  a13: require("../../assets/icons/13.png"),
  a14: require("../../assets/icons/14.png"),
  a15: require("../../assets/icons/15.png"),
  a16: require("../../assets/icons/16.png"),
  a17: require("../../assets/icons/17.png"),
  a18: require("../../assets/icons/18.png"),
  a19: require("../../assets/icons/19.png"),
  a20: require("../../assets/icons/20.png"),
  a21: require("../../assets/icons/21.png"),
  a22: require("../../assets/icons/22.png"),
  a23: require("../../assets/icons/23.png"),
  a24: require("../../assets/icons/24.png"),
  a25: require("../../assets/icons/25.png"),
  a26: require("../../assets/icons/26.png"),
  a27: require("../../assets/icons/27.png"),
  a28: require("../../assets/icons/28.png"),
  a29: require("../../assets/icons/29.png"),
  a30: require("../../assets/icons/30.png"),
  a31: require("../../assets/icons/31.png"),
  a32: require("../../assets/icons/32.png"),
  a33: require("../../assets/icons/33.png"),
  a40: require("../../assets/icons/40.png"),

  camera: require('../../assets/icons/camera.png'),
  gallery: require('../../assets/icons/gallery.png'),


  message: require('../../assets/icons/message.png'),
  pay1: require('../../assets/icons/b1.png'),
  pay2: require('../../assets/icons/b2.png'),
  bar1: require('../../assets/icons/bar1.png'),
  bar2: require('../../assets/icons/bar2.png'),
  bar3: require('../../assets/icons/bar3.png'),
  bar4: require('../../assets/icons/bar4.png'),
  bar5: require('../../assets/icons/bar5.png'),










}

const $imageStyleBase: ImageStyle = {
  resizeMode: "contain",
}
