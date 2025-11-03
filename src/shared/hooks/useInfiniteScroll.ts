import { useState, useRef, useCallback, useEffect } from 'react'
import { useFetch } from './useFetch'
import { API_CONFIG } from '../api'

export const useInfiniteScroll = <T>(endpoint: string) => {
  const [page, setPage] = useState(1)
  const [data, setData] = useState<T[]>([])
  const [hasMore, setHasMore] = useState(true)
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  const [allData, isLoading] = useFetch<{ results: T[]; info: { next: string } }>(
    `${API_CONFIG.BASE_URL}${endpoint}?page=${page}`
  )

  useEffect(() => {
    if (allData.results) {
      setData((prev) => [...prev, ...allData.results])
      setHasMore(!!allData.info.next)
      setIsInitialLoading(false)
    }
  }, [allData])

  const observerRef = useRef<IntersectionObserver | null>(null)
  const lasElementRef = useCallback(
    (node: HTMLElement | null) => {
      if (isLoading) return
      if (observerRef.current) observerRef.current.disconnect()

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1)
        }
      })

      if (node) observerRef.current.observe(node)
    },
    [isLoading, hasMore]
  )

  return { data, isInitialLoading, isLoading, lasElementRef }
}
