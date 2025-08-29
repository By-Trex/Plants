/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useController, type Control, type UseControllerReturn } from 'react-hook-form'
import { type KeyboardTypeOptions } from 'react-native'
import { translate } from 'app/i18n'

const patternSchema = {
  required: {
    message : 'validate.required',
    value   : () => /^.+$/
  },
  number: {
    message : 'validate.number',
    value   : () => /^-?\d+$/
  },
  float: {
    message : 'validate.number',
    value   : () => /^-?\d+(\.\d+)?$/
  },
  string: {
    message : 'validate.string',
    value   : () => /^[A-Za-z\s]+$/
  },
  email: {
    message : 'validate.email',
    value   : () => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  },
  minLength: {
    message : 'validate.minLenght',
    value   : (min: number) => new RegExp(`^.{${min},}$`, 'g')
  },
  maxLength: {
    message : 'validate.maxLenght',
    value   : (max: number) => new RegExp(`^.{1,${max}}$`, 'g')
  },
  same: {
    message : 'validate.same',
    value   : (text: string) => new RegExp(`^${text}$`, 'g')
  }
} as const

type PatternType = typeof patternSchema
type PatternKeys = keyof PatternType

type PatternCheck =
  | {
      pattern : PatternKeys
      args?   : any[]
      exact?  : string
    }
  | PatternKeys

export const usePatterns = (input: any, patterns: PatternCheck[]) => {
  const errors = []

  patterns.forEach((pattern) => {
    const [ _pattern, _args, _exact ] =
      typeof pattern === 'string' ? [ pattern, [], undefined ] : [ pattern.pattern, pattern.args, pattern.exact ]

    const { value, message } = patternSchema[_pattern]
    let translated = translate(message)

    _args?.forEach((arg, index: number) => {
      translated = translated.replace(`{${index}}`, arg)
    })

    // @ts-expect-error
    const isValid = value(_exact ?? _args?.[0]).test(input)

    if (!isValid) {
      errors.push(translated)
    }
  })

  return {
    isValid      : errors.length === 0,
    errors,
    errorMessage : errors.length !== 0 ? errors?.[0] : undefined
  }
}

type FieldProps = Record<string, PatternCheck[]>
interface ErrorPattern {
  status? : 'error' | 'disabled' | ''
  helper? : string
}
type Extended = UseControllerReturn<any, string> & { error: ErrorPattern }

export const selectKeyboardByName = (name: string): KeyboardTypeOptions => {
  switch (name) {
    default:
      return 'default'
  }
}

export const selectKeyboardType = (pattern: PatternCheck[], name: string): KeyboardTypeOptions => {
  const selectedKeyboardByName = selectKeyboardByName(name)

  if (selectedKeyboardByName !== 'default') {
    return selectedKeyboardByName
  }

  for (const item of pattern) {
    switch (item) {
      case 'number':
        return 'number-pad'
      case 'float':
        return 'decimal-pad'
      case 'email':
        return 'email-address'
      default:
        break
    }
  }

  return 'default'
}

export const useMultipleController = (control: Control<any>, fields: FieldProps) => {
  const controllers: Record<keyof typeof fields, Extended> = {}

  Object.keys(fields).forEach((name) => {
    const controller = useController({
      name,
      control,
      rules: {
        validate: (value) => {
          const { errorMessage } = usePatterns(value, fields[name])

          return errorMessage
        }
      }
    })

    const error: ErrorPattern = {
      helper : controller?.fieldState?.error?.message ?? '',
      status : controller?.fieldState?.invalid && controller?.fieldState?.isTouched && 'error'
    }

    const keyboardType: KeyboardTypeOptions = selectKeyboardType(fields[name], name)

    const withKeyboard = {
      ...controller,
      field: {
        ...controller.field,
        keyboardType
      }
    }

    controllers[name] = { ...withKeyboard, error }
  })

  return controllers
}

export const makePascalCase = (s: string) =>
  s.replace(/(\w)(\w*)/g, function (g0, g1, g2) {
    return g1.toUpperCase() + g2.toLowerCase()
  })
