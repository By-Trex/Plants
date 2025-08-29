import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { commonReducer } from './reducers/common'

const rootReducer = combineReducers({
  common   : commonReducer,
})

export const store = configureStore({
  reducer    : rootReducer,
  middleware : (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck    : false,
      serializableCheck : false
    })
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
