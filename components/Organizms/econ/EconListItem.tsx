import { Box, Typography } from '@mui/material'
import ListHeader from 'components/Molecules/Lists/ListHeader'
import { EconomicDataItem } from 'lib/backend/api/qln/qlnModels'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import EconLastPrevChange from '../widgets/econ/EconLastPrevChange'
import { getEconDataReportByDateRange } from 'lib/backend/api/qln/qlnApi'
import dayjs from 'dayjs'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import EconDataDetails from './EconDataDetails'
import { stockIndices, ustreasuries } from 'lib/backend/markets/economicIndicators'

const EconListItem = ({ item, expanded = false }: { item: EconomicDataItem; expanded?: boolean }) => {
  const [selectedItem, setSelectedItem] = useState<EconomicDataItem | null>(null)
  const [details, setDetails] = useState<EconomicDataItem | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const scrollTarget = useRef<HTMLSpanElement | null>(null)

  const handleItemClicked = async (clickedItem: EconomicDataItem) => {
    if (selectedItem) {
      setSelectedItem(null)
    } else {
      setSelectedItem(clickedItem)
      setIsLoading(true)
      let startYear = dayjs().subtract(10, 'years').year()
      if (ustreasuries.includes(clickedItem.InternalId) || stockIndices.includes(clickedItem.InternalId)) {
        startYear = dayjs().subtract(5, 'years').year()
      }
      let startDt = dayjs().subtract(10, 'years').format()
      if (ustreasuries.includes(clickedItem.InternalId) || stockIndices.includes(clickedItem.InternalId)) {
        startDt = dayjs().subtract(5, 'years').format()
      }
      const lastObsYear = dayjs(clickedItem.LastObservationDate!).year()
      const data = await getEconDataReportByDateRange(clickedItem.InternalId, startDt, dayjs().format())
      const endDt = item.LastObservationDate!

      data.criteria = {
        id: String(data.InternalId),
        startYear: startYear,
        endYear: lastObsYear,
        startDt: startDt,
        endDt: endDt,
      }
      setIsLoading(false)
      setDetails(data)
    }
  }

  useEffect(() => {
    let isCanceled = false
    if (!expanded || isCanceled) return
    if (expanded) {
      handleItemClicked(item)
    }
    isCanceled = true
  }, [expanded])

  useEffect(() => {
    const fn = async () => {
      if (selectedItem) {
        if (scrollTarget.current) {
          scrollTarget.current.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
    fn()
  }, [selectedItem])

  useLayoutEffect(() => {
    return () => {
      setSelectedItem(null)
    }
  }, [0])

  return (
    <Box>
      <ListHeader text={item.Title} item={item} onClicked={handleItemClicked} fadeIn={false} selected={!!selectedItem} />
      <Box pl={1}>
        <Box pt={1}>
          <EconLastPrevChange item={item} />
        </Box>
      </Box>
      <Typography ref={scrollTarget} sx={{ position: 'absolute', mt: -19 }}></Typography>
      {selectedItem && (
        <>
          <Box minHeight={650} py={4} pl={2}>
            {isLoading && <ComponentLoader />}
            {details && <EconDataDetails item={details} showLast={false} showYearSelect={false} />}
          </Box>
        </>
      )}
    </Box>
  )
}

export default EconListItem
