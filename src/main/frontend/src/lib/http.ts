import axios, { AxiosError } from 'axios'

// Base URL: prefer VITE_API_BASE or fallback to /api/v1 (proxied in dev)
let viteBase: string | undefined
try {
  // Access import.meta safely so TypeScript in Jest (CJS) doesn't error
  // eslint-disable-next-line no-eval
  const meta = (0, eval)('import.meta') as any
  viteBase = meta?.env?.VITE_API_BASE
} catch {
  // ignore - not running under Vite
}
const baseURL = viteBase ?? (typeof process !== 'undefined' ? (process.env as any)?.VITE_API_BASE : undefined) ?? '/api/v1'

export const http = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// ProblemDetails RFC 9457 shape (minimal)
export type ProblemDetails = {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
  [key: string]: unknown
}

// Response interceptor: unwrap error details and log a friendly message
http.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    const status = error.response?.status
    const data = error.response?.data as any

    // Try to normalize to ProblemDetails when possible
    const problem: ProblemDetails | undefined = data && typeof data === 'object' ? {
      type: data.type,
      title: data.title,
      status: data.status ?? status,
      detail: data.detail ?? data.message,
      instance: data.instance,
      ...data,
    } : undefined

    if (problem) {
      // eslint-disable-next-line no-console
      console.error('[API Error]', problem.title ?? 'Error', `(${problem.status})`, problem.detail ?? '')
      // Re-throw with normalized problem for callers to handle
      return Promise.reject(Object.assign(new Error(problem.title ?? 'API Error'), { problem, status: problem.status }))
    }

    // Non-Problem details
    // eslint-disable-next-line no-console
    console.error('[Network Error]', error.message)
    return Promise.reject(error)
  }
)

export default http
