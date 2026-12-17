import { Box, Stack, Typography } from '@mui/material'
import {
  CasinoBlackTransparent,
  CasinoDarkRedTransparent,
  CasinoGrayTransparent,
  CasinoGreen,
  CasinoLightGrayTransparent,
  CasinoLimeTransparent,
  DarkGreen,
  RedDarkMode,
  VeryLightBlue,
} from 'components/themes/mainTheme'
import { StockQuote } from 'lib/backend/api/models/zModels'
import StockChart from 'components/Organizms/stocks/StockChart'
import HorizontalDivider from 'components/Atoms/Dividers/HorizontalDivider'
import { TabInfo } from 'components/Atoms/Buttons/TabButtonList'
import StockNews from 'components/Organizms/stocks/StockNews'
import StockEarnings from './earnings/StockEarnings'
import ListHeader from 'components/Molecules/Lists/ListHeader'
import { putSearchedStock } from 'lib/backend/csr/nextApiWrapper'
import CompanyProfile from './CompanyProfile'
import StockSubscibeIcon from './StockSubscibeIcon'
import TabList from 'components/Atoms/Buttons/TabList'
import StockChange from './StockChange'
import StockDetailsTab from './StockDetailsTab'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import StockDividendDetails from './dividends/StockDividendDetails'
import { MarketCategory } from 'lib/backend/api/qln/chartApi'
import { UserProfile } from 'lib/backend/api/aws/models/apiGatewayModels'
import StockFields from './advanced-search/results/StockFields'
import dayjs from 'dayjs'

