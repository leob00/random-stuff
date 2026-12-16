import { Box, Link, Typography } from '@mui/material'
import { NewsItem } from 'lib/backend/api/qln/qlnApi'

const NewsHeadline = ({ item }: { item: NewsItem }) => {
  return (
    <Box>
      {item.Headline && (
        <Box textAlign={'left'} px={2}>
          <Link href={item.Link} target='_blank' sx={{ textDecoration: 'none' }}>
            <Typography
              variant='h4'
              //fontWeight={'bold'}
              color='info'
              dangerouslySetInnerHTML={{ __html: `${item.Headline.replace('Pluralistic: ', '')}` }}
            ></Typography>
          </Link>
        </Box>
      )}
    </Box>
  )
}

export default NewsHeadline
