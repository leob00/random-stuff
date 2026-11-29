import StaticStockSearch from 'components/Atoms/Inputs/StaticStockSearch'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'
import { DropdownItem } from 'lib/models/dropdown'
import { forwardRef } from 'react'

type Props = {
  lookupData: QuoteLookup[]
  onSelected: (val: string) => void
  val?: string
  errorMessage?: string
}

const FormStockSearch = forwardRef<HTMLInputElement, Props>(function FormStockSearch(props: Props, ref) {
  const { onSelected, val, lookupData, errorMessage } = props

  const handleSelect = (item: DropdownItem) => {
    onSelected(item.value)
  }

  return <StaticStockSearch lookupData={lookupData} onSymbolSelected={handleSelect} errorMessage={errorMessage} />
})

export default FormStockSearch