const StockListItem = ({
  item,
  expand = false,
  marketCategory,
  showGroupName = true,
  scrollIntoView = true,
  disabled,
  showMovingAvgOnly = false,
  userProfile,
  featuredFields,
}: {
  item: StockQuote
  expand?: boolean
  marketCategory: MarketCategory
  showGroupName?: boolean
  scrollIntoView?: boolean
  disabled?: boolean
  showMovingAvgOnly?: boolean
  userProfile: UserProfile | null
  featuredFields?: Array<keyof StockQuote>
}) => {
  let tabs: TabInfo[] = [{ title: 'Details', selected: true }, { title: 'Earnings' }, { title: 'News' }, { title: 'Profile' }]
  if (item.AnnualDividendYield) {
    const div: TabInfo = {
      title: 'Dividends',
    }
    tabs.splice(2, 0, div)
  }

  const [showMore, setShowMore] = useState(expand ?? false)
  const [selectedTab, setSelectedTab] = useState('Details')
  const scrollTarget = useRef<HTMLSpanElement | null>(null)
  const tabScrollTarget = useRef<HTMLSpanElement | null>(null)
  const isStock = marketCategory === 'stocks'

  const handleCompanyClick = async () => {
    if (!disabled) {
      setShowMore(!showMore)
    }
  }

  const handleSelectTab = (tab: TabInfo) => {
    setSelectedTab(tab.title)
  }

  useEffect(() => {
    const fn = async () => {
      if (showMore) {
        if (isStock) {
          putSearchedStock(item, userProfile)
        }
        if (scrollIntoView) {
          if (scrollTarget.current) {
            scrollTarget.current.scrollIntoView({ behavior: 'smooth' })
          }
        }
        setSelectedTab('Details')
      }
    }
    fn()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showMore, item.Symbol])

  useEffect(() => {
    if (tabScrollTarget.current) {
      if (selectedTab !== 'Details') {
        tabScrollTarget.current.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [selectedTab])

  useLayoutEffect(() => {
    return () => {
      if (!disabled) {
        setShowMore(false)
      }
    }
  }, [])

  const decimalPlaces = item.Price <= 1 ? 3 : 2

  return (
    <>
      <Box py={1}>
        <Typography ref={scrollTarget} sx={{ position: 'absolute', mt: -12 }}></Typography>
        <Box>
          {marketCategory === 'stocks' ? (
            <ListHeader
              text={`${item.Company} (${item.Symbol})`}
              item={item}
              onClicked={handleCompanyClick}
              disabled={disabled}
              fadeIn={false}
              selected={showMore}
            />
          ) : (
            <ListHeader text={`${item.Company}`} item={item} onClicked={handleCompanyClick} disabled={disabled} fadeIn={false} selected={showMore} />
          )}
          <Box pl={0.5}>
            <StockChange item={item} showMovingAvg={showMovingAvgOnly} changeDecimalPlaces={decimalPlaces} />
            <Box pl={2} display={'flex'} flexDirection={'column'} pt={2}>
              {featuredFields && <StockFields fields={featuredFields} quote={item} />}
            </Box>
          </Box>
          {showGroupName && item.GroupName && (
            <Stack pl={2} py={2}>
              <Typography variant='caption' color='primary'>{`Group Name: ${item.GroupName}`}</Typography>
            </Stack>
          )}
          {marketCategory !== 'stocks' && (
            <Box pl={2.5}>
              {marketCategory === 'commodities' && (
                <Typography color='primary' variant='caption'>{`${dayjs(item.TradeDate).format('MM/DD/YYYY hh:mm A')}`}</Typography>
              )}
              {marketCategory === 'crypto' && <Typography color='primary' variant='caption'>{`${dayjs(item.TradeDate).format('MM/DD/YYYY')}`}</Typography>}
            </Box>
          )}
        </Box>
        {!showMore && (
          <Box pt={1}>
            <HorizontalDivider />
          </Box>
        )}
        {showMore && (
          <>
            <Box minHeight={{ xs: 300, sm: 600 }}>
              <StockChart symbol={item.Symbol} marketCategory={marketCategory} />
            </Box>
            {isStock && (
              <>
                {userProfile && (
                  <Box display={'flex'} gap={2}>
                    <StockSubscibeIcon userProfile={userProfile} quote={item} size='medium' />
                  </Box>
                )}
                <TabList tabs={tabs} onSetTab={handleSelectTab} selectedTab={tabs.findIndex((m) => m.title === selectedTab)} />
                <Typography ref={tabScrollTarget} sx={{ position: 'absolute', mt: -20 }}></Typography>
                <Box>
                  {selectedTab === 'Details' && <StockDetailsTab quote={item} />}
                  {selectedTab === 'News' && (
                    <Stack minHeight={750}>
                      <StockNews quote={item} profile={userProfile} />
                    </Stack>
                  )}
                  {selectedTab === 'Earnings' && (
                    <Stack minHeight={750}>
                      <StockEarnings quote={item} />
                    </Stack>
                  )}
                  {selectedTab === 'Dividends' && <StockDividendDetails symbol={item.Symbol} showCompanyName={false} />}
                  {selectedTab === 'Profile' && (
                    <Stack minHeight={800}>
                      <CompanyProfile quote={item} />
                    </Stack>
                  )}
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </>
  )
}
export const getPositiveNegativeColor = (val?: number | null, mode: 'light' | 'dark' = 'light') => {
  let color = mode === 'light' ? CasinoGrayTransparent : CasinoLightGrayTransparent

  if (!val) {
    return color
  }

  if (val < 0) {
    color = mode === 'light' ? CasinoDarkRedTransparent : RedDarkMode
  } else if (val > 0) {
    color = mode === 'light' ? DarkGreen : CasinoLimeTransparent
  }

  return color
}

export const getPositiveNegativeColorReverse = (val?: number | null, mode: 'light' | 'dark' = 'light') => {
  let color = mode === 'light' ? CasinoBlackTransparent : VeryLightBlue

  if (!val) {
    return color
  }

  if (val > 0) {
    color = mode === 'light' ? CasinoDarkRedTransparent : RedDarkMode
  } else if (val < 0) {
    color = mode === 'light' ? CasinoGreen : CasinoLimeTransparent
  }

  return color
}

export default StockListItem
