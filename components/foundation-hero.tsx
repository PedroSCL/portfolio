import { messages, type Locale } from "@/data/interactive";
import { profile } from "@/data/portfolio";
import { localPath } from "@/data/site";
import { HeroRoles } from "./hero-roles";

function DataFlow({ steps, caption }: { steps: readonly string[]; caption: string }) {
  return (
    <figure className="portfolio-flow">
      <svg aria-hidden="true" viewBox="0 0 480 300" width="480" height="300" fill="none">
        <path className="flow-grid" d="M24 49H456M24 99H456M24 149H456M24 199H456M24 249H456M74 24V275M157 24V275M240 24V275M323 24V275M406 24V275" />
        <path className="flow-rails" d="M42 79H117L182 123H207M42 120H121L182 149H207M42 161H122L182 175H207M273 149H326L354 127H434" />
        <path className="flow-rails flow-dotted" d="M42 202H117L182 175M273 175H326L354 202H434M273 123H326L354 96H434" />
        <g className="flow-input">
          <rect x="33" y="69" width="24" height="20" /><rect x="33" y="110" width="24" height="20" />
          <rect x="33" y="151" width="24" height="20" /><rect x="33" y="192" width="24" height="20" />
          <path d="M40 76h10m-10 6h7m-7 35h10m-10 6h7m-7 35h10m-10 6h7m-7 35h10m-10 6h7" />
        </g>
        <g className="flow-node">
          <path d="M216 112h48l20 20v34l-20 20h-48l-20-20v-34z" />
          <path d="M224 121h32l18 18v20l-18 18h-32l-18-18v-20z" />
          <path d="M225 149h30m-15-15v30" />
          <circle cx="240" cy="149" r="5" />
        </g>
        <g className="flow-output">
          <path d="M341 213h107" />
          <path d="M353 213v-24h14v24m9 0v-44h14v44m9 0v-32h14v32m9 0v-66h14v66" />
          <path d="m346 166 27-30 19 7 36-41" />
          <circle cx="346" cy="166" r="4" /><circle cx="373" cy="136" r="4" />
          <circle cx="392" cy="143" r="4" /><circle cx="428" cy="102" r="4" />
        </g>
        <path className="flow-corners" d="M24 41V24h17m398 0h17v17m0 217v17h-17m-398 0H24v-17" />
      </svg>
      <ol className="flow-steps" aria-hidden="true">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <figcaption>{caption}<span className="sr-only"> · {steps.join(" → ")}</span></figcaption>
    </figure>
  );
}

export function FoundationHero({ locale }: { locale: Locale }) {
  const { hero, intro, labels } = messages[locale];
  return (
    <section className="portfolio-intro" id="inicio" aria-labelledby="portfolio-name">
      <div className="portfolio-intro-copy">
        <HeroRoles roles={hero.roles} pause={hero.pause} resume={hero.resume} />
        <h1 id="portfolio-name">{profile.shortName} <span>{profile.surname}</span></h1>
        <p className="portfolio-intro-lede">{intro}</p>
        <p className="portfolio-intro-location">{labels.location}</p>
        <div className="portfolio-hero-actions">
          <a className="portfolio-hero-primary" href="#projetos">{hero.projects}<span aria-hidden="true">→</span></a>
          <a className="portfolio-hero-secondary" href={localPath(profile.resumePath)}>{labels.resume}</a>
        </div>
      </div>
      <DataFlow steps={hero.chart} caption={hero.caption} />
      <a className="portfolio-hero-scroll" href="#sobre"><span aria-hidden="true">↓</span> {hero.scroll}</a>
    </section>
  );
}
