'use client'
import { Box } from '@mui/material'
import { SecretsUiModel } from './SecretsPage'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import PleaseLogin from 'components/Molecules/PleaseLogin'
import SecretsTable from 'components/Organizms/user/secrets/SecretsTable'
import { useEffect, useLayoutEffect, useState } from 'react'
import { UserSecret } from 'lib/backend/api/models/zModels'
import { usePolling } from 'hooks/usePolling'
import { getUtcNow } from 'lib/util/dateUtil'
import dayjs from 'dayjs'
import { usePathname, useRouter } from 'next/navigation'
import { expireUserPinValidation, getUserSecrets } from 'lib/backend/csr/nextApiWrapper'
import EditSecret from 'components/Organizms/user/secrets/EditSecret'
import SuccessButton from 'components/Atoms/Buttons/SuccessButton'
import DangerButton from 'components/Atoms/Buttons/DangerButton'
import { useUserController } from 'hooks/userController'

const SecretsDisplay = ({ data }: { data: SecretsUiModel }) => {
  const { userProfile, isValidating: isValidatingProfile } = useProfileValidator()
  const { setProfile } = useUserController()
  const [filter, setFilter] = useState('')
  const [allResults, setAllResults] = useState(data.results)
  const [showCreateNew, setShowCreateNew] = useState(false)
  const router = useRouter()
  const pathName = usePathname()

  const results = applyFilter(allResults, filter)
  const handleFilterChanged = (text: string) => {
    setFilter(text)
  }

  const { pollCounter, stop, start, isStopped } = usePolling(60000)

  const handleRevalidate = async () => {
    const newResults = await getUserSecrets()
    setAllResults(newResults)
  }
  const handleHide = async () => {
    if (!userProfile) return

    await setProfile(await expireUserPinValidation(userProfile))
    router.push(`/account/profile/pin/validate?target=${encodeURIComponent(pathName ?? '')}`)
  }

  useEffect(() => {
    if (isValidatingProfile) {
      return
    }
    if (data.redirectUrl) {
      router.replace(data.redirectUrl)
      return
    }

    if (userProfile) {
      if (!data.pinLastEnterDate) {
        return
      }
      const utcNow = getUtcNow()

      const expDate = dayjs(data.pinLastEnterDate).add(10, 'minutes')
      if (expDate.isBefore(utcNow)) {
        stop()
        router.push(`/account/profile/pin/validate?target=${encodeURIComponent(pathName ?? '')}`)
      } else {
        if (isStopped) {
          start()
        }
      }
    }
    setAllResults(data.results)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.results, isValidatingProfile, pollCounter, userProfile?.pin, data.pinLastEnterDate, data.redirectUrl])

  if (data.redirectUrl) {
    return null
  }

  return (
    <Box py={2}>
      {!userProfile && !isValidatingProfile && <PleaseLogin />}
      {userProfile && (
        <>
          {!showCreateNew && (
            <>
              <Box display={'flex'} pb={3} justifyContent={'space-between'}>
                <SuccessButton disabled={isValidatingProfile} text={'Create...'} size='small' onClick={() => setShowCreateNew(true)} />
                <DangerButton disabled={isValidatingProfile} text={'Hide...'} size='small' onClick={handleHide} />
              </Box>
              <SecretsTable
                authProfile={userProfile}
                filter={filter}
                filteredSecrets={results}
                handleItemSaved={handleRevalidate}
                handleItemDeleted={handleRevalidate}
                handleFilterChanged={handleFilterChanged}
              />
            </>
          )}
          <>
            {showCreateNew && (
              <EditSecret
                username={userProfile.username}
                userSecret={{ title: '', secret: '', salt: undefined }}
                onCancel={() => setShowCreateNew(false)}
                onSaved={() => {
                  setShowCreateNew(false)
                  handleRevalidate()
                }}
                onDeleted={() => {
                  setShowCreateNew(false)
                  handleRevalidate()
                }}
                isDecrypted
              />
            )}
          </>
        </>
      )}
    </Box>
  )
}

const applyFilter = (list: UserSecret[], filter: string) => {
  return list.filter((o) => o.title.toLowerCase().includes(filter.toLowerCase()))
}

export default SecretsDisplay
