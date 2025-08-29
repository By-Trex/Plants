import React from 'react'
import { $sizeStyle, Text } from 'app/components'
import { type TextStyle } from 'react-native'

const fontSizeKeys = Object.keys($sizeStyle).reduce((acc, key) => {
  const _key = `font_${key.toLowerCase()}`

  return { ...acc, [_key]: $sizeStyle[key] }
}, {})

const htmlTags: Record<string, TextStyle> = {
  b: { fontWeight: '700' },
  semiBold: { fontWeight: '600' },
  u: { textDecorationLine: 'underline' },
  red: { color: 'red' },
  ...fontSizeKeys,
  default: {}
}

export const ParseText = (text: string, currentStyle: TextStyle | TextStyle[]) => {
  const parts = text.split(/<(\w+)>([^<]+)<\/\w+>/)
  const components = []

  for (let i = 0; i < parts.length; i += 3) {
    const [plainText, tag, content] = parts.slice(i, i + 3)
    const style: TextStyle = (tag && (htmlTags[tag] ?? htmlTags.default)) as TextStyle

    if (plainText) {
      components.push(
        <Text key={`${i}_plain`} style={[currentStyle, htmlTags.default]}>
          {plainText}
        </Text>
      )
    }

    if (content) {
      components.push(
        <Text key={`${i}_content`} style={[currentStyle, style]}>
          {content}
        </Text>
      )
    }
  }

  return components
}
