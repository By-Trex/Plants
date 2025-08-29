
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const handler = async (service: string, request: any, response: any) => {

}

export const toQueryParams = (params: Record<string, unknown>) => {
  const queryParams = Object.keys(params)
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    .map((key) => `${key}=${params[key]}`)
    .join('&')

  return queryParams ? `?${queryParams}` : ''
}
