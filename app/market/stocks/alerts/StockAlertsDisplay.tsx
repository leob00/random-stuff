'use client'
import StockAlertsLayout from 'components/Organizms/stocks/alerts/StockAlertsLayout'
import RequireClaim from 'components/Organizms/user/RequireClaim'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

const StockAlertsDisplay = ({ lookupData }: { lookupData: QuoteLookup[] }) => {
  const { userProfile, isValidating } = useProfileValidator()
  return (
    <RequireClaim claimType='rs'>
      <>{userProfile && !isValidating && <StockAlertsLayout lookupData={lookupData} userProfile={userProfile} />}</>
    </RequireClaim>
  )
}

export default StockAlertsDisplay
