import { Box, Chip, Typography } from '@mui/material'
import Clickable from 'components/Atoms/Containers/Clickable'
import HorizontalDivider from 'components/Atoms/Dividers/HorizontalDivider'
import { StockQuote } from 'lib/backend/api/models/zModels'
import { useRouter } from 'next/navigation'
import StockFields from './advanced-search/results/StockFields'

const StockDetailsTab = ({ quote }: { quote: StockQuote }) => {
  const router = useRouter()
  const handleTagClick = (tag: string) => {
    router.push(`/csr/stocks/stock-tags?id=${encodeURIComponent(tag)}`)
  }
  return (
    <Box pb={2} pt={2}>
      <Box>
        <StockFields fields={['Class', 'MarketCapShort', 'PeRatio', 'Volume', 'AnnualDividendYield', 'TradeDate', 'Sector', 'Industry']} quote={quote} />
      </Box>

      {quote.Tags && quote.Tags.length > 0 && (
        <Box pt={4}>
          <Box display={'flex'} gap={2} flexWrap={'wrap'} flexDirection={{ xs: 'column', sm: 'row' }} alignItems={{ sm: 'center' }}>
            <Typography variant={'body2'} color={'secondary'}>{`tags:`}</Typography>
            {quote.Tags.map((tag) => (
              <Clickable
                key={tag}
                onClicked={() => {
                  handleTagClick(tag)
                }}
              >
                <Chip variant='outlined' color='info' label={tag.length > 50 ? `${tag.substring(0, 35)}...` : tag} />
              </Clickable>
            ))}
          </Box>
        </Box>
      )}

      <Box pt={2}>
        <HorizontalDivider />
      </Box>
    </Box>
  )
}

export default StockDetailsTab
