import logo from '../assets/images/logo.webp'
import founderPortrait from '../assets/images/founder-portrait.webp'

/**
 * Image manifest.
 *
 * Only real photography ships here. The design export originally pulled six
 * further images straight from an AI design tool's CDN, plus two generated
 * "AI dashboard" renders. Those have been deleted rather than re-hosted:
 * generated stock imagery is one of the fastest ways for a site to read as
 * template work, and hotlinking someone else's CDN was a live dependency on
 * URLs nobody here controls.
 *
 * Section graphics are drawn in SVG instead, see src/components/common/.
 */
export const assets = {
  /** Company logo. */
  logo,
  /** Subhash Yadav, founder. Real photograph. */
  founderPortrait,
} as const
