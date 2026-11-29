'use client'
import { TextField, Autocomplete, useTheme } from '@mui/material'
import { CasinoBlueTransparent } from 'components/themes/mainTheme'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import { DropdownItem } from 'lib/models/dropdown'
import { debounce } from 'lodash'
import { useEffect, useRef, useState } from 'react'

const StocksAutoComplete = ({
  lookupData,
  onChanged,
  width = 600,
  placeholder = 'search in results',
  debounceWaitMilliseconds = 250,
  searchResults,
  onSelected,
  clearOnSelect = true,
  label = '',
  errorMessage,
  freesolo = true,
  autoFocus,
}: {
  lookupData: QuoteLookup[]
  onChanged?: (text: string) => void
  width?: number
  placeholder?: string
  debounceWaitMilliseconds?: number
  searchResults: DropdownItem[]
  onSelected: (text: string) => void
  clearOnSelect?: boolean
  label?: string
  errorMessage?: string
  freesolo?: boolean
  autoFocus?: boolean
}) => {
  const theme = useTheme()
  const textRef = useRef<HTMLInputElement | null>(null)
  const [selectedVal, setSelectedVal] = useState('')

  const raiseChangeEvent = (term: string) => {
    onChanged?.(term)
  }
  const debouncedFn = debounce(raiseChangeEvent, debounceWaitMilliseconds)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedVal(e.currentTarget.value)
    debouncedFn(e.currentTarget.value)
  }
  const handleSelected = (value: string | null) => {
    if (value) {
      if (clearOnSelect) {
        if (textRef.current) {
          textRef.current.value = ''
          textRef.current.blur()
          setSelectedVal('')
        }
      }
      onSelected(value)
    } else {
      onSelected('')
    }
  }
  const options = searchResults.map((e) => e.text)

  useEffect(() => {
    if (!autoFocus) {
      return
    }
    if (textRef.current) {
      textRef.current.focus()
    }
  }, [autoFocus])

  return (
    <Autocomplete
      value={selectedVal}
      autoCorrect={'false'}
      autoComplete={false}
      size='small'
      id='searchAutoComplete'
      freeSolo={freesolo}
      sx={{
        '& .MuiInputBase-root': {
          color: theme.palette.info.main,
        },
        ...{ width: { xs: 260, md: 600 } },
      }}
      slotProps={{
        listbox: {
          sx: {
            '& .MuiAutocomplete-option': {
              color: theme.palette.info.main,
            },
          },
        },
      }}
      options={options}
      autoHighlight
      onChange={(_, value) => {
        handleSelected(value)
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          sx={{
            '& .MuiInputBase-input': {
              color: theme.palette.info.main,
            },
            fieldset: {
              borderColor: CasinoBlueTransparent, // Default border color
            },
            '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: theme.palette.primary.main,
            },
          }}
          inputRef={textRef}
          placeholder={placeholder}
          onChange={handleChange}
          error={!!errorMessage}
          helperText={errorMessage}
        />
      )}
    />
  )
}

export default StocksAutoComplete
