import { type PayloadAction } from '@reduxjs/toolkit'
import { COMMON_ACTIONS } from '../actions/common'
import { type CommonState } from '../state/api'

const initialState: CommonState = {
  apiError     : undefined,
  currentRoute : undefined
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function commonReducer(state = initialState, action: PayloadAction<any>): CommonState {
  switch (action.type) {
    case COMMON_ACTIONS.SET_API_ERROR:
      return {
        ...state,
        apiError: typeof action.payload === 'object' ? JSON.parse(JSON.stringify(action.payload)) : action.payload
      }
    case COMMON_ACTIONS.SET_CURRENT_ROUTE:
      return {
        ...state,
        currentRoute: action.payload
      }

    default:
      return state
  }
}
