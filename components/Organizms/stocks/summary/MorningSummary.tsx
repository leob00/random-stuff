import { Box } from '@mui/material'
import BorderedBox from 'components/Atoms/Boxes/BorderedBox'
import CommoditiesSummary from './CommoditiesSummary'
import { sleep } from 'lib/util/timers'
import { QuoteLookup, serverGetFetch, StockEarning } from 'lib/backend/api/qln/qlnApi'
import { filterResult } from '../earnings/earningsCalendar'
import { getCurrentDateTimeUsEastern } from 'lib/util/dateUtil'
import { useSwrHelper } from 'hooks/useSwrHelper'
import EarningsSummary from './earnings/EarningsSummary'
import NewsSummary from './NewsSummary'
import { useProfileValidator } from 'hooks/auth/useProfileValidator'
import { usePolling } from 'hooks/usePolling'
import { useEffect } from 'react'
import { getRandomInteger } from 'lib/util/numberUtil'
import { mutate } from 'swr'
import CryptoSummary from './CryptoSummary'
import { sortArray } from 'lib/util/collections'
import RecentlySearchedStocksSummary from './stocks/RecentlySearchedStocksSummary'
import dayjs from 'dayjs'

interface Model {
  upcomingEarnings: StockEarning[]
  reportedEarnings: StockEarning[]
}

const MorningSummary = ({ lookupData }: { lookupData: QuoteLookup[] }) => {
  const { userProfile, isValidating: isValidatingProfile } = useProfileValidator()

  const mutateKey = 'earnings-pre-market'
  const dataFn = async () => {
    await sleep(getRandomInteger(500, 2500))
    const resp = await serverGetFetch('/RecentEarnings')
    const earnings = resp.Body as StockEarning[]
    const mapped: StockEarning[] = earnings.map((m) => {
      return { ...m, ReportDate: dayjs(m.ReportDate).format() }
    })
    const today = dayjs(dayjs(getCurrentDateTimeUsEastern()).format('YYYY-MM-DD')).format()
    let todaysEarnings = filterResult(mapped, today)
    if (todaysEarnings.length === 0) {
      todaysEarnings = filterResult(mapped, dayjs(today).add(1, 'days').format())
    }
    const reportedEarnings = sortArray(
      earnings.filter((m) => m.ActualEarnings),
      ['ReportDate', 'StockQuote.MarketCap'],
      ['desc', 'desc'],
    )
    const model: Model = {
      upcomingEarnings: todaysEarnings,
      reportedEarnings,
    }
    return model
  }

  const { data, isLoading } = useSwrHelper(mutateKey, dataFn, { revalidateOnFocus: false })

  const { pollCounter } = usePolling(1000 * getRandomInteger(240, 360)) // 4-6 minutes

  const handleRefresh = () => {
    mutate(mutateKey)
  }

  useEffect(() => {
    const fn = async () => {
      await sleep(250)
      mutate(mutateKey)
    }
    if (pollCounter >= 1) {
      fn()
    }
  }, [pollCounter])
  return (
    <Box>
      {!isValidatingProfile && (
        <Box display={'flex'} gap={1} flexWrap={'wrap'} justifyContent={{ xs: 'center', md: 'unset' }}>
          <Box>
            <BorderedBox>
              <EarningsSummary
                userProfile={userProfile}
                data={data?.upcomingEarnings}
                title='Upcoming Earnings'
                isLoading={isLoading || isValidatingProfile}
                onRefreshRequest={handleRefresh}
              />
            </BorderedBox>
          </Box>
          <Box>
            <BorderedBox>
              <EarningsSummary
                userProfile={userProfile}
                data={data?.reportedEarnings}
                title='Reported Earnings'
                isLoading={isLoading || isValidatingProfile}
                onRefreshRequest={handleRefresh}
              />
            </BorderedBox>
          </Box>
          <Box>
            <BorderedBox>
              <CommoditiesSummary />
            </BorderedBox>
          </Box>
          <Box>
            <BorderedBox>
              <CryptoSummary />
            </BorderedBox>
          </Box>
          <Box>
            <BorderedBox width={'100%'}>
              {!isValidatingProfile && <RecentlySearchedStocksSummary lookupData={lookupData} userProfile={userProfile} />}
            </BorderedBox>
          </Box>
          <Box maxWidth={{ xs: '100%', sm: '100%', md: '94%', lg: '68%' }}>
            <BorderedBox>
              <NewsSummary userProfile={userProfile} />
            </BorderedBox>
          </Box>
        </Box>
      )}
    </Box>
  )
}

export default MorningSummary
