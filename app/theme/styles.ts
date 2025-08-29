import { type TextStyle, type ViewStyle } from 'react-native/types'

export const FLEX1: ViewStyle = { flex: 1 }
export const ROW: ViewStyle = { flexDirection: 'row' }
export const COLUMN: ViewStyle = { flexDirection: 'column' }
export const SPACEBTW: ViewStyle = { justifyContent: 'space-between' }
export const CENTER: ViewStyle = { alignItems: 'center' }
export const JCENTER: ViewStyle = { justifyContent: 'center' }
export const TCENTER: TextStyle = { textAlign: 'center' }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SCENTER: any = { alignSelf: 'center' }
export const BCENTER: ViewStyle = { alignContent: 'center' }
export const FLEXSTART: ViewStyle = { justifyContent: 'flex-start' }
export const FLEXEND: ViewStyle = { justifyContent: 'flex-end' }
export const FLEXENDROW: ViewStyle = { flexDirection: 'row', justifyContent: 'flex-end' }
export const FLEXENDCENTER: ViewStyle = { justifyContent: 'flex-end', alignItems: 'center' }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const FULL_WIDTH: any = { width: '100%' }
export const ALINGSELF_START: ViewStyle = { alignSelf: 'flex-start' }
export const ALINGSELF_END: ViewStyle = { alignSelf: 'flex-end' }
export const Z_INDEX: ViewStyle = { zIndex: 1 }
export type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900'
export const FontW400: TextStyle = { fontWeight: '400' }
export const FontW700: TextStyle = { fontWeight: '700' }
export const ML20: ViewStyle = { marginLeft: 20 }
export const FLEXGROW1: ViewStyle = { flexGrow: 1 }
export const UNDERLINE: TextStyle = { textDecorationLine: 'underline' }
export const FLEXWRAP: ViewStyle = { flexWrap: 'wrap' }
