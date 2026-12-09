'use client'
import { Box, Stack, styled, useTheme } from '@mui/material'
import { ReactNode } from 'react'

const HoverEffect = ({ children }: { children: ReactNode | React.JSX.Element[] }) => {
  const theme = useTheme()
  const StyledBox = styled(Stack)`
    &:hover {
      border-radius: 7.8px;
      border: 0.02px solid ${theme.palette.info.main};
    }
  `

  return (
    <Box>
      <StyledBox>{children}</StyledBox>
    </Box>
  )
}

export default HoverEffect
