import React, { type ErrorInfo } from 'react'
import { ScrollView, type TextStyle, View, type ViewStyle } from 'react-native'
import { Button, Icon, Screen, Text } from '../../components'
import { colors, spacing } from '../../theme'

export interface ErrorDetailsProps {
  error: Error
  errorInfo: ErrorInfo
  onReset: () => void
}

export function ErrorDetails(props: ErrorDetailsProps) {
  return (
    <Screen
      contentContainerStyle={$contentContainer}
      preset="fixed"
      safeAreaEdges={['top', 'bottom']}
    >
      <View style={$topSection}>
        <Icon icon="ladybug" size={64} />
        <Text preset="subheading" style={$heading} text="asdasdasd" />
        <Text text="ajksdnjkasdsjkas" />
      </View>

      <ScrollView contentContainerStyle={$errorSectionContentContainer} style={$errorSection}>
        <Text style={$errorContent} text={`${props.error}`.trim()} weight="bold" />
        <Text
          selectable
          style={$errorBacktrace}
          text={`${props.errorInfo.componentStack}`.trim()}
        />
      </ScrollView>

      <Button onPress={props.onReset} preset="reversed" style={$resetButton} text="asdasdad" />
    </Screen>
  )
}

const $contentContainer: ViewStyle = {
  alignItems: 'center',
  paddingHorizontal: spacing.lg,
  paddingTop: spacing.xl,
  flex: 1,
}

const $topSection: ViewStyle = {
  flex: 1,
  alignItems: 'center',
}

const $heading: TextStyle = {
  color: colors.error,
  marginBottom: spacing.md,
}

const $errorSection: ViewStyle = {
  flex: 2,
  backgroundColor: colors.separator,
  marginVertical: spacing.md,
  borderRadius: 6,
}

const $errorSectionContentContainer: ViewStyle = {
  padding: spacing.md,
}

const $errorContent: TextStyle = {
  color: colors.error,
}

const $errorBacktrace: TextStyle = {
  marginTop: spacing.md,
  color: colors.textDim,
}

const $resetButton: ViewStyle = {
  backgroundColor: colors.error,
  paddingHorizontal: spacing.xxl,
}
