import { Box } from '@mui/material'
import { getCompanyLookup } from 'app/serverActions/qln/stockActions'
import ErrorMessage from 'components/Atoms/Text/ErrorMessage'
import StockMarketSummaryDisplay from 'components/Organizms/stocks/summary/StockMarketSummaryDisplay'
import { apiConnection } from 'lib/backend/api/config'
import { get } from 'lib/backend/api/fetchFunctions'
import { MarketHandshake, MarketHandshakeSchema } from 'lib/backend/api/models/zModels'
import { connection } from 'next/server'
import { ZodError } from 'zod'

const config = apiConnection().qln

type Model = {
  handshake?: MarketHandshake
  error?: unknown
}

const getData = async () => {
  const result: Model = {}

  try {
    const apiUrl = `${config.url}/MarketHandshake`
    const resp = await get(apiUrl)
    result.handshake = MarketHandshakeSchema.parse(resp.Body)
  } catch (err) {
    if (err instanceof ZodError) {
      console.error('Validation failed:', err.issues)
      result.error = err.message
      // You can access granular error details in error.issues
    } else {
      console.error('An unexpected error occurred:', err)
    }
  }
  return result
}
export default async function StockMarketSummaryPage() {
  await connection()
  const data = await getData()
  const lookupData = await getCompanyLookup()
  return (
    <Box>
      {data.error !== undefined && (
        <Box>
          <ErrorMessage text='An error has ocurred. Please refresh the page.' />
        </Box>
      )}
      {data && data.handshake && !data.error && (
        <Box>
          <StockMarketSummaryDisplay lookupData={lookupData} data={data.handshake} />
        </Box>
      )}
    </Box>
  )
}
