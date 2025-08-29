import { BottomTabScreenProps, createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { CompositeScreenProps } from "@react-navigation/native"
import { TextStyle, View, ViewStyle } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Icon, Text } from "../components"
import { translate } from "@/i18n"
import { spacing, type ThemedStyle } from "@/theme"
import { AppStackParamList, AppStackScreenProps } from "./AppNavigator"
import { useAppTheme } from "@/utils/useAppTheme"

import { colorsPalette } from "@/theme/colorsPalette"
import Home from "@/screens/Home/Home"

export type HomeTabParamList = {

  Home: undefined


}

/**
 * Helper for automatically generating navigation prop types for each route.
 *
 * More info: https://reactnavigation.org/docs/typescript/#organizing-types
 */
export type DemoTabScreenProps<T extends keyof HomeTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<HomeTabParamList, T>,
  AppStackScreenProps<keyof AppStackParamList>
>

const Tab = createBottomTabNavigator<HomeTabParamList>()

/**
 * This is the main navigator for the demo screens with a bottom tab bar.
 * Each tab is a stack navigator with its own set of screens.
 *
 * More info: https://reactnavigation.org/docs/bottom-tab-navigator/
 * @returns {JSX.Element} The rendered `DemoNavigator`.
 */
export function HomeTabNavigator() {
  const { bottom } = useSafeAreaInsets()
  const {
    themed,
    theme: { colors },
  } = useAppTheme()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: themed([$tabBar, { height: bottom + 70 }]),
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.text,
        tabBarLabelStyle: themed($tabBarLabel),
        tabBarItemStyle: themed($tabBarItem),
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon icon="bar1" color={focused ? colorsPalette.buttonGreen : colors.tintInactive} size={35} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                $tabBarLabel({ colors }),
                { color: focused ? colorsPalette.buttonGreen : colorsPalette.labelGray },
              ]}
              text={translate("common:home")}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Diagnose"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon icon="bar2" color={focused ? colorsPalette.buttonGreen : colors.tintInactive} size={35} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                $tabBarLabel({ colors }),
                { color: focused ? colorsPalette.buttonGreen : colorsPalette.labelGray },
              ]}
              text={translate("common:diagnose")}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Qr"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ width: spacing.xxxl, height: spacing.xxxl, borderRadius: spacing.xl, borderWidth: 4, borderColor: colorsPalette.lightGreen, backgroundColor: colorsPalette.buttonGreen, justifyContent: "center", alignItems: "center", top: -spacing.md }}>
              <Icon icon="bar3" color={colors.tintInactive} size={35} />
            </View>
          ),
          tabBarLabel: ''
        }}
      />
      <Tab.Screen
        name="Garden"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon icon="bar4" color={focused ? colorsPalette.buttonGreen : colors.tintInactive} size={35} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                $tabBarLabel({ colors }),
                { color: focused ? colorsPalette.buttonGreen : colorsPalette.labelGray },
              ]}
              text={translate("common:garden")}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon icon="bar5" color={focused ? colorsPalette.buttonGreen : colors.tintInactive} size={35} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                $tabBarLabel({ colors }),
                { color: focused ? colorsPalette.buttonGreen : colorsPalette.labelGray },
              ]}
              text={translate("common:profile")}
            />
          ),
        }}
      />
    </Tab.Navigator>
  )
}

const $tabBar: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
  borderTopColor: colors.transparent,
})

const $tabBarItem: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  paddingTop: spacing.md,
})

const $tabBarLabel: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  fontSize: 10,
  lineHeight: 30,
  fontWeight: "400",
  color: colorsPalette.labelGray
})
