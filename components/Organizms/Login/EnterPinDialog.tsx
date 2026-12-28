'use client'
import Close from '@mui/icons-material/Close'
import { Box, Dialog, DialogTitle, Stack, Button, DialogContent, DialogContentText, Typography, Alert } from '@mui/material'
import SiteLink from 'components/app/server/Atoms/Links/SiteLink'
import CenterStack from 'components/Atoms/CenterStack'
import PinInput from 'components/Atoms/Inputs/PinInput'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import { CasinoBlueTransparent } from 'components/themes/mainTheme'
import { UserPin, UserProfile } from 'lib/backend/api/aws/models/apiGatewayModels'
import { getUtcNow } from 'lib/util/dateUtil'
import { useEffect, useLayoutEffect, useState } from 'react'

const EnterPinDialog = ({
  show,
  userProfile,
  onConfirm,
  onCancel,
}: {
  show: boolean
  userProfile: UserProfile
  onConfirm: (userPin: UserPin) => void | Promise<void>
  onCancel: () => void
}) => {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleClose = async () => {
    onCancel()
  }

  const handleSetPin = async (text: string) => {
    if (text.length === 4) {
      const updatedPin = { ...userProfile.pin!, lastEnterDate: getUtcNow().format() }
      setError('')
      try {
        await onConfirm(updatedPin)
      } catch (err) {
        console.error('Unable to save validated PIN', err)
        setError('unable to save pin validation. please try again.')
      }
    } else {
      setError('pin is invalid')
    }
  }

  useEffect(() => {
    setError('')
  }, [])

  useLayoutEffect(() => {
    return () => {
      setIsLoading(false)
    }
  }, [])

  return (
    <Box>
      {show ? (
        <Dialog open={show} onClose={handleClose} aria-labelledby='alert-dialog-title' aria-describedby='alert-dialog-description'>
          <DialogTitle id='alert-dialog-title' sx={{ backgroundColor: CasinoBlueTransparent, color: 'white' }}>
            <Stack display='flex' direction={'row'}>
              <Stack flexGrow={1}>{'Pin'}</Stack>
              <Stack>
                <Button onClick={handleClose} sx={{ pl: 8 }}>
                  <Close />
                </Button>
              </Stack>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <DialogContentText id='alert-dialog-description' sx={{ pt: 3 }} color='primary' variant='h5'>
              Please enter your pin.
            </DialogContentText>
            <Box py={2}>
              <Box>
                <Typography variant='body2'>{`You will be asked to enter your pin periodically to make sure your data is protected.`}</Typography>
              </Box>
            </Box>
            {isLoading && <ComponentLoader mt={-6} />}
            <Box pb={2} minHeight={150}>
              <CenterStack>
                <Box pb={2}>
                  <PinInput onValidated={handleSetPin} setFocus />
                </Box>
              </CenterStack>
              <Box>
                {error.length > 0 && (
                  <Box py={2}>
                    <CenterStack>
                      <Alert severity='error'>{error}</Alert>
                    </CenterStack>
                  </Box>
                )}
              </Box>
            </Box>
            <Box display={'flex'} justifyContent={'center'}>
              <Box pb={4}>
                <SiteLink variant='body1' text='forgot pin' href={`/account/profile`} />
              </Box>
            </Box>
          </DialogContent>
        </Dialog>
      ) : (
        <></>
      )}
    </Box>
  )
}

export default EnterPinDialog
