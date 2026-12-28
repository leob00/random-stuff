import { Alert, Box, TextField, Typography } from '@mui/material'
import CenterStack from '../CenterStack'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { validateUserPin } from 'lib/backend/csr/nextApiWrapper'
import ComponentLoader from '../Loaders/ComponentLoader'

type EnteredPin = number | null

const PinInput = ({
  setFocus,
  onConfirmed,
  onValidated,
}: {
  setFocus?: boolean
  onConfirmed?: (text: string) => void
  onValidated?: (text: string) => void
}) => {
  const pin1Ref = useRef<HTMLInputElement | null>(null)
  const pin2Ref = useRef<HTMLInputElement | null>(null)
  const pin3Ref = useRef<HTMLInputElement | null>(null)
  const pin4Ref = useRef<HTMLInputElement | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [enteredPinNumbers, setEnteredPinNumbers] = useState<EnteredPin[]>([null, null, null, null])

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    if (e.target.value.length > 0) {
      e.target.select()
    }
  }

  const clearAll = () => {
    setEnteredPinNumbers([null, null, null, null])
    if (pin1Ref.current) {
      pin1Ref.current.focus()
    }
  }

  const validateEntry = (text: any) => {
    setError('')
    if (!text) {
      //setError('pin must be all numbers')
      return false
    }
    if (isNaN(text)) {
      //setError('pin must be all numbers')
      return false
    }
    return true
  }

  const handlePin1Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valid = validateEntry(e.currentTarget.value)
    let newNumbers = [...enteredPinNumbers]
    if (!valid) {
      newNumbers[0] = null
      pin1Ref.current!.value = ''
      clearAll()
    } else {
      if (pin2Ref.current) {
        newNumbers = [Number(e.currentTarget.value), null, null, null]
        setEnteredPinNumbers(newNumbers)
        pin2Ref.current.focus()
      }
    }
  }
  const handlePin2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valid = validateEntry(e.currentTarget.value)
    const newNumbers = [...enteredPinNumbers]
    if (!valid) {
      pin2Ref.current!.value = ''
      pin2Ref.current!.focus()
      newNumbers[1] = null
      newNumbers[2] = null
      newNumbers[3] = null
    } else {
      if (pin3Ref.current) {
        newNumbers[1] = Number(e.currentTarget.value)
        pin3Ref.current.value = ''
        pin3Ref.current.focus()
      }
    }
    setEnteredPinNumbers(newNumbers)
  }
  const handlePin3Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valid = validateEntry(e.currentTarget.value)
    const newNumbers = [...enteredPinNumbers]
    if (!valid) {
      pin3Ref.current!.value = ''
      pin3Ref.current!.focus()
      newNumbers[2] = null
      newNumbers[3] = null
    } else {
      if (pin4Ref.current) {
        newNumbers[2] = Number(e.currentTarget.value)
        pin4Ref.current.value = ''
        pin4Ref.current.focus()
      }
    }
    setEnteredPinNumbers(newNumbers)
  }
  const handlePin4Change = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('')
    const valid = validateEntry(e.currentTarget.value)
    const newNumbers = [...enteredPinNumbers]
    if (!valid) {
      pin4Ref.current!.value = ''
      newNumbers[3] = null
      pin4Ref.current!.focus()
    } else {
      newNumbers[3] = Number(e.currentTarget.value)
      const isValid =
        validateEntry(pin1Ref.current?.value) &&
        validateEntry(pin2Ref.current?.value) &&
        validateEntry(pin3Ref.current?.value) &&
        validateEntry(e.currentTarget.value)
      if (isValid) {
        const pin = `${pin1Ref.current?.value}${pin2Ref.current?.value}${pin3Ref.current?.value}${pin4Ref.current?.value}`
        setEnteredPinNumbers(newNumbers)
        if (onValidated) {
          setIsLoading(true)
          const authorized = await validateUserPin(pin)
          if (authorized) {
            onValidated?.(pin)
          } else {
            setError('invalid pin')
            clearAll()
          }
          setIsLoading(false)
        } else {
          onConfirmed?.(pin)
        }
      } else {
        setError('invalid pin')
        clearAll()
      }
    }
  }
  useEffect(() => {
    if (pin1Ref.current && setFocus) {
      pin1Ref.current.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => {
    return () => {
      setIsLoading(false)
      clearAll()
    }
  }, [])

  return (
    <Box minHeight={78}>
      <Box minHeight={78}>
        {isLoading && <ComponentLoader mt={0} />}
        <Box display={'flex'} justifyContent={'space-evenly'} alignItems={'center'}>
          <TextField
            id={'pin1'}
            onChange={handlePin1Change}
            inputRef={pin1Ref}
            onFocus={handleFocus}
            sx={{ width: 35 }}
            required
            type='password'
            slotProps={{
              input: { autoComplete: 'off', autoCorrect: 'off', inputMode: 'numeric' },
              htmlInput: { maxLength: 1, inputMode: 'numeric', autoComplete: 'off' },
            }}
            variant='outlined'
            autoComplete='new-password'
            size='small'
            placeholder={''}
            value={enteredPinNumbers[0] ?? ''}
            disabled={isLoading}
          ></TextField>
          <Typography variant='h5' px={2}>
            -
          </Typography>
          <TextField
            id={'pin2'}
            onChange={handlePin2Change}
            inputRef={pin2Ref}
            onFocus={handleFocus}
            sx={{ width: 35 }}
            required
            type='password'
            slotProps={{
              input: { autoComplete: 'off', autoCorrect: 'off', inputMode: 'numeric' },
              htmlInput: { maxLength: 1, inputMode: 'numeric', autoComplete: 'off' },
            }}
            variant='outlined'
            autoComplete='new-password'
            size='small'
            placeholder={''}
            value={enteredPinNumbers[1] ?? ''}
            disabled={isLoading}
          ></TextField>
          <Typography variant='h5' px={2}>
            -
          </Typography>
          <TextField
            id={'pin3'}
            onChange={handlePin3Change}
            inputRef={pin3Ref}
            onFocus={handleFocus}
            sx={{ width: 35 }}
            required
            type='password'
            slotProps={{
              input: { autoComplete: 'off', autoCorrect: 'off', inputMode: 'numeric' },
              htmlInput: { maxLength: 1, inputMode: 'numeric', autoComplete: 'off' },
            }}
            variant='outlined'
            autoComplete='new-password'
            size='small'
            placeholder={''}
            value={enteredPinNumbers[2] ?? ''}
            disabled={isLoading}
          ></TextField>
          <Typography variant='h5' px={2}>
            -
          </Typography>
          <TextField
            id={'pin4'}
            onChange={handlePin4Change}
            inputRef={pin4Ref}
            onFocus={handleFocus}
            sx={{ width: 35 }}
            required
            type='password'
            slotProps={{
              input: { autoComplete: 'off', autoCorrect: 'off', inputMode: 'numeric' },
              htmlInput: { maxLength: 1, inputMode: 'numeric', autoComplete: 'off' },
            }}
            variant='outlined'
            autoComplete='new-password'
            size='small'
            placeholder={''}
            value={enteredPinNumbers[3] ?? ''}
            disabled={isLoading}
          ></TextField>
        </Box>
      </Box>
      <Box minHeight={84}>
        {error.length > 0 && (
          <Box py={2}>
            <CenterStack>
              <Alert severity='error'>{error}</Alert>
            </CenterStack>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default PinInput
