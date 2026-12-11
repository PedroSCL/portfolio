import { Shell } from "@/components/shell";
import { PageIntro } from "@/components/ui";
import { localPath } from "@/data/site";

export default function NotFound() {
  return (
    <Shell route="inicio">
      <PageIntro label="404" title="Página não encontrada">Esse endereço não aponta para uma página publicada do portfólio.</PageIntro>
      <a className="button button-primary" href={localPath("/projetos/")}>Ver projetos</a>
    </Shell>
  );
}
