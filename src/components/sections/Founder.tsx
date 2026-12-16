import { siteConfig } from '../../lib/site-config'
import { assets } from '../../lib/assets'

/**
 * Founder and the QR.
 *
 * Both images are self-hosted: Subhash's own photograph and the real QR code.
 * The reference export pulled both from an AI design tool's CDN.
 */
export default function Founder() {
  return (
    <section id="founder" className="relative z-10 band band-soft">
      <div className="shell grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8">
          <p className="eyebrow mb-3">FOUNDER</p>
          <h2 className="text-head max-w-[22ch]">Direct accountability, one name.</h2>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <img
              src={assets.founderPortrait}
              alt="Subhash Yadav, founder and lead engineer"
              width={104}
              height={104}
              loading="lazy"
              className="w-[104px] h-[104px] object-cover rounded"
            />
            <p className="text-lead text-ink-body max-w-[46ch]">
              Subhash scopes every project himself, writes the code, and stays
              reachable after launch. There is no account manager in between.
            </p>
          </div>

          <div className="mt-9 grid sm:grid-cols-2 gap-4">
            <div className="tile p-5">
              <span className="text-micro font-semibold text-ink-muted block mb-2">EMAIL</span>
              <a href={siteConfig.social.email} className="ln font-mono text-small break-all">
                {siteConfig.company.email}
              </a>
            </div>
            <div className="tile p-5">
              <span className="text-micro font-semibold text-ink-muted block mb-2">PHONE AND WHATSAPP</span>
              <a href={siteConfig.social.phone} className="ln font-mono text-small">
                {siteConfig.company.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <figure className="tile m-0 p-6 flex flex-col items-center text-center gap-4" style={{ borderColor: 'rgba(194,65,12,0.4)' }}>
            <figcaption className="eyebrow">SCAN TO CONNECT</figcaption>
            <img
              src="/qr-connect.png"
              alt="QR code linking to every Utkarsh Soft Solutions profile"
              width={176}
              height={176}
              loading="lazy"
              className="w-[176px] h-[176px] bg-white p-2 rounded"
            />
            <span className="text-micro font-semibold text-ink-muted">LINKEDIN · INSTAGRAM · FACEBOOK · GITHUB</span>
          </figure>
        </div>
      </div>
    </section>
  )
}
