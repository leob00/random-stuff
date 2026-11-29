import { get } from 'lib/backend/api/fetchFunctions'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import { cacheLife, cacheTag } from 'next/cache'

export async function getCompanyLookup() {
  'use cache'
  cacheLife('hours') // Cache duration profile
  cacheTag('company-names', 'company-names') // Tags for manual revalidation

  const result = (await get('https://debqyqoq9od6o.cloudfront.net/data/market/stocks/company-names.json')) as QuoteLookup[]
  return result
}
