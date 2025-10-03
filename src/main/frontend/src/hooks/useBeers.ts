import { useEffect, useMemo, useRef, useState } from 'react'
import { Beer, listBeers, Page } from '../services/beers'

export type UseBeersParams = {
  page?: number
  size?: number
  beerName?: string
  beerStyle?: string
  debounceMs?: number
}

export default function useBeers(initial: UseBeersParams = {}) {
  const [page, setPage] = useState(initial.page ?? 0)
  const [size, setSize] = useState(initial.size ?? 10)
  const [beerName, setBeerName] = useState(initial.beerName ?? '')
  const [beerStyle, setBeerStyle] = useState(initial.beerStyle ?? '')

  const [data, setData] = useState<Page<Beer> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const debounceMs = initial.debounceMs ?? 300
  const timerRef = useRef<number | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const query = useMemo(() => ({ page, size, beerName: beerName || undefined, beerStyle: beerStyle || undefined }), [page, size, beerName, beerStyle])

  useEffect(() => {
    // Debounce filters/page changes
    if (timerRef.current) window.clearTimeout(timerRef.current)

    timerRef.current = window.setTimeout(async () => {
      if (abortRef.current) abortRef.current.abort()
      abortRef.current = new AbortController()

      setLoading(true)
      setError(null)
      try {
        const res = await listBeers({ ...query })
        setData(res)
      } catch (e: any) {
        setError(e)
      } finally {
        setLoading(false)
      }
    }, debounceMs)

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [query, debounceMs])

  return {
    data,
    loading,
    error,
    page,
    size,
    beerName,
    beerStyle,
    setPage,
    setSize,
    setBeerName,
    setBeerStyle,
    refetch: async () => setData(await listBeers(query)),
  }
}
