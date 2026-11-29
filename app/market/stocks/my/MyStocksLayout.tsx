'use client'

import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import StocksLayout from 'components/Organizms/stocks/StocksLayout'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import { useLocalStore } from 'lib/backend/store/useLocalStore'

const MyStocksLayout = ({ lookupData }: { lookupData: QuoteLookup[] }) => {
  const { userProfile, isValidating: isValidatingProfile } = useProfileValidator()
  const localStore = useLocalStore()
  return <>{isValidatingProfile ? <ComponentLoader mt={20} /> : <StocksLayout lookupData={lookupData} userProfile={userProfile} localStore={localStore} />}</>
}

export default MyStocksLayout
