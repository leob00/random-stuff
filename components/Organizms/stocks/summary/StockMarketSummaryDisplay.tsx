'use client'
import { Box, Typography, useTheme } from '@mui/material'
import { usePolling } from 'hooks/usePolling'
import { QuoteLookup, serverGetFetch } from 'lib/backend/api/qln/qlnApi'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import MorningSummary from './MorningSummary'
import MidMarketSummary from './MidMarketSummary'
import EveningSummary from './EveningSummary'
import HolidaySummary from './HolidaySummary'
import SunnyIcon from '@mui/icons-material/Sunny'
import BedtimeIcon from '@mui/icons-material/Bedtime'
import { CasinoBlueTransparent, GoldColor } from 'components/themes/mainTheme'
import StockMarketCountdownHorizontal from './StockMarketCountdownHorizontal'
import BorderedBox from 'components/Atoms/Boxes/BorderedBox'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import { MarketHandshake } from 'lib/backend/api/models/zModels'
import AlertWithHeader from 'components/Atoms/Text/AlertWithHeader'

dayjs.extend(isSameOrBefore)
dayjs.extend(isSameOrAfter)

const StockMarketSummaryDisplay = ({ lookupData, data }: { lookupData: QuoteLookup[]; data: MarketHandshake }) => {
  const getData = async () => {
    const resp = await serverGetFetch('/MarketHandshake')
    return resp.Body as MarketHandshake
  }

  const [handshake, setHandchake] = useState(data)
  const pollingSeconds = 1000 * 30 // 30 seconds
  const { pollCounter } = usePolling(pollingSeconds)

  const currentDt = dayjs(handshake.CurrentDateTimeEst)
  const nexOpenDt = dayjs(handshake.NextOpenDateTime)

  const nextOpenDtNoTime = dayjs(nexOpenDt).format('YYYY-MM-DD')
  const currentDtNoTime = dayjs(currentDt).format('YYYY-MM-DD')
  const morningStart = dayjs(currentDtNoTime).add(6, 'hours')
  const morningEnd = dayjs(currentDtNoTime).add(10, 'hours')

  const isTradingDay = handshake.IsTradingDay
  const showMorning = isTradingDay && currentDt.isSameOrAfter(morningStart) && currentDt.isSameOrBefore(morningEnd)
  const showMidMarket = !showMorning && handshake.IsOpen
  const showMPostMarketDay = isTradingDay && !handshake.IsOpen && !showMidMarket && !showMorning
  const showHoliday = !isTradingDay

  const nextHoliday = handshake.NextHoliday
  const showTomorrowHolidayMessage =
    nextHoliday && dayjs(handshake.CurrentDateTimeEst).add(1, 'days').format('YYYY-MM-DD') === dayjs(nextHoliday.HolidayDate).format('YYYY-MM-DD')

  useEffect(() => {
    const fn = async () => {
      const result = await getData()
      setHandchake(result)
    }
    if (pollCounter > 1) {
      fn()
    }
  }, [pollCounter])

  return (
    <Box minHeight={1000}>
      <Box display={'flex'} justifyContent={'center'}>
        <BorderedBox mb={2} mt={-2} width={{ xs: '100%', sm: '80%', lg: '30%' }} justifyContent={'center'}>
          <Box display={'flex'} justifyContent={'center'}>
            <Box display={'flex'} gap={2} alignItems={'center'}>
              {handshake.IsOpen && (
                <Box display={'flex'} gap={1} alignItems={'center'}>
                  <SunnyIcon fontSize='medium' sx={{ color: GoldColor }} />
                  <Typography variant='body2' color={GoldColor}>{`U.S markets are open`}</Typography>
                </Box>
              )}
              {!handshake.IsOpen && (
                <>
                  <Box display={'flex'} gap={1} alignItems={'center'}>
                    <BedtimeIcon fontSize='medium' sx={{ color: CasinoBlueTransparent }} />
                    {!showHoliday ? (
                      <Typography variant='body2' color={CasinoBlueTransparent}>{`U.S markets are closed`}</Typography>
                    ) : (
                      <>
                        {data.HolidayName ? (
                          <Typography variant='body2' color={CasinoBlueTransparent}>{`U.S markets are closed for ${handshake.HolidayName}`}</Typography>
                        ) : (
                          <Typography variant='body2' color={CasinoBlueTransparent}>{`U.S markets are closed`}</Typography>
                        )}
                      </>
                    )}
                  </Box>
                </>
              )}
            </Box>
          </Box>

          <Box display={'flex'} justifyContent={'center'}>
            <StockMarketCountdownHorizontal data={handshake} />
          </Box>
        </BorderedBox>
      </Box>
      {showTomorrowHolidayMessage && nextHoliday && (
        <Box display={'flex'} justifyContent={'center'} pb={2}>
          <AlertWithHeader header={`Happy ${nextHoliday.HolidayName} tomorrow!`} severity='success' text='U.S stock markets will be closed' />
        </Box>
      )}
      {handshake.HolidayName && (
        <Box display={'flex'} justifyContent={'center'} pb={2}>
          <AlertWithHeader header={`Happy ${handshake.HolidayName}!`} severity='success' text='U.S stock markets are closed' />
        </Box>
      )}

      <Box display={'flex'} justifyContent={'center'} gap={1} flexWrap={{ xs: 'wrap', sm: 'unset' }}>
        {/* <Box sx={{ transform: 'scale(0.7)', transformOrigin: 'top left' }}> */}
        {showMorning && <MorningSummary lookupData={lookupData} />}
        {showMidMarket && <MidMarketSummary lookupData={lookupData} />}
        {showMPostMarketDay && <EveningSummary lookupData={lookupData} />}
        {showHoliday && <HolidaySummary lookupData={lookupData} nextOpenDt={nextOpenDtNoTime} />}
        {/* </Box> */}
      </Box>
    </Box>
  )
}

export default StockMarketSummaryDisplay
