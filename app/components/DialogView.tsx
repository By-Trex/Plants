import { type ReactElement } from 'react'
import React, {
  Image,
  View,
  type ImageSourcePropType,
  type TextStyle,
  type ViewStyle,
} from 'react-native'
import { colors, spacing } from 'app/theme'
import { CENTER, TCENTER } from 'app/theme/styles'
import { translate, type TxKeyPath } from '../i18n'
import { Button } from './Button'
import { Text } from './Text'
import { colorsPalette } from '@/theme/colorsPalette'

export enum DialogType {
  'error',
  'info',
  'success',
}

export interface DialogViewProps {
  messageType?: DialogType
  title?: string
  titleTx?: TxKeyPath
  message?: string
  messageTx?: TxKeyPath
  okBtnTitleTx?: TxKeyPath
  okBtnTitleText?: string
  showOkButton?: boolean
  onOkPressed?: () => void
  onCancelPressed?: () => void
  customImage?: ImageSourcePropType
  children?: ReactElement
}

export function DialogView(props: DialogViewProps) {
  const {
    title,
    titleTx,
    message,
    messageTx,
    okBtnTitleTx,
    okBtnTitleText,
    showOkButton,
    messageType,
    customImage,
    children,
  } = props

  const i18nText = titleTx && translate(titleTx)
  const titleContent = i18nText ?? title
  const i18nMsg = messageTx && translate(messageTx)
  const msgContent = i18nMsg ?? message
  const okBtnText = okBtnTitleTx && translate(okBtnTitleTx)
  const okBtnTitle = okBtnText ?? okBtnTitleText ?? 'Tamam'

  const imageSource =
    customImage ?? messageType === DialogType.success
      ? require('../../assets/images/successLogo.png')
      : require('../../assets/images/alerti.png')

  return (
    <View style={$dialogContainer}>
      {children ?? (
        <View style={CENTER}>
          <Image source={imageSource} style={{ marginTop: spacing.lg, width: 100, height: 100 }} />
          <View style={{ gap: spacing.xs, marginVertical: spacing.sm }}>
            {titleContent && <Text preset="dialogTitle" style={TCENTER} text={titleContent} />}
            <Text preset="dialogMsg" style={$alertMsg} text={msgContent} />
          </View>
        </View>
      )}

      {showOkButton && <Button onPress={props.onOkPressed} style={$okBtn} text={okBtnTitle} />}
      <Button
        onPress={() => {
          props.onCancelPressed?.()
        }}
        style={$closeBtn}
        text={okBtnTitle}
        textStyle={{ color: colors.palette.white }}
      />
    </View>
  )
}

const $dialogContainer: ViewStyle = {
  padding: spacing.lg,
}

const $okBtn: ViewStyle = {
  backgroundColor: colors.palette.white,
  flex: 1,
  height: 48,
}

const $closeBtn: ViewStyle = {
  backgroundColor: colorsPalette.buttonRed,
  flex: 1,
  height: 48,
}

const $alertMsg: TextStyle = {
  textAlign: 'center',
}
