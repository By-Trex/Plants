/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-interface */

export const PROFILE_TAG = '000000'

export interface BaseRequest {
  requestHeader?: RequestHeader
}

export type ResponseStatusTypes = 'SUCCESS' | 'FAILURE'

export interface ErrorMessage {
  code        : string
  description : string
}

export interface ResponseStatus {
  status   : ResponseStatusTypes
  message? : ErrorMessage & string
}

export interface BaseResponse<T> extends ResponseStatus {
  requestId : string
  products:T,
  data      : {
    data:T
  }
}

export interface RequestHeader {
  clientTransactionId : string
  extraParameters     : any
}

export interface ApiConfig {
  url: string
  timeout: number
}


export interface GetCategoriesRequest {
  image:any
  title:string
  
}

export interface GetCategoriesResponse {
  
}

export interface GetQuestionsRequest {

  image_uri:string
  title:string
  
}

export interface GetQuestionslResponse {

}



