import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import StockAlertsDisplay from './StockAlertsDisplay'

export default async function StockAlertsPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return <StockAlertsDisplay lookupData={lookupData} />
}
