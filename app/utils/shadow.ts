// eslint-disable-next-line react-native/split-platform-components
import { type ShadowStyleIOS, type ViewStyle } from 'react-native'

type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc['length']]>

type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>

type Elevation = IntRange<1, 25>

type Shadow = ShadowStyleIOS & Pick<ViewStyle, 'elevation'>

const androidDepth = {
  penumbra: [
    '0px 1px 1px 0px',
    '0px 2px 2px 0px',
    '0px 3px 4px 0px',
    '0px 4px 5px 0px',
    '0px 5px 8px 0px',
    '0px 6px 10px 0px',
    '0px 7px 10px 1px',
    '0px 8px 10px 1px',
    '0px 9px 12px 1px',
    '0px 10px 14px 1px',
    '0px 11px 15px 1px',
    '0px 12px 17px 2px',
    '0px 13px 19px 2px',
    '0px 14px 21px 2px',
    '0px 15px 22px 2px',
    '0px 16px 24px 2px',
    '0px 17px 26px 2px',
    '0px 18px 28px 2px',
    '0px 19px 29px 2px',
    '0px 20px 31px 3px',
    '0px 21px 33px 3px',
    '0px 22px 35px 3px',
    '0px 23px 36px 3px',
    '0px 24px 38px 3px'
  ]
}

// eslint-disable-next-line max-params
const interpolate = (i: number, a: number, b: number, a2: number, b2: number) => {
  const result = ((i - a) * (b2 - a2)) / (b - a) + a2

  return parseFloat(result.toFixed(2))
}

const parseShadow = (raw: string) => {
  const values = raw.split(' ').map((val) => +val.replace('px', ''))

  return {
    x      : values[0],
    y      : values[1],
    blur   : values[2],
    spread : values[3] // unused
  }
}

const shadow = (elevation: Elevation): Shadow => {
  const s = parseShadow(androidDepth.penumbra[elevation - 1])
  const y = s.y === 1 ? 1 : Math.floor(s.y * 0.5)

  return {
    shadowColor  : '#000',
    shadowOffset : {
      width  : 0,
      height : y
    },
    shadowRadius  : interpolate(s.blur, 1, 38, 1, 16),
    shadowOpacity : interpolate(elevation - 1, 1, 24, 0.2, 0.6),
    elevation
  }
}

export { shadow }
