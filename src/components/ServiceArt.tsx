import { useId } from 'react'
import { posterURL } from '../film/media'
import './ServiceArt.css'

// The glints are drawn in the same coordinate space as their glass sculpture.
// Each trace follows a feature of the artwork rather than a generic spinner.
const signals: Record<string, { lines: string[]; lights: number[][] }> = {
  web: {
    lines: ['M86 208C152 221 167 341 259 278S388 361 494 335', 'M86 180C181 198 184 342 259 313S399 396 495 377', 'M266 365V205L494 152'],
    lights: [[282,185],[296,182],[308,179]],
  },
  mobile: {
    lines: ['M277 580C80 437 408 420 447 316S175 174 116 68', 'M199 500Q119 458 339 377C401 355 469 315 414 287'],
    lights: [[336,309],[259,233]],
  },
  software: {
    lines: ['M205 139L73 232V278L175 380', 'M367 421L510 329V283L400 175', 'M258 425L352 114'],
    lights: [[83,292],[271,245],[466,385]],
  },
  enterprise: {
    lines: ['M218 296Q260 285 266 281L315 256Q351 239 374 199', 'M126 178C25 395 313 535 443 386'],
    lights: [[218,296],[266,281],[315,256],[374,199]],
  },
  payroll: {
    lines: ['M303 236L446 213','M305 278L422 259','M307 318L385 306','M364 362C353 404 479 449 492 415'],
    lights: [[119,166],[416,318],[480,423]],
  },
  ai: {
    lines: ['M291 285Q302 144 401 86','M291 285Q411 297 514 230','M291 285Q326 442 462 457','M291 285Q291 432 237 509','M291 285Q165 347 54 296','M291 285Q173 272 164 127'],
    lights: [[290,285],[109,244],[476,208],[286,425]],
  },
  dialogue: {
    lines: ['M93 445L119 356C39 229 134 76 288 68C381 62 457 140 468 235', 'M415 478L440 477L455 448L491 447L505 409L484 387L495 355L470 323L441 330L425 296L391 296'],
    lights: [[116,175],[411,131],[415,477],[467,367]],
  },
  commerce: {
    lines: ['M23 313L496 582','M301 298L403 240L408 96L282 53L172 103V242L301 298'],
    lights: [[142,160],[334,236],[265,451]],
  },
  store: {
    lines: ['M115 318Q76 363 280 301T446 211','M178 163C203 21 271 0 307 160','M365 256L377 299'],
    lights: [[134,330],[348,179],[420,448]],
  },
  cloud: {
    lines: ['M178 298C60 290 75 111 198 129C238 22 381 32 397 148C506 138 524 290 416 298','M237 383V295','M291 294V383','M346 383V295'],
    lights: [[238,366],[291,295],[345,365],[378,411],[177,465]],
  },
  care: {
    lines: ['M197 275L258 269L267 252L286 279L298 173L326 327L342 248L353 264L414 263','M103 252Q81 345 407 380Q506 395 482 340'],
    lights: [[197,275],[299,174],[414,263],[482,340]],
  },
}

export function ServiceArt({ name }: { name: string }) {
  const signal = signals[name]
  const gleam = useId()
  return <div className={`service-art art-${name}`} aria-hidden="true">
    <div className="art-image" style={{backgroundImage:`url(${posterURL(name)})`}}>
      <img src={`/film/${name}.webp`} alt="" width="1024" height="1024" decoding="async" fetchPriority="low"
        onLoad={e => { e.currentTarget.dataset.ready = '' }} />
      {signal && <svg viewBox="0 0 582 582" fill="none">
        <defs><radialGradient id={gleam}><stop stopColor="white"/><stop offset=".25" stopColor="currentColor" stopOpacity=".83"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient></defs>
        {signal.lines.map((d,i) => <path key={d} d={d} pathLength={100} style={{animationDelay:`${i * 0.32}s`}} />)}
        {signal.lights.map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}>
          <g className="glimmer" style={{animationDelay:`${i * 0.34}s`}}>
            <circle r="24" fill={`url(#${gleam})`} />
            <circle r="3.5" fill="white" />
          </g>
        </g>)}
        {name === 'commerce' && <path className="scan" d="M173 117L301 159L407 112" />}
        {name === 'mobile' && <circle className="tap-wave" cx="336" cy="309" r="54" stroke="currentColor" strokeWidth="2" />}
      </svg>}
    </div>
  </div>
}
