import { posterURL } from '../film/media'
import '../film/scenery.css'

// Decorative environments only. These never supply an image to a project
// gallery, capture frame or screenshot viewer.
const backgrounds: Record<string, string> = {
  web: 'planes', mobile: 'frequency', software: 'vault', enterprise: 'district',
  payroll: 'network', ai: 'synapse', dialogue: 'relay', commerce: 'dispatch',
  store: 'arcade', cloud: 'stratus', care: 'ascent', assembly: 'draft',
  kundan: 'facets', karma: 'routes', gear: 'mechanics', quantara: 'lattice',
  leaves: 'vellum', orbita: 'ether', sky: 'ether',
  billing: 'dispatch', khata: 'network', seo: 'planes',
}

// Paint travelling highlights along the actual edges in each environment.
// The plate and these paths share a single camera, including in portrait.
const tracks: Record<string, string[]> = {
  planes: ['M-1 455L571 309L799 273', 'M464 0L644 111L769 199', 'M568 309L815 418'],
  frequency: ['M676 -6C495 39 500 38 483 113L466 218Q449 283 531 299L807 345','M789 504L444 365Q351 332 379 218L414 85Q426 34 473 -6'],
  district: ['M69 518L359 430L548 356L677 295V94','M187 367Q313 359 486 463L567 519','M716 300V26H733'],
  network: ['M227 -2Q548 137 791 -65','M367 540Q499 349 787 299','M550 501Q493 224 783 137'],
  synapse: ['M277 529Q418 418 522 409T775 250','M764 185Q688 110 566 137Q495 125 415 65','M769 360Q609 421 437 392L307 446'],
  dispatch: ['M787 441L458 258L778 331','M461 257L782 286','M450 513L457 257L762 362'],
  arcade: ['M772 420C615 356 260 263 607 241','M520 245L519 131L609 144L614 82Q630 18 776 8','M578 511C475 434 137 269 631 233'],
  stratus: ['M47 40Q283 -22 516 63C607 92 678 197 810 200','M382 255Q637 8 794 211','M95 209Q533 357 678 267L760 219'],
  facets: ['M405 -4L730 107L593 428L280 486L-30 417','M778 368L601 427L691 322L790 282'],
  routes: ['M791 128L649 195Q629 205 653 226L760 288','M224 506L499 372Q560 332 509 300L343 188Q304 153 357 143L443 116'],
  lattice: ['M18 403C188 331 309 442 488 378S616 377 761 302','M344 464Q567 347 673 342L789 321'],
  vellum: ['M321 412Q722 463 736 142L681 -5','M177 361Q552 485 792 388'],
  mechanics: ['M398 0C382 206 533 348 772 321','M230 518Q605 487 631 320'],
  draft: ['M0 438L774 110','M765 303C692 457 484 12 598 -15','M472 61C369 122 585 437 600 364'],
}

export function Backdrop({ name }: { name: string }) {
  const file = backgrounds[name]
  if (!file) return null
  const preview = posterURL(file)
  return <div aria-hidden="true" className={`scenery scenery-${file}`}>
    <div className="scenery-frame" key={file} style={{backgroundImage: `url(${preview})`}}>
      <img src={`/film/${file}.webp`} alt="" width="1536" height="1024" decoding="async" fetchPriority="low"
        onLoad={e => { e.currentTarget.dataset.ready = '' }} />
      {tracks[file] && <svg viewBox="0 0 768 512" fill="none">
        {tracks[file].map(d => <path d={d} pathLength="100" key={d} />)}
      </svg>}
    </div>
  </div>
}
