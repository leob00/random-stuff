import { getCompanyLookup } from 'app/serverActions/qln/stockActions'
import BackButton from 'components/Atoms/Buttons/BackButton'
import PageHeader from 'components/Atoms/Containers/PageHeader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import AdminEarningsWrapper from 'components/Organizms/admin/data-quality/earnings/AdminEarningsWrapper'
import { Suspense } from 'react'

export default async function Page() {
  const lookupData = await getCompanyLookup()
  return (
    <>
      <PageHeader text={'Data Quality - Earnings'} />
      <BackButton route='/admin/data-quality' text='Data Quality' />
      <Suspense fallback={<ComponentLoader />}>
        <AdminEarningsWrapper lookupData={lookupData} />
      </Suspense>
    </>
  )
}
