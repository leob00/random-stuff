import { getCompanyLookup } from 'app/serverActions/qln/stockActions'
import MyStocksLayout from './MyStocksLayout'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

export default async function MyStocksPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return <MyStocksLayout lookupData={lookupData} />
}
