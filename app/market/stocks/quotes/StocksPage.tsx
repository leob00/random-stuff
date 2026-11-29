import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import StockPageLayoutWrapper from './StockPageLayoutWrapper'

export default async function StocksPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return <StockPageLayoutWrapper lookupData={lookupData} />
}
