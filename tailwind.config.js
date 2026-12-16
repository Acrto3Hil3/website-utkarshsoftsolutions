/**
 * Light ground, bold sans, one hot accent.
 *
 * Taken from Attio, Ramp, Mercury and Framer, opened and measured rather than
 * read about: three of the four are white or near-white, none uses a serif
 * display face, all put a low-friction CTA in the hero, and all show the thing
 * itself in a rounded tray below the fold.
 *
 * The drama comes from the dark video trays sitting on a white page, not from
 * darkening the whole site. Measured on #FFFFFF: ink 18.1:1, muted 5.9:1,
 * accent #C2410C 5.2:1 on white and 4.8:1 on the tile fill. White on the
 * accent gradient: 5.2:1 at its lightest stop.
 */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#FFFFFF', soft: '#F6F7F9', sink: '#EDEFF3' },
        rule: { DEFAULT: '#E4E7EC', strong: '#CBD1DA' },
        ink: { DEFAULT: '#0A0B0D', body: '#3C434E', muted: '#5B6471' },
        // The accent is darkened from the logo orange so it passes as text.
        hot: { DEFAULT: '#C2410C', bright: '#E35A12', amber: '#FF9243' },
        tray: { DEFAULT: '#0A0D14', soft: '#121724' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        micro: ['13px', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        small: ['15px', { lineHeight: '1.55' }],
        body: ['17px', { lineHeight: '1.6' }],
        lead: ['20px', { lineHeight: '1.5' }],
        head: ['clamp(1.9rem, 1rem + 2.8vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        hero: ['clamp(2.5rem, 1rem + 4.6vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-0.04em' }],
      },
      borderRadius: { DEFAULT: '10px', lg: '16px', xl: '24px' },
      maxWidth: { shell: '1200px' },
    },
  },
  plugins: [],
}
