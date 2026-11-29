import AdminFuturesWrapper from 'components/Organizms/admin/data-quality/earnings/AdminEarningsWrapper'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

export default async function AdminFuturesPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return (
    <>
      <AdminFuturesWrapper lookupData={lookupData} />
    </>
  )
}
