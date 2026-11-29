import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import Seo from 'components/Organizms/Seo'
import StocksPage from './StocksPage'
import StockMarketPageContextMenu from 'components/Molecules/Menus/StockMarketPageContextMenu'
import { getCompanyLookup } from 'app/serverActions/qln/stockActions'
import { connection } from 'next/server'

const getData = async () => {
  const result = getCompanyLookup()
  return result
}
export default async function Page() {
  await connection()
  const lookupData = await getData()
  return (
    <>
      <Seo pageTitle='Stocks' />
      <PageHeader text='Stocks'>
        <StockMarketPageContextMenu />
      </PageHeader>
      <Box>
        <Suspense fallback={<ComponentLoader />}>
          <StocksPage lookupData={lookupData} />
        </Suspense>
      </Box>
    </>
  )
}
