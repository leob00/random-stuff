'use client'
import { Box } from '@mui/material'
import FormDialog from 'components/Atoms/Dialogs/FormDialog'
import { StockQuote } from 'lib/backend/api/models/zModels'
import { orderBy } from 'lodash'
import CustomSortAlert from './CustomSortAlert'
import PagedStockTable from './PagedStockTable'
import StocksCustomSortForm from './StocksCustomSortForm'
import { useEffect, useState } from 'react'
import { StockQuoteSort } from 'lib/backend/api/models/collections'
import { useScrollTop } from 'components/Atoms/Boxes/useScrollTop'
import ScrollTop from 'components/Atoms/Boxes/ScrollTop'
import { StockReportTypes } from 'lib/backend/api/qln/qlnModels'

const SortableStockContainer = ({
  data,
  defaultSort,
  featuredFields,
  enableSortChange = true,
}: {
  data: StockQuote[]
  defaultSort?: StockQuoteSort[]
  featuredFields?: Array<keyof StockQuote>
  enableSortChange?: boolean
}) => {
  const [showSortForm, setShowSortForm] = useState(false)
  let defSort: StockQuoteSort[] = []
  if (defaultSort) {
    defSort = defaultSort
  } else {
    defSort = defaultSort ?? [{ key: 'MarketCap', direction: 'desc' }]
  }

  const [sort, setSort] = useState<StockQuoteSort[]>(defSort)
  const fieldsToFeature: Array<keyof StockQuote> = featuredFields ?? ['MarketCapShort']

  const handleSortChange = (newSort?: StockQuoteSort[]) => {
    setShowSortForm(false)
    if (newSort) {
      setSort(newSort)
    }
  }
  const sortData = () => {
    return orderBy(
      data,
      sort.map((m) => m.key),
      sort.map((m) => m.direction),
    )
  }
  const scroller = useScrollTop(0)

  const handlePageChange = () => {
    scroller.scroll()
  }

  useEffect(() => {
    setSort(defSort)
  }, [])

  return (
    <>
      <ScrollTop scroller={scroller} marginTop={-16} />
      {enableSortChange && (
        <Box display='flex' justifyContent={'space-between'}>
          <Box flexGrow={1}>
            <CustomSortAlert result={sort} onModify={() => setShowSortForm(true)} translateDefaultMessage enableSortChange={enableSortChange} />
          </Box>
        </Box>
      )}
      <PagedStockTable data={sortData()} pageSize={10} sort={sort} featuredFields={fieldsToFeature} scrollOnPageChange onPageChanged={handlePageChange} />
      <FormDialog title='sort' show={showSortForm} onCancel={() => setShowSortForm(false)}>
        <StocksCustomSortForm result={sort} onSubmitted={handleSortChange} required />
      </FormDialog>
    </>
  )
}

export default SortableStockContainer
