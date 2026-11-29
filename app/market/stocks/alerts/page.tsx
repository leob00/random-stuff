import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import StockMarketPageContextMenu from 'components/Molecules/Menus/StockMarketPageContextMenu'
import StockAlertsPage from './StockAlertsPage'
import { getCompanyLookup } from 'app/serverActions/qln/stockActions'

//export const dynamic = 'force-dynamic' // disable cache
export default async function Page() {
  const lookupData = await getCompanyLookup()
  return (
    <>
      <PageHeader text='Stock Alerts'>
        <StockMarketPageContextMenu />
      </PageHeader>
      <Box>
        <Suspense fallback={<ComponentLoader />}>
          <StockAlertsPage lookupData={lookupData} />
        </Suspense>
      </Box>
    </>
  )
}
