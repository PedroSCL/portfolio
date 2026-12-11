import { getImageProps } from "next/image";
import portrait from "@/public/img_portflolio.jpg";
import { optionalEffects } from "@/data/effects";
import { ptBR } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { localPath } from "@/data/site";
import { ExternalLink } from "./ui";
import { Spotlight } from "./spotlight";

export function Portrait({ sizes = "216px", alt = `Retrato de ${profile.shortName}`, motion = true }: {
  sizes?: string; alt?: string; motion?: boolean;
}) {
  const { props } = getImageProps({
    className: "portrait",
    src: portrait,
    alt,
    sizes,
    loading: "lazy",
    loader: ({ src, width }) => localPath(`/optimized/portrait-${width}.webp?v=${src.split("/").pop()}`),
  });
  return (
    <div className="portrait-stage" data-tilt={motion && optionalEffects.tilt ? "" : undefined}>
      {/* getImageProps generates the static WebP srcset without a client image runtime. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...props} alt={alt} />
      {motion && optionalEffects.tilt && <span className="portrait-specular" aria-hidden="true" />}
    </div>
  );
}

export function ResumeLink({ className = "button button-outline" }: { className?: string }) {
  return <a className={className} href={localPath(profile.resumePath)} download>{ptBR.downloadResume}</a>;
}

export function OnlineLinks() {
  return (
    <ul className="online-links">
      <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
      <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
      <li><a href={`mailto:${profile.email}`}>E-mail</a></li>
    </ul>
  );
}

export function ContactCallout() {
  return (
    <section className="contact-callout" id="contato" aria-labelledby="callout-title" data-spotlight="">
      <Spotlight />
      <div>
        <p className="code-label">vamos-conversar</p>
        <h2 id="callout-title">Vamos conversar?</h2>
        <p>{ptBR.contactIntro}</p>
        <a className="button button-primary" href={localPath("/contato/")}>Entre em contato</a>
      </div>
      <Portrait sizes="(min-width: 56rem) 152px, 17vw" />
    </section>
  );
}
