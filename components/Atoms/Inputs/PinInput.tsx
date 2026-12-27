import { Alert, Box, TextField, Typography } from '@mui/material'
import CenterStack from '../CenterStack'
import { useEffect, useRef, useState } from 'react'
import { validateUserPin } from 'lib/backend/csr/nextApiWrapper'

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
  const [enteredPinNumbers, setEnteredPinNumbers] = useState<EnteredPin[]>([null, null, null, null])

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    if (e.target.value.length > 0) {
      e.target.select()
    }
  }
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    const missing = enteredPinNumbers.filter((m) => m === null)
    if (missing.length > 0) {
      setError('invalid pin')
      clearAll()
      return
    }
    const isValid =
      validateEntry(pin1Ref.current?.value) &&
      validateEntry(pin2Ref.current?.value) &&
      validateEntry(pin3Ref.current?.value) &&
      validateEntry(e.currentTarget.value)
    if (isValid) {
      const pin = `${pin1Ref.current?.value}${pin2Ref.current?.value}${pin3Ref.current?.value}${pin4Ref.current?.value}`
      if (onValidated) {
      } else {
        onConfirmed?.(pin)
      }
    } else {
      setError('invalid pin')
      clearAll()
      if (pin1Ref.current) {
        pin1Ref.current.focus()
      }
    }
    clearAll()
  }
  const clearAll = () => {
    setEnteredPinNumbers([null, null, null, null])
    if (pin1Ref.current) {
      pin1Ref.current.focus()
    }
  }

  const validateEntry = (text: any) => {
    setError('')
    if (isNaN(text)) {
      setError('pin must be all numbers')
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
          const authorized = await validateUserPin(pin)
          if (authorized) {
            onValidated?.(pin)
            clearAll()
          } else {
            clearAll()
            setError('invalid pin')
          }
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
  return (
    <>
      <Box>
        <Box display={'flex'} justifyContent={'space-evenly'} alignItems={'center'}>
          <form onSubmit={handleFormSubmit} autoComplete='off'>
            <TextField
              id={'pin1'}
              onChange={handlePin1Change}
              inputRef={pin1Ref}
              onFocus={handleFocus}
              sx={{ width: 35 }}
              required
              type='password'
              slotProps={{ input: { inputMode: 'numeric' }, htmlInput: { maxLength: 1, inputMode: 'numeric' } }}
              variant='outlined'
              autoComplete='new-password'
              size='small'
              placeholder={''}
              value={enteredPinNumbers[0] ?? ''}
            ></TextField>
          </form>

          <Typography variant='h5' px={2}>
            -
          </Typography>
          <form onSubmit={handleFormSubmit} autoComplete='off'>
            <TextField
              id={'pin2'}
              onChange={handlePin2Change}
              inputRef={pin2Ref}
              onFocus={handleFocus}
              sx={{ width: 35 }}
              required
              type='password'
              slotProps={{ input: { inputMode: 'numeric' }, htmlInput: { maxLength: 1, inputMode: 'numeric' } }}
              variant='outlined'
              autoComplete='new-password'
              size='small'
              placeholder={''}
              value={enteredPinNumbers[1] ?? ''}
            ></TextField>
          </form>
          <Typography variant='h5' px={2}>
            -
          </Typography>
          <form onSubmit={handleFormSubmit} autoComplete='off'>
            <TextField
              id={'pin3'}
              onChange={handlePin3Change}
              inputRef={pin3Ref}
              onFocus={handleFocus}
              sx={{ width: 35 }}
              required
              type='password'
              slotProps={{ input: { inputMode: 'numeric' }, htmlInput: { maxLength: 1, inputMode: 'numeric' } }}
              variant='outlined'
              autoComplete='new-password'
              size='small'
              placeholder={''}
              value={enteredPinNumbers[2] ?? ''}
            ></TextField>
          </form>
          <Typography variant='h5' px={2}>
            -
          </Typography>
          <form onSubmit={handleFormSubmit} autoComplete='off'>
            <TextField
              id={'pin4'}
              onChange={handlePin4Change}
              inputRef={pin4Ref}
              onFocus={handleFocus}
              sx={{ width: 35 }}
              required
              type='password'
              slotProps={{ input: { inputMode: 'numeric' }, htmlInput: { maxLength: 1, inputMode: 'numeric' } }}
              variant='outlined'
              autoComplete='new-password'
              size='small'
              placeholder={''}
              value={enteredPinNumbers[3] ?? ''}
            ></TextField>
          </form>
        </Box>
      </Box>
      <Box minHeight={10}>
        {error.length > 0 && (
          <Box py={2}>
            <CenterStack>
              <Alert severity='error'>{error}</Alert>
            </CenterStack>
          </Box>
        )}
      </Box>
    </>
  )
}

export default PinInput
