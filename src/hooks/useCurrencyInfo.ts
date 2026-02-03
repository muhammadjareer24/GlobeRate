import { useState } from 'react'
import { useEffect } from 'react'

const useCurrencyInfo = (currency: string): Record<string, number> => {
  const [data, setData] = useState<Record<string, number>>({})
  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => setData(res[currency] as Record<string, number>))
    console.table(data)
  }, [currency])
  console.log(data)

  return data
}

export default useCurrencyInfo
