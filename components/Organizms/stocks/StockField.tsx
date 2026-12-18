import ReadOnlyField from 'components/Atoms/Text/ReadOnlyField'
import { StockQuote } from 'lib/backend/api/models/zModels'
import { mapStockFields } from './advanced-search/results/StockFields'

const StockField = ({ quote, field }: { quote: StockQuote; field: keyof StockQuote }) => {
  const item = mapStockFields([field], quote)
  return <ReadOnlyField label={item[0].label} val={item[0].val} />
}

export default StockField
