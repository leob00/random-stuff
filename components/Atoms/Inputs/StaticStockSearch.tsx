import { getSearchAheadTotalCount, searchAheadStocks } from 'components/Organizms/stocks/stockSearcher'
import { DropdownItem } from 'lib/models/dropdown'
import numeral from 'numeral'
import CenterStack from '../CenterStack'
import StaticAutoComplete from './StaticAutoComplete'
import { useState } from 'react'
import { QuoteLookup } from 'lib/backend/api/qln/qlnApi'

const StaticStockSearch = ({
  lookupData,
  onSymbolSelected,
  errorMessage,
}: {
  lookupData: QuoteLookup[]
  onSymbolSelected: (item: DropdownItem) => void
  errorMessage?: string
}) => {
  const [results, setResults] = useState<DropdownItem[]>([])

  const handleSelectQuote = async (item: DropdownItem) => {
    onSymbolSelected(item)
  }
  const handleSearched = (text: string) => {
    if (text.length === 0) {
      setResults([])
      return
    }
    const searchResults = searchAheadStocks(lookupData, text)
    const autoComp: DropdownItem[] = searchResults.map((e) => {
      return {
        text: `${e.Symbol}: ${e.Name}`,
        value: e.Symbol,
      }
    })
    setResults(autoComp)
  }
  return (
    <CenterStack>
      <StaticAutoComplete
        placeholder={`search ${numeral(getSearchAheadTotalCount(lookupData)).format('###,###')} stocks`}
        onSelected={handleSelectQuote}
        options={results}
        onChanged={handleSearched}
        errorMessage={errorMessage}
      />
    </CenterStack>
  )
}

export default StaticStockSearch
