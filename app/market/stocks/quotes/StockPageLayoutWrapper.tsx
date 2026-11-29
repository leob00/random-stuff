'use client'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import StocksPageLayout from 'components/Organizms/stocks/StocksPageLayout'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

const StockPageLayoutWrapper = ({ lookupData }: { lookupData: QuoteLookup[] }) => {
  const { userProfile, isValidating: isValidatingProfile } = useProfileValidator()
  return (
    <>
      {isValidatingProfile && <ComponentLoader />}
      {!isValidatingProfile && <StocksPageLayout userProfile={userProfile} lookupData={lookupData} />}
    </>
  )
}

export default StockPageLayoutWrapper
