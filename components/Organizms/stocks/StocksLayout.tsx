'use client'
import { StockQuote } from 'lib/backend/api/models/zModels'
import { UserProfile } from 'lib/backend/api/aws/models/apiGatewayModels'
import StocksDisplay from './StocksDisplay'
import { LocalStore } from 'lib/backend/store/useLocalStore'
import { getLatestQuotes, QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import { getMapFromArray } from 'lib/util/collectionsNative'
import { useSwrHelper } from 'hooks/useSwrHelper'
import { mutate } from 'swr'
import { getDynamoItemData } from 'lib/backend/csr/nextApiWrapper'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'

const StocksLayout = ({ lookupData, userProfile, localStore }: { lookupData: QuoteLookup[]; userProfile: UserProfile | null; localStore: LocalStore }) => {
  const mutateKey = `user-stock_list[${userProfile?.username ?? 'public'}]`

  const getUserStockList = async () => {
    const userQuotes = (await getDynamoItemData<StockQuote[] | null>(mutateKey)) ?? []
    const downloadedQuotes = await getLatestQuotes(userQuotes.map((m) => m.Symbol))
    const downloadedMap = getMapFromArray(downloadedQuotes, 'Symbol')
    const result: StockQuote[] = []
    userQuotes.forEach((quote) => {
      if (downloadedMap.has(quote.Symbol)) {
        result.push({ ...downloadedMap.get(quote.Symbol)!, GroupName: quote.GroupName })
      }
    })

    return result
  }

  const fetchData = async () => {
    if (userProfile) {
      const resp = await getUserStockList()
      return resp
    } else {
      let res: StockQuote[] = []
      if (localStore.myStocks?.data) {
        res = localStore.myStocks.data
      } else {
        localStore.saveStocks([])
      }
      const stockMap = getMapFromArray(res, 'Symbol')
      const latest = await getLatestQuotes(res.map((m) => m.Symbol))
      latest.forEach((item) => {
        if (stockMap.has(item.Symbol)) {
          const existing = stockMap.get(item.Symbol)!
          item.GroupName = existing.GroupName
        }
      })
      localStore.saveStocks(latest)
      return latest
    }
  }

  const { data: stocks, isLoading } = useSwrHelper(mutateKey, fetchData, { revalidateOnFocus: false })
  const handleMutated = (newData: StockQuote[]) => {
    mutate(mutateKey, newData, { revalidate: false })
  }
  return (
    <>
      {isLoading && <ComponentLoader />}
      {stocks && <StocksDisplay lookupData={lookupData} userProfile={userProfile} result={stocks} onMutated={handleMutated} localStore={localStore} />}
    </>
  )
}

export default StocksLayout
