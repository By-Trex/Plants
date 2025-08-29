import { createAction } from '@reduxjs/toolkit'
import { type CommonState } from '../state/api'

export const COMMON_ACTIONS = {
  SET_API_ERROR     : '@@COMMON/SET_API_ERROR',
  SET_CURRENT_ROUTE : '@@COMMON/SET_CURRENT_ROUTE'
}

export const setApiError = createAction<CommonState['apiError']>(COMMON_ACTIONS.SET_API_ERROR)

export const setCurrentRoute = createAction<CommonState['currentRoute']>(COMMON_ACTIONS.SET_CURRENT_ROUTE)
