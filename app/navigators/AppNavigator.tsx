import { NavigationContainer, NavigatorScreenParams } from "@react-navigation/native"
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack"
import * as Screens from "@/screens"
import Config from "../config"
import { navigationRef, useBackButtonHandler } from "./navigationUtilities"
import { useAppTheme, useThemeProvider } from "@/utils/useAppTheme"
import { ComponentProps, useEffect } from "react"
import ModalProvider from "../components/modal/Modal.context"
import ErrorApiHandler from "@/screens/ErrorScreen/ErrorApiHandler"
import { loadString } from "@/utils/storage"
import { HomeTabParamList, HomeTabNavigator } from "./HomeTabNavigator"
import GetStarted from "@/screens/Caraousel/GetStarted"

export type AppStackParamList = {
  HomeTab: NavigatorScreenParams<HomeTabParamList>
}

const exitRoutes = Config.exitRoutes

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>

const Stack = createNativeStackNavigator<AppStackParamList>()

const AppStack = () => {
  const {
    theme: { colors },
  } = useAppTheme()

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,

      }}
      initialRouteName="GetStarted"
    >
      <>
        <Stack.Screen component={GetStarted} name="GetStarted" />
        <Stack.Screen
          name="HomeTab"
          options={{ gestureEnabled: false }}
        >
          {(props) => <HomeTabNavigator {...props} />}
        </Stack.Screen>
      </>
    </Stack.Navigator >
  )
}

export interface NavigationProps
  extends Partial<ComponentProps<typeof NavigationContainer<AppStackParamList>>> { }

export const AppNavigator = (props: NavigationProps) => {
  const { themeScheme, navigationTheme, setThemeContextOverride, ThemeProvider } =
    useThemeProvider()

  useBackButtonHandler((routeName) => exitRoutes.includes(routeName))

  return (
    <ThemeProvider value={{ themeScheme, setThemeContextOverride }}>
      <NavigationContainer ref={navigationRef} theme={navigationTheme} {...props}>
        <ModalProvider>
          <ErrorApiHandler>
            <Screens.ErrorBoundary catchErrors={Config.catchErrors}>
              <AppStack />
            </Screens.ErrorBoundary>
          </ErrorApiHandler>
        </ModalProvider>
      </NavigationContainer>
    </ThemeProvider>
  )
}
