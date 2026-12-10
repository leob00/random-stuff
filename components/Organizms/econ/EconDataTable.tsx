'use client'
import { Box } from '@mui/material'
import { useScrollTop } from 'components/Atoms/Boxes/useScrollTop'
import HorizontalDivider from 'components/Atoms/Dividers/HorizontalDivider'
import Pager from 'components/Atoms/Pager'
import { useClientPager } from 'hooks/useClientPager'
import { EconomicDataItem } from 'lib/backend/api/qln/qlnModels'
import EconListItem from './EconListItem'

const EconDataTable = ({ data }: { data: EconomicDataItem[] }) => {
  const pageSize = 5
  const pager = useClientPager(data, pageSize)
  const displayItems = pager.getPagedItems(data)
  const scroller = useScrollTop(0)

  const handlePaged = (pageNum: number) => {
    scroller.scroll()
    pager.setPage(pageNum)
  }

  return (
    <>
      <Box>
        <Box minHeight={60 * pageSize}>
          {displayItems.map((item, i) => (
            <Box key={item.InternalId}>
              <Box pb={1}>
                <EconListItem item={item} />
              </Box>
              {i < displayItems.length - 1 && <HorizontalDivider />}
            </Box>
          ))}
        </Box>
      </Box>
      {pager.pagerModel.totalNumberOfPages > 1 && (
        <Pager
          pageCount={pager.pagerModel.totalNumberOfPages}
          itemCount={displayItems.length}
          itemsPerPage={pageSize}
          onPaged={(pageNum: number) => handlePaged(pageNum)}
          defaultPageIndex={pager.pagerModel.page}
          totalItemCount={pager.pagerModel.totalNumberOfItems}
        ></Pager>
      )}
    </>
  )
}

export default EconDataTable
