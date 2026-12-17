import { createTheme, PaletteOptions, responsiveFontSizes, ThemeOptions, TypographyVariantsOptions } from '@mui/material/styles'
import { ResponsiveFontSizesOptions } from '@mui/material/styles/responsiveFontSizes'

export const BlackTransparent: string = '#080808ef'
export const Blue800: string = '#436ab6'
export const LightBlue = '#446ab7'
export const VeryLightBlue = '#59a4f5f3'
export const VeryLightBlueTransparent = '#b5d7fc91'
export const VeryLightBlueOpaque = '#226db90e'
export const VeryLightBlueOpaqueLight = '#3791f12f'
export const VeryLightTransparent = '#d6e7f821'
export const DarkBlue = '#1243a0'
export const DarkBlueTransparent = '#0b224ebb'
export const FadedWhite = 'rgba(255, 255, 255, 0.2)'
export const LightGrey = '#ecf2f1'
export const BrightGreen = '#29aa29'
export const DarkGreen = '#044404'
export const TransparentGreen = '#0d740dad'
export const TransparentBlue = '#446ab793'
export const CasinoGreenTransparent = '#027902bb'
export const CasinoGreenTransparentChart = '#027902a9'
export const CasinoLimeTransparent = '#43f00ead'
export const CasinoLimeTransparentDarkMode = '#30a70cd0'
export const CasinoRedTransparent = '#830707bb'
export const CasinoRedTransparentChart = '#8a0808a9'
export const CasinoRedTransparentChartLight = '#831414f8'
export const CasinoDarkRedTransparent = '#970019f1'
export const DarkModeRed = '#cc0d0df8'
export const CasinoPinkTransparent = '#9b13139d'
export const CasinoLightPinkTransparent = '#dd4e4391'
export const CasinoRed = '#5c1717'
export const CasinoGreen = '#276409f6'
export const CasinoBlackTransparent = '#131212bb'
export const CasinoMoreBlackTransparent = '#131212e0'

export const CasinoWhiteTransparent = '#c9c1c1ef'
export const CasinoWhite = 'rgba(255, 255, 255, 0.81)'
export const CasinoGrayTransparent = '#363131c2'
export const CasinoLightGrayTransparent = '#dbcfcfc5'
export const CasinoOrangeTransparent = '#d45309bb'
export const CasinoOrangeTransparentOpaque = '#d453098f'
export const CasinoOrange = '#d45309'
export const CasinoBlueTransparent = '#0979d4bb'
export const CasinoBlue = '#0979d4'
export const CasinoBlueLightMode = '#0363b1'
export const CasinoYellowTransparent = '#e9d201d3'
export const DarkModeBlue = '#0a214c'
export const DarkModePrimary = '#90caf9'
export const DarkModeBlueTransparent = '#2f4e8dee'
export const Default = CasinoBlue
export const CasinoBlack = '#131212fa'
export const CasinoBlackDarkMode = '#2c2929fa'
export const White = '#ffffff'
export const SoftWhite = '#f3efefea'
export const ChartBackground = '#c2dffa3d'
export const OceanBlue = '#295d6f'
export const OceanBlueTransparent = '#0ba3d631'
export const RedDarkMode = '#f31d1dda'
export const DarkModeBkg = '#010d20fa'
export const TooltipBkg = '#000713ee'
export const GoldColor = '#B8860B'

export const ErrorRed = '#ce250ec7'

const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: DarkBlue,
    contrastText: SoftWhite,
  },
  secondary: {
    main: CasinoBlueLightMode,
  },
  error: {
    main: CasinoDarkRedTransparent,
  },
  info: {
    main: CasinoBlueLightMode,
  },
  success: {
    main: CasinoGreenTransparent,
  },
  warning: {
    main: CasinoOrange,
    //contrastText: 'yellow',
  },
  background: {
    default: SoftWhite,
    paper: SoftWhite,
  },
}

export const typographyOptions: TypographyVariantsOptions = {
  fontSize: 19,
  //fontFamily: ['-apple-system', 'Mona Sans Variable', 'sans-serif', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif', '"Apple Color Emoji"'].join(','),
  //fontFamily: ['Mona Sans Variable', 'sans-serif', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif', '"Apple Color Emoji"'].join(','),
  fontFamily: ['Inter Variable', 'sans-serif', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif', '"Apple Color Emoji"'].join(','),

  h1: { fontSize: '2.6rem', fontWeight: 500 }, // hero section title
  h2: { fontSize: '2.4125rem', fontWeight: 500 }, // other section title
  h3: { fontSize: '2.115rem' },
  h4: { fontSize: '1.711rem' },
  h5: { fontSize: '1.3rem' },
  h6: { fontSize: '1.2rem' },
  subtitle1: { fontSize: '1.275rem', fontWeight: 200 },
  subtitle2: { fontSize: '0.975rem', fontWeight: 200 },
  body1: { fontSize: '1.2rem', fontWeight: 400 }, // normal body text
  body2: { fontSize: '1.09rem', fontWeight: 400 }, // less important text
  caption: { fontSize: '0.85rem' },
  overline: { fontSize: '0.625rem', fontWeight: 400 },
  button: { fontSize: '1.0rem', fontWeight: 300, textTransform: 'none' },
}

const themeOptions: ThemeOptions = {
  typography: typographyOptions,
  components: {
    MuiContainer: {
      styleOverrides: {},
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          padding: 12,
          borderRadius: '.8rem',
          //borderStyle: 'solid',
          //borderWidth: 1,
          //borderColor: CasinoBlueTransparent,
          backgroundColor: DarkModeBkg,
          fontSize: '0.875rem',
          textAlign: 'center',
          color: VeryLightBlue,
          border: `2px solid ${VeryLightBlue}`,
        },
        arrow: {
          color: DarkModeBkg,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {},
    },
  },
}

export const rfsOptions: ResponsiveFontSizesOptions = { breakpoints: ['xs', 'sm', 'md', 'lg', 'xl'] }
const theme = responsiveFontSizes(createTheme({ ...themeOptions, palette: lightPalette }), rfsOptions)

export default theme
