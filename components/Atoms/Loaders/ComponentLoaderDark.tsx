'use client'

import { Box, BoxProps } from '@mui/material'

const ComponentLoaderDark = ({ ...props }: BoxProps) => {
  return (
    <Box display={'flex'} justifyContent={'center'}>
      <Box {...props} marginTop={props.mt ?? 5} sx={{ position: 'absolute', marginLeft: 'auto', marginRight: 'auto' }} height={300}>
        <img src={'/images/loaders/dots.svg'} alt='compoenet loader' />
      </Box>
    </Box>
  )
}

export default ComponentLoaderDark
