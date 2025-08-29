import { type ApiErrorResponse } from 'apisauce'
import { type ResponseStatus } from 'app/services/api'

export interface CommonState {
  apiError?     : ApiErrorResponse<ResponseStatus>
  currentRoute? : string
}
