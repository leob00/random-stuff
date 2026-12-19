import { StockQuote } from 'lib/backend/api/models/zModels'
import { StockReportTypes } from 'lib/backend/api/qln/qlnModels'
import { useScrollTop } from 'components/Atoms/Boxes/useScrollTop'
import ScrollTop from 'components/Atoms/Boxes/ScrollTop'
import SortableStockContainer from './SortableStockContainer'
import { StockQuoteSort } from 'lib/backend/api/models/collections'

const StockReportDisplay = ({ data, reportType }: { data: StockQuote[]; reportType: StockReportTypes }) => {
  let fields: Array<keyof StockQuote> = []
  let defaultSort: StockQuoteSort[] | undefined = undefined
  switch (reportType) {
    case 'topmvgavg':
      fields = ['MarketCapShort', 'PeRatio', 'Volume', 'Sector']
      defaultSort = [{ key: 'ChangePercent', direction: 'desc' }]
      break
    case 'marketcapleaders':
      fields = ['MarketCapShort', 'PeRatio', 'Volume', 'Sector']
      defaultSort = [{ key: 'MarketCap', direction: 'desc' }]
      break
    case 'volumeleaders':
      fields = ['Volume', 'MarketCapShort', 'PeRatio', 'Sector']
      defaultSort = [{ key: 'Volume', direction: 'desc' }]
      break
    case 'indicesAndEtfs':
      fields = ['Volume', 'Sector']
      defaultSort = [{ key: 'ChangePercent', direction: 'desc' }]
      break
  }

  const scroller = useScrollTop(0)

  return (
    <>
      <ScrollTop scroller={scroller} marginTop={-22} />
      <SortableStockContainer key={reportType} data={data} defaultSort={defaultSort} featuredFields={fields} enableSortChange={false} />
    </>
  )
}

export default StockReportDisplay
