import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'

import StockMarketPageContextMenu from 'components/Molecules/Menus/StockMarketPageContextMenu'
import MyStocksPage from './MyStocksPage'
import { getCompanyLookup } from 'app/serverActions/qln/stockActions'

const getData = async () => {
  const result = getCompanyLookup()
  return result
}
export default async function Page() {
  const lookupData = await getData()
  return (
    <>
      <PageHeader text='My Stocks'>
        <StockMarketPageContextMenu />
      </PageHeader>
      <Box>
        <Suspense fallback={<ComponentLoader />}>
          <MyStocksPage lookupData={lookupData} />
        </Suspense>
      </Box>
    </>
  )
}
