import { generalRequest, getApiErrorType } from '@/api'
import type { AuthResponse, IDataResponse, LoginCredentials } from '@/types'

export const login = async (
  credentials: LoginCredentials,
): Promise<IDataResponse<AuthResponse | null>> => {
  try {
    const result = await generalRequest<AuthResponse>({
      method: 'POST',
      url: '/auth/login',
      data: credentials,
    })
    return {
      ok: true,
      data: result,
    }
  } catch (error: unknown) {
    return {
      ok: false,
      data: null,
      error: getApiErrorType(error),
    }
  }
}
