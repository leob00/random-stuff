import AdminEarningsWrapper from 'components/Organizms/admin/data-quality/earnings/AdminEarningsWrapper'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

export default async function AdminManageEarningsPage({ lookupData }: { lookupData: QuoteLookup[] }) {
  return (
    <>
      <AdminEarningsWrapper lookupData={lookupData} />
    </>
  )
}
