import type { AxiosRequestConfig } from 'axios'
import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL

if (!baseURL) {
  throw new Error(
    'VITE_API_BASE_URL is not defined. Copy .env.example to .env and set the API base URL.',
  )
}

export const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const generalRequest = async <T>(
  config: AxiosRequestConfig,
): Promise<T> => {
  try {
    const { data } = await api.request<T>(config)

    return data
  } catch (error: unknown) {
    console.error('API request failed:', {
      code: axios.isAxiosError(error) ? error.code : undefined,
      status: axios.isAxiosError(error) ? error.response?.status : undefined,
    })

    throw error
  }
}
