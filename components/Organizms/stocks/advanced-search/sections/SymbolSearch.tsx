import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { AdvancedSearchUiController } from '../stockAdvancedSearchUi'
import { CasinoGrayTransparent } from 'components/themes/mainTheme'
import { Control, FieldErrors, UseFormSetValue } from 'react-hook-form'
import { StockAdvancedSearchFilter } from '../advancedSearchFilter'
import CheckIcon from '@mui/icons-material/Check'
import StockSearch from 'components/Atoms/Inputs/StockSearch'
import { StockQuote } from 'lib/backend/api/models/zModels'
import { orderBy } from 'lodash'
import DeletableChipList from 'components/Atoms/Inputs/DeletableChipList'
import AlertWithHeader from 'components/Atoms/Text/AlertWithHeader'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

const SymbolSearch = ({
  lookupData,
  controller,
  form,
  formValues,
  setValue,
  errors,
}: {
  lookupData: QuoteLookup[]
  controller: AdvancedSearchUiController
  form: Control<StockAdvancedSearchFilter>
  formValues: StockAdvancedSearchFilter
  setValue: UseFormSetValue<StockAdvancedSearchFilter>
  errors: FieldErrors<StockAdvancedSearchFilter>
}) => {
  const hasFilter = formValues.symbols && formValues.symbols.length > 0

  const handleAddSymbol = (quote: StockQuote) => {
    const symbols = new Set(formValues.symbols ?? [])
    symbols.add(quote.Symbol)
    const newValues = orderBy(Array.from(symbols))
    setValue('symbols', newValues)
    const newFilter = { ...controller.model.filter, symbols: newValues }
    controller.setModel({ ...controller.model, filter: newFilter })
  }
  const handleDelete = (item: string) => {
    let newValues = formValues.symbols?.filter((m) => m !== item) ?? []
    if (newValues.length === 0) {
      setValue('symbols', undefined)
      const newFilter = { ...controller.model.filter, symbols: undefined }
      controller.setModel({ ...controller.model, filter: newFilter })
    } else {
      setValue('symbols', newValues)
      const newFilter = { ...controller.model.filter, symbols: newValues }
      controller.setModel({ ...controller.model, filter: newFilter })
    }
  }

  return (
    <Accordion
      expanded={controller.model.expandSymbols}
      onChange={(e, expanded) => {
        controller.setModel({ ...controller.model, expandSymbols: expanded })
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon fontSize='small' color='primary' />} sx={{ borderTop: `solid 1px ${CasinoGrayTransparent}` }}>
        <Box display={'flex'} gap={1} alignItems={'center'}>
          <Typography variant='h6'>Symbols</Typography>
          {hasFilter && <CheckIcon fontSize='small' />}
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Box>
          <Box display={'flex'} justifyContent={'center'}>
            <Box py={2}>
              <AlertWithHeader
                severity='warning'
                header='Using the symbols filter may override other filters'
                text=' This filter is most applicable for creating a stock watch list.'
              />
            </Box>
          </Box>
          <Box py={2}>
            <StockSearch lookupData={lookupData} onSymbolSelected={handleAddSymbol} showAdvSearch={false} clearOnSelect />
          </Box>
        </Box>
        {formValues.symbols && (
          <Box py={2}>
            <DeletableChipList values={formValues.symbols} onDelete={handleDelete} />
          </Box>
        )}
      </AccordionDetails>
    </Accordion>
  )
}

export default SymbolSearch
