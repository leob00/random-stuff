import { Suspense } from 'react'
import { Box } from '@mui/material'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import Seo from 'components/Organizms/Seo'
import StockIndicesPage from './StockIndicesPage'
import OtherMarketsPageContextMenu from 'components/Molecules/Menus/OtherMarketsPageContextMenu'

//export const revalidate = 1800 // Revalidate every 30 minutes
export default async function Page() {
  return (
    <>
      <Seo pageTitle='Stock Indices' />
      <PageHeader text='Stock Indices'>
        <OtherMarketsPageContextMenu />
      </PageHeader>
      <Box>
        <Suspense fallback={<ComponentLoader />}>
          <StockIndicesPage />
        </Suspense>
      </Box>
    </>
  )
}
