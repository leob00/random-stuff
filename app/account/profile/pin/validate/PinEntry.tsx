'use client'
import { Box } from '@mui/material'
import CenteredHeader from 'components/Atoms/Boxes/CenteredHeader'
import PrimaryButton from 'components/Atoms/Buttons/PrimaryButton'
import CenterStack from 'components/Atoms/CenterStack'
import BackdropLoader from 'components/Atoms/Loaders/BackdropLoader'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import PleaseLogin from 'components/Molecules/PleaseLogin'
import EnterPinDialog from 'components/Organizms/Login/EnterPinDialog'
import { CasinoGrayTransparent } from 'components/themes/mainTheme'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import { useUserController } from 'hooks/userController'
import { revalidateSecretsPage } from 'app/serverActions/personal/secrets'
import { UserPin } from 'lib/backend/api/aws/models/apiGatewayModels'
import { putUserProfile } from 'lib/backend/csr/nextApiWrapper'
import { useRouter } from 'next/navigation'
import { useEffect, useLayoutEffect, useState } from 'react'

const PinEntry = () => {
  const { userProfile, isValidating: isValidatingProfile } = useProfileValidator()
  const { setProfile } = useUserController()
  const [showPinEntry, setShowPinEntry] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handlePinValidated = async (pin: UserPin) => {
    if (userProfile) {
      setIsLoading(true)
      try {
        const newProfile = { ...userProfile, pin }
        const savedProfile = await putUserProfile(newProfile)
        if (!savedProfile) {
          throw new Error('Failed to save the validated PIN timestamp')
        }
        await setProfile(newProfile)
        await revalidateSecretsPage()
        router.push('/personal/secrets')
      } finally {
        setIsLoading(false)
      }
    }
  }

  useLayoutEffect(() => {
    return () => {
      setIsLoading(false)
      setShowPinEntry(false)
    }
  }, [])

  return (
    <Box>
      {isLoading && <ComponentLoader />}
      {!isValidatingProfile && (
        <>
          {!userProfile && <PleaseLogin />}
          {userProfile && (
            <>
              {showPinEntry && (
                <EnterPinDialog show={showPinEntry} userProfile={userProfile} onCancel={() => setShowPinEntry(false)} onConfirm={handlePinValidated} />
              )}
              <Box p={2} border={`1px solid ${CasinoGrayTransparent}`} borderRadius={2}>
                <CenteredHeader title='Pin required' description='please enter your pin to proceed.' />
                <CenterStack>
                  <PrimaryButton text='enter pin' onClick={() => setShowPinEntry(true)} />
                </CenterStack>
              </Box>
            </>
          )}
        </>
      )}
    </Box>
  )
}

export default PinEntry
