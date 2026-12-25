import { asc, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  checklistItems,
  episodeItems,
  episodes,
  glossaryTerms,
} from "@/db/schema";
import {
  INITIAL_CHECKLIST_ITEMS,
  INITIAL_EPISODES,
  INITIAL_GLOSSARY_TERMS,
} from "@/data/initialCubaData";
import type {
  CategoryId,
  DossierItem,
  EpisodeStatus,
  EpisodeWithItems,
  EraId,
  GlossaryEntry,
} from "@/lib/cubaMeta";

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    try {
      const [{ count }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(checklistItems);

      if (count > 0) {
        return;
      }

      // Seed checklist items
      const insertedItems = await db
        .insert(checklistItems)
        .values(
          INITIAL_CHECKLIST_ITEMS.map((item, idx) => ({
            code: item.code,
            yearLabel: item.yearLabel,
            era: item.era,
            category: item.category,
            title: item.title,
            spanishTerm: item.spanishTerm ?? null,
            audienceHook: item.audienceHook,
            summary: item.summary,
            details: item.details,
            perspectives: item.perspectives ?? null,
            sources: item.sources,
            tags: item.tags,
            isChecked: false,
            isStarred: Boolean(item.isStarred),
            creatorNote: item.creatorNote ?? "",
            isCustom: false,
            sortOrder: idx + 1,
          }))
        )
        .returning({ id: checklistItems.id, code: checklistItems.code });

      const codeToId = new Map(insertedItems.map((r) => [r.code, r.id]));

      // Seed glossary terms
      await db.insert(glossaryTerms).values(
        INITIAL_GLOSSARY_TERMS.map((g, idx) => ({
          term: g.term,
          literal: g.literal,
          explanation: g.explanation,
          source: g.source,
          categoryTag: g.categoryTag,
          sortOrder: idx + 1,
        }))
      );

      // Seed episodes & episode_items
      for (const ep of INITIAL_EPISODES) {
        const [createdEp] = await db
          .insert(episodes)
          .values({
            episodeNumber: ep.episodeNumber,
            seasonTitle: ep.seasonTitle,
            title: ep.title,
            subtitle: ep.subtitle,
            status: ep.status,
            targetDuration: ep.targetDuration,
            openingHook: ep.openingHook,
            narrativeArc: ep.narrativeArc,
            bRollIdeas: ep.bRollIdeas,
          })
          .returning({ id: episodes.id });

        const linkValues = ep.items
          .map((link, idx) => {
            const checklistItemId = codeToId.get(link.code);
            if (!checklistItemId) return null;
            return {
              episodeId: createdEp.id,
              checklistItemId,
              position: idx + 1,
              segmentRole: link.segmentRole,
              angleNote: link.angleNote,
            };
          })
          .filter((v): v is NonNullable<typeof v> => v !== null);

        if (linkValues.length > 0) {
          await db.insert(episodeItems).values(linkValues);
        }
      }
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}

export async function getFullDossierData(): Promise<{
  items: DossierItem[];
  glossary: GlossaryEntry[];
  episodes: EpisodeWithItems[];
}> {
  await ensureSeeded();

  const [rawItems, rawGlossary, rawEpisodes, rawLinks] = await Promise.all([
    db
      .select()
      .from(checklistItems)
      .orderBy(asc(checklistItems.sortOrder), asc(checklistItems.id)),
    db
      .select()
      .from(glossaryTerms)
      .orderBy(asc(glossaryTerms.sortOrder), asc(glossaryTerms.id)),
    db
      .select()
      .from(episodes)
      .orderBy(asc(episodes.episodeNumber), asc(episodes.id)),
    db
      .select()
      .from(episodeItems)
      .orderBy(asc(episodeItems.position), asc(episodeItems.id)),
  ]);

  const items: DossierItem[] = rawItems.map((r) => ({
    id: r.id,
    code: r.code,
    yearLabel: r.yearLabel,
    era: r.era as EraId,
    category: r.category as CategoryId,
    title: r.title,
    spanishTerm: r.spanishTerm,
    audienceHook: r.audienceHook,
    summary: r.summary,
    details: r.details ?? [],
    perspectives: r.perspectives,
    sources: r.sources ?? [],
    tags: r.tags ?? [],
    isChecked: r.isChecked,
    isStarred: r.isStarred,
    creatorNote: r.creatorNote,
    isCustom: r.isCustom,
    sortOrder: r.sortOrder,
  }));

  const glossary: GlossaryEntry[] = rawGlossary.map((g) => ({
    id: g.id,
    term: g.term,
    literal: g.literal,
    explanation: g.explanation,
    source: g.source,
    categoryTag: g.categoryTag,
    sortOrder: g.sortOrder,
  }));

  const linksByEpisode = new Map<number, EpisodeWithItems["items"]>();
  for (const l of rawLinks) {
    const arr = linksByEpisode.get(l.episodeId) ?? [];
    arr.push({
      id: l.id,
      episodeId: l.episodeId,
      checklistItemId: l.checklistItemId,
      position: l.position,
      segmentRole: l.segmentRole,
      angleNote: l.angleNote,
    });
    linksByEpisode.set(l.episodeId, arr);
  }

  const hydratedEpisodes: EpisodeWithItems[] = rawEpisodes.map((ep) => ({
    id: ep.id,
    episodeNumber: ep.episodeNumber,
    seasonTitle: ep.seasonTitle,
    title: ep.title,
    subtitle: ep.subtitle,
    status: ep.status as EpisodeStatus,
    targetDuration: ep.targetDuration,
    openingHook: ep.openingHook,
    narrativeArc: ep.narrativeArc,
    bRollIdeas: ep.bRollIdeas,
    items: linksByEpisode.get(ep.id) ?? [],
  }));

  return {
    items,
    glossary,
    episodes: hydratedEpisodes,
  };
}
