import { Box, Typography } from '@mui/material'
import SiteLink from 'components/app/server/Atoms/Links/SiteLink'
import dayjs from 'dayjs'
import { StockQuote } from 'lib/backend/api/models/zModels'
import numeral from 'numeral'

interface Model {
  label: string
  val: string
}

const StockFields = ({ quote, fields }: { quote: StockQuote; fields: Array<keyof StockQuote> }) => {
  const padRight = fields.length > 1
  const items = mapStockFields(fields, quote)
  const nonLinked = items.filter((f) => f.label !== 'sector' && f.label !== 'industry' && !!f.val)
  const linked = items.filter((f) => f.label === 'sector' || (f.label === 'industry' && !!f.val))

  return (
    <Box display={'flex'} flexDirection={'column'}>
      <Box>
        <Box display={'flex'} flexDirection={'column'} gap={1}>
          {nonLinked.map((field) => (
            <Box key={field.label} display={'flex'} gap={1} alignItems={'center'}>
              <Box minWidth={padRight ? 75 : 'unset'}>
                <Typography color='secondary' variant='body2' textAlign={padRight ? 'right' : 'left'}>{`${field.label}:`}</Typography>
              </Box>
              <Box pr={2}>
                <Typography color='info' variant='body1' textAlign={'left'}>
                  {field.val}
                </Typography>
              </Box>
            </Box>
          ))}
          {linked.map((field) => (
            <Box key={field.label} display={'flex'} gap={1} alignItems={'center'}>
              <Box minWidth={75}>
                <Typography color='secondary' variant='body2' textAlign={'right'}>{`${field.label}:`}</Typography>
              </Box>
              <Box pr={2}>
                <>
                  {field.label === 'sector' && (
                    <Box>
                      <SiteLink
                        variant='body1'
                        href={`/market/stocks/sectors/${encodeURIComponent(quote.SectorId!)}`}
                        text={field.val.toLowerCase()}
                        camelcase
                      />
                    </Box>
                  )}
                  {field.label === 'industry' && (
                    <Box>
                      <SiteLink variant='body1' href={`/market/stocks/industries/${encodeURIComponent(quote.IndustryId!)}`} text={field.val} camelcase />
                    </Box>
                  )}
                </>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
export function mapStockFieldsOld(field: keyof StockQuote, quote: StockQuote) {
  const items: Model[] = []

  switch (field) {
    case 'Volume':
      items.push({
        label: 'volume',
        val: numeral(quote.Volume).format('###,###'),
      })
      break
    case 'MarketCapShort':
      items.push({
        label: 'cap',
        val: quote.MarketCapShort && quote.MarketCapShort !== '0' ? `${quote.MarketCapShort}` : '',
      })
      break
    case 'MovingAvgDays':
      items.push({
        label: 'days',
        val: `${quote.MovingAvgDays}`,
      })
      break
    case 'PeRatio':
      items.push({
        label: 'p/e',
        val: `${quote.PeRatio ?? ''}`,
      })
      break
    case 'AnnualDividendYield':
      items.push({
        label: 'yield',
        val: quote.AnnualDividendYield ? `${quote.AnnualDividendYield}%` : '',
      })
      break
    case 'TradeDate':
      items.push({
        label: 'as of',
        val: dayjs(quote.TradeDate).format('MM/DD/YYYY hh:mm A'),
      })
      break
    case 'Sector':
      items.push({
        label: 'sector',
        val: quote.Sector ?? '',
      })
      break
    case 'Industry':
      items.push({
        label: 'industry',
        val: quote.Industry ?? '',
      })
      break
    case 'Class':
      items.push({
        label: 'category',
        val: quote.Class ?? '',
      })
      break
  }
  return items
}
export function mapStockFields(fields: Array<keyof StockQuote>, quote: StockQuote) {
  const items: Model[] = []
  fields.forEach((field) => {
    switch (field) {
      case 'Volume':
        items.push({
          label: 'volume',
          val: numeral(quote.Volume).format('0.00a').toUpperCase(),
        })
        break
      case 'MarketCapShort':
      case 'MarketCap':
        items.push({
          label: 'cap',
          val: quote.MarketCap ? `${numeral(quote.MarketCap).format('0.000a').toUpperCase()}` : '',
        })
        break
      case 'MovingAvgDays':
        items.push({
          label: 'days',
          val: `${quote.MovingAvgDays}`,
        })
        break
      case 'PeRatio':
        items.push({
          label: 'p/e',
          val: `${quote.PeRatio ?? ''}`,
        })
        break
      case 'AnnualDividendYield':
        items.push({
          label: 'yield',
          val: quote.AnnualDividendYield ? `${quote.AnnualDividendYield}%` : '',
        })
        break
      case 'TradeDate':
        items.push({
          label: 'as of',
          val: dayjs(quote.TradeDate).format('MM/DD/YYYY hh:mm A'),
        })
        break
      case 'Sector':
        items.push({
          label: 'sector',
          val: quote.Sector ?? '',
        })
        break
      case 'Industry':
        items.push({
          label: 'industry',
          val: quote.Industry ?? '',
        })
        break
      case 'Class':
        items.push({
          label: 'category',
          val: quote.Class ?? '',
        })
        break
    }
  })
  return items.filter((m) => !!m.val)
}
export default StockFields
