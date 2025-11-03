import { useEffect, useState } from 'react'

export const useFetch = <T>(url: string): [T, boolean] => {
  const [allData, setAllData] = useState<T>([] as T)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!url) return

    const controller = new AbortController()
    const { signal } = controller

    setIsLoading(true)

    const fetchData = async () => {
      try {
        const response = await fetch(url, { signal })
        if (!response.ok) {
          throw new Error('Ошибка запроса')
        }
        const result = await response.json()
        if (result.length === 0) throw new Error('Нет данных')
        setAllData(result)
      } catch (error) {
        if (signal.aborted) return
        setAllData([] as T)
        throw new Error(
          error instanceof Error ? error.message : 'Ошибка получения данных'
        )
      } finally {
        if (!signal.aborted) setIsLoading(false)
      }
    }

    fetchData()

    return () => {
      controller.abort()
    }
  }, [url])

  return [allData, isLoading]
}
