import { Box, Typography } from '@mui/material'
import BorderedBox from 'components/Atoms/Boxes/BorderedBox'
import ComponentLoader from 'components/Atoms/Loaders/ComponentLoader'
import ComponentLoaderDark from 'components/Atoms/Loaders/ComponentLoaderDark'
import ComponentLoaderOrange from 'components/Atoms/Loaders/ComponentLoaderOrange'

const UiSandbox = () => {
  return (
    <Box>
      <Box py={2} display={'flex'} flexDirection={'column'} gap={2} justifyContent={'center'}>
        <Typography color='primary' variant='h4' textAlign={'center'} pb={2}>
          Component Loaders
        </Typography>
        <BorderedBox minHeight={100}>
          <Typography color='info' textAlign={'center'}>
            blue
          </Typography>
          <ComponentLoader mt={1} />
        </BorderedBox>
        <BorderedBox minHeight={100}>
          <Typography color='info' textAlign={'center'}>
            dark
          </Typography>
          <ComponentLoaderDark mt={1} />
        </BorderedBox>
        <BorderedBox minHeight={100}>
          <Typography color='info' textAlign={'center'}>
            orange
          </Typography>
          <ComponentLoaderOrange mt={1} />
        </BorderedBox>
      </Box>
    </Box>
  )
}

export default UiSandbox
