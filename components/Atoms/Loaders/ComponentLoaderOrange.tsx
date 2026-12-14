'use client'

import { Box, BoxProps } from '@mui/material'

const ComponentLoaderOrange = ({ ...props }: BoxProps) => {
  return (
    <Box display={'flex'} justifyContent={'center'}>
      <Box {...props} marginTop={props.mt ?? 5} sx={{ position: 'absolute', marginLeft: 'auto', marginRight: 'auto' }} height={300}>
        <img src={'/images/loaders/dots-orange.svg'} alt='compoenet loader' />
      </Box>
    </Box>
  )
}

export default ComponentLoaderOrange
