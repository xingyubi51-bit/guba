import { getFullDossierData } from "@/db/seed";
import { CubaWorkbench } from "@/components/CubaWorkbench";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { items, glossary, episodes, figures, threads } =
    await getFullDossierData();

  return (
    <CubaWorkbench
      initialItems={items}
      initialGlossary={glossary}
      initialEpisodes={episodes}
      initialFigures={figures}
      initialThreads={threads}
    />
  );
}
