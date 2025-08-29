/* eslint-disable @typescript-eslint/dot-notation */
import { create, type ApisauceInstance } from 'apisauce'
import { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { loadString } from 'app/utils/storage'
import Config from '../../config'
import { getBaseHeaderConfig } from './api.base'
import { SERVICES } from './api.services'
import type { ApiConfig, CheckOtpResponse } from './api.types'
import DeviceInfo from 'react-native-device-info'
import { Platform } from 'react-native'
import base64 from 'react-native-base64'

export const DEFAULT_API_CONFIG: ApiConfig = {
  url     : Config.API_URL,
  timeout : 60000
}

export class Api {
  apisauce : ApisauceInstance
  config   : ApiConfig

  token?        : string = undefined
  refreshToken? : string = undefined
  userId?       : string = undefined
  inRefresProcess = false

  setGlobalToken = () => {
    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    ;(global as any).token = {
      token     : this.token,
      longToken : this.refreshToken
    } as CheckOtpResponse['return']
  }

  setToken = (token: string) => {
    this.token = token
    this.setGlobalToken()
  }

  setUserId = (userId: string) => {
    this.userId = userId
  }

  setRefreshToken = (token: string) => {
    this.refreshToken = token
    this.setGlobalToken()
  }

  getResfreshToken = () => this.refreshToken

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  requestInterceptor = (config: InternalAxiosRequestConfig<any>) => {
    if (config.data?.requestHeader === undefined) {
      config.data = {
      ...config.data,
      // requestHeader: getBaseHeaderConfig()
    }
    }
    

    if ((config.method ?? 'get').toLowerCase() === 'get') {
      // For GET, axios uses params, not data. Avoid clearing headers; just remove data if present.
      delete config.data
    }


    return config
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  responseInterceptor = (config: any) => config

  // eslint-disable-next-line no-return-await
  responseErrorInterceptor = async (error: AxiosError<unknown>) => await Promise.reject(error)

  /**
   * Set up our API instance. Keep this lightweight!
   */
  constructor(config: ApiConfig = DEFAULT_API_CONFIG) {


    this.config = config
    this.apisauce = create({
      baseURL : this.config.url,
      timeout : this.config.timeout,
      headers : {
        Accept: 'application/json',
        "Content-Type": "application/json",
      }
    })
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    this.apisauce.axiosInstance.interceptors.request.use(this.requestInterceptor)
    this.apisauce.axiosInstance.interceptors.response.use(this.responseInterceptor, this.responseErrorInterceptor)
  }
}

// Singleton instance of the API for convenience
export const api = new Api()
