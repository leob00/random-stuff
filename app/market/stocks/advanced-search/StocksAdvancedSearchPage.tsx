import { Box } from '@mui/material'
import AdvancedSearchDisplay from 'components/Organizms/stocks/advanced-search/AdvancedSearchDisplay'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

export default async function StocksAdvancedSearchPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return (
    <Box py={2}>
      <AdvancedSearchDisplay lookupData={lookupData} />
    </Box>
  )
}
