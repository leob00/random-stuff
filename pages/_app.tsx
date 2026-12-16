import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Seo from 'components/Organizms/Seo'

import StyledRoot from 'components/themes/StyledRoot'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Seo pageTitle='Random Stuff' />
      <StyledRoot>
        <Component {...pageProps} />
      </StyledRoot>
    </>
  )
}

export default MyApp
