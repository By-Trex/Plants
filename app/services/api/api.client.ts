/* eslint-disable @typescript-eslint/no-confusing-void-expression */
/* eslint-disable no-return-await */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import {
  QueryClient,
  useInfiniteQuery,
  useQuery,
  type UseInfiniteQueryOptions,
  type UseQueryOptions,
} from '@tanstack/react-query'
import { type ApiErrorResponse } from 'apisauce'
import { HttpStatusCode, type Method } from 'axios'
// import { handleLogout } from 'app/navigators'
import { setApiError } from 'app/store/actions/common'
import { store } from 'app/store/store'
import { api } from './api'
import { handler } from './api.helper'
import { SERVICES } from './api.services'
import { type BaseResponse, type ResponseStatus } from './api.types'

interface ExtendedServiceType {
  url: string
  args: string[]
}

type ServiceType = ExtendedServiceType | string

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface UseQueryBaseHookProps<_T, U> {
  service: ServiceType
  queryKey?: string[]
  options?: Omit<UseQueryOptions<U>, 'queryFn' | 'queryKey'>
  method?: Method
}

type UseQueryHookProps<T, U> = T extends undefined
  ? UseQueryBaseHookProps<T, U> & {
      params?: T
    }
  : UseQueryBaseHookProps<T, U> & {
      params: T
    }

interface UseInfiniteQueryBaseHookProps<T, U> {
  service: ServiceType
  queryKey?: string[]
  options?: Omit<UseInfiniteQueryOptions<U>, 'queryFn' | 'queryKey' | 'getNextPageParam'>
  method?: Method
  pageParamName: keyof T
  // @ts-expect-error
  totalParamName: keyof U['data']
  itemsPerPage?: number
  initialPageIndex?: number
}

type UseInfiniteQueryHookProps<T, U> = T extends undefined
  ? UseInfiniteQueryBaseHookProps<T, U> & {
      params?: T
    }
  : UseInfiniteQueryBaseHookProps<T, U> & {
      params: T
    }

const allowedMethods = ['get','post','put','patch','delete','head','options'] as const

type AllowedMethod = typeof allowedMethods[number]

const isAllowedMethod = (m: string): m is AllowedMethod => (allowedMethods as readonly string[]).includes(m)

const postFn = async <T, U extends ResponseStatus>(
  services: string,
  params: T | undefined,
  serviceArgs: string[],
  method: Method = 'post',
): Promise<U> => {
  const reduced = serviceArgs.reduce((acc, arg, index) => acc.replace(`{${index}}`, arg), services)

  const methodString = String(method).toLowerCase()
  const callMethod: AllowedMethod = isAllowedMethod(methodString) ? (methodString as AllowedMethod) : 'post'

  // @ts-ignore apisauce has correctly typed lowercase methods
  const response = await api.apisauce[callMethod]<U>(reduced, params)

  if ([HttpStatusCode.Unauthorized, HttpStatusCode.Forbidden].includes(response.status)) {

  }

  if (!response.ok) {
    store.dispatch(setApiError(response))
    throw response
  }

  return response.data
}

export const useQueryHook = <T, U>(props: UseQueryHookProps<T, U>) => {
  const { service, queryKey = [], params, options, method = 'post' } = props
  const [_services, _args] =
    typeof service === 'string' ? [service, []] : [service?.url, service?.args]

  return useQuery<U, ApiErrorResponse<U>, U>({
    queryKey: [_services, ...queryKey, ..._args],
    // eslint-disable-next-line no-return-await
    queryFn: async () => await postFn<T, U & ResponseStatus>(_services, params, _args, method),
    ...options,
    ...queryClientOptionsByService(service),
  })
}

export const useInfiniteQueryHook = <T, U>(props: UseInfiniteQueryHookProps<T, U>) => {
  const {
    service,
    queryKey = [],
    params,
    pageParamName,
    totalParamName,
    options,
    itemsPerPage = 10,
    method = 'post',
    initialPageIndex = 0,
  } = props

  const [_services, _args] =
    typeof service === 'string' ? [service, []] : [service.url, service.args]

  return useInfiniteQuery<U, ApiErrorResponse<U>, U>({
    queryKey: [_services, ...queryKey, ..._args],
    // eslint-disable-next-line no-return-await
    queryFn: async ({ pageParam = initialPageIndex }) => {
      const baseParams = (params ?? {}) as Record<string, unknown>
      const mergedParams = { ...baseParams, [pageParamName as string]: pageParam } as T
      // eslint-disable-next-line no-return-await
      return await postFn<T, U & ResponseStatus>(
        _services,
        mergedParams,
        _args,
        method,
      )
    },
    getNextPageParam: (lastPage, allPages) => {
      const currentPage = allPages.length
      // @ts-expect-error
      const total = (lastPage as BaseResponse<U>)?.data?.[totalParamName] ?? 0

      return currentPage * itemsPerPage < (total as number)
        ? currentPage + initialPageIndex
        : undefined
    },
    ...queryClientOptionsByService(service),
    ...options,
  })
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
  logger: {
    log: () => undefined,
    warn: () => undefined,
    error: () => undefined,
  },
})


const queryClientOptionsByService = (
  service: ServiceType,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
):
  | Omit<UseQueryOptions<any>, 'queryFn' | 'queryKey'>
  | Omit<UseInfiniteQueryOptions<any>, 'queryFn' | 'queryKey'> => {
  const serviceUrl = typeof service === 'string' ? service : service?.url

  switch (serviceUrl) {
    case SERVICES.COMMON.GET_CATEGORIES:
      return {
        staleTime : Infinity,
        cacheTime : Infinity
      }
      case SERVICES.COMMON.GET_QUESTIONS:
        return {
          staleTime : Infinity,
          cacheTime : Infinity
        }
    default:
      return {
        staleTime: 0,
        cacheTime: 0,
      }
  }
}

export default queryClient
