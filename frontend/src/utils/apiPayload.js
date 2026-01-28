export function unwrapPayload(responseData) {
  if (responseData == null) return null

  if (Array.isArray(responseData)) return responseData

  if (typeof responseData === 'object') {
    if (Array.isArray(responseData.data)) return responseData.data
    if ('data' in responseData) return responseData.data
  }

  return responseData
}
