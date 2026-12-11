import Image from "next/image";
import portrait from "@/public/img_portflolio.jpg";
import { ptBR } from "@/data/locale";
import { profile } from "@/data/portfolio";
import { localPath } from "@/data/site";
import { ExternalLink } from "./ui";

export function Portrait() {
  return <Image className="portrait" src={portrait} alt={`Retrato de ${profile.shortName}`} />;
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
    <section className="contact-callout" id="contato" aria-labelledby="callout-title" data-enter>
      <div>
        <p className="code-label">vamos-conversar</p>
        <h2 id="callout-title">Vamos conversar?</h2>
        <p>{ptBR.contactIntro}</p>
        <a className="button button-primary" href={localPath("/contato/")}>Entre em contato</a>
      </div>
      <Portrait />
    </section>
  );
}
