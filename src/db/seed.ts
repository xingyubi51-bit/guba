import { asc, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  checklistItems,
  episodeItems,
  episodes,
  figures,
  glossaryTerms,
  narrativeThreads,
} from "@/db/schema";
import {
  INITIAL_CHECKLIST_ITEMS,
  INITIAL_EPISODES,
  INITIAL_GLOSSARY_TERMS,
} from "@/data/initialCubaData";
import { EXTRA_CHECKLIST_ITEMS } from "@/data/cubaItemsExtra";
import {
  EXTRA_EPISODES,
  EXTRA_GLOSSARY_TERMS,
  INITIAL_FIGURES,
  INITIAL_NARRATIVE_THREADS,
  SEASON_1_META,
} from "@/data/cubaSeriesExpansion";
import type {
  CategoryId,
  DossierItem,
  EpisodeStatus,
  EpisodeWithItems,
  EraId,
  FigureEntry,
  FigureRoleTag,
  GlossaryEntry,
  NarrativeThreadEntry,
} from "@/lib/cubaMeta";

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    try {
      // 1. Checklist items (64 total)
      const [{ count: itemCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(checklistItems);

      const allSeedItems = [
        ...INITIAL_CHECKLIST_ITEMS,
        ...EXTRA_CHECKLIST_ITEMS,
      ];

      if (itemCount === 0) {
        await db.insert(checklistItems).values(
          allSeedItems.map((item, idx) => ({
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
        );
      }

      const existingItems = await db
        .select({ id: checklistItems.id, code: checklistItems.code })
        .from(checklistItems);
      const codeToId = new Map(existingItems.map((r) => [r.code, r.id]));

      // 2. Glossary terms (30 total)
      const [{ count: glossaryCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(glossaryTerms);

      if (glossaryCount === 0) {
        const allGlossary = [
          ...INITIAL_GLOSSARY_TERMS,
          ...EXTRA_GLOSSARY_TERMS,
        ];
        await db.insert(glossaryTerms).values(
          allGlossary.map((g, idx) => ({
            term: g.term,
            literal: g.literal,
            explanation: g.explanation,
            source: g.source,
            categoryTag: g.categoryTag,
            sortOrder: idx + 1,
          }))
        );
      }

      // 3. Episodes (18 total across 3 Seasons)
      const [{ count: episodeCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(episodes);

      if (episodeCount === 0) {
        const season1Episodes = INITIAL_EPISODES.map((ep) => {
          const meta = SEASON_1_META[ep.episodeNumber] ?? {
            seasonNumber: 1,
            keyTakeaway: "",
            cliffhanger: "",
          };
          return {
            ...ep,
            seasonNumber: meta.seasonNumber,
            seasonTitle: "第一季：被距离与封锁遮蔽的岛屿",
            keyTakeaway: meta.keyTakeaway,
            cliffhanger: meta.cliffhanger,
          };
        });

        const allEpisodes = [...season1Episodes, ...EXTRA_EPISODES];

        for (const ep of allEpisodes) {
          const [createdEp] = await db
            .insert(episodes)
            .values({
              seasonNumber: ep.seasonNumber,
              episodeNumber: ep.episodeNumber,
              seasonTitle: ep.seasonTitle,
              title: ep.title,
              subtitle: ep.subtitle,
              status: ep.status,
              targetDuration: ep.targetDuration,
              keyTakeaway: ep.keyTakeaway,
              openingHook: ep.openingHook,
              narrativeArc: ep.narrativeArc,
              bRollIdeas: ep.bRollIdeas,
              cliffhanger: ep.cliffhanger,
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
      }

      // 4. Figures & Street Archetypes (16 total)
      const [{ count: figuresCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(figures);

      if (figuresCount === 0) {
        await db.insert(figures).values(
          INITIAL_FIGURES.map((fig, idx) => ({
            name: fig.name,
            spanishName: fig.spanishName ?? null,
            roleTag: fig.roleTag,
            lifespan: fig.lifespan,
            era: fig.era,
            debutEpisodeNumber: fig.debutEpisodeNumber,
            tagline: fig.tagline,
            bioSummary: fig.bioSummary,
            dramaticContrast: fig.dramaticContrast,
            famousQuote: fig.famousQuote ?? null,
            sources: fig.sources,
            isStarred: Boolean(fig.isStarred),
            creatorNote: "",
            isCustom: false,
            sortOrder: idx + 1,
          }))
        );
      }

      // 5. Narrative Threads (6 total)
      const [{ count: threadCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(narrativeThreads);

      if (threadCount === 0) {
        await db.insert(narrativeThreads).values(
          INITIAL_NARRATIVE_THREADS.map((t, idx) => ({
            code: t.code,
            title: t.title,
            colorHex: t.colorHex,
            coreQuestion: t.coreQuestion,
            keyMilestones: t.keyMilestones,
            creatorNote: "",
            sortOrder: idx + 1,
          }))
        );
      }
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}

function yearStartOf(label: string): number | null {
  const m = label.match(/(1[89]\d{2}|20\d{2})/);
  return m ? Number(m[1]) : null;
}

export async function getFullDossierData(): Promise<{
  items: DossierItem[];
  glossary: GlossaryEntry[];
  episodes: EpisodeWithItems[];
  figures: FigureEntry[];
  threads: NarrativeThreadEntry[];
}> {
  await ensureSeeded();

  const [
    rawItems,
    rawGlossary,
    rawEpisodes,
    rawLinks,
    rawFigures,
    rawThreads,
  ] = await Promise.all([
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
      .orderBy(
        asc(episodes.seasonNumber),
        asc(episodes.episodeNumber),
        asc(episodes.id)
      ),
    db
      .select()
      .from(episodeItems)
      .orderBy(asc(episodeItems.position), asc(episodeItems.id)),
    db
      .select()
      .from(figures)
      .orderBy(asc(figures.sortOrder), asc(figures.id)),
    db
      .select()
      .from(narrativeThreads)
      .orderBy(asc(narrativeThreads.sortOrder), asc(narrativeThreads.id)),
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

  // 网页按年代先后展示，无年份的文化/日常切片统一排到时间线末尾
  items.sort((a, b) => {
    const ya = yearStartOf(a.yearLabel);
    const yb = yearStartOf(b.yearLabel);
    if (ya === null && yb === null) return a.sortOrder - b.sortOrder;
    if (ya === null) return 1;
    if (yb === null) return -1;
    return ya !== yb ? ya - yb : a.sortOrder - b.sortOrder;
  });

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
    seasonNumber: ep.seasonNumber,
    episodeNumber: ep.episodeNumber,
    seasonTitle: ep.seasonTitle,
    title: ep.title,
    subtitle: ep.subtitle,
    status: ep.status as EpisodeStatus,
    targetDuration: ep.targetDuration,
    keyTakeaway: ep.keyTakeaway,
    openingHook: ep.openingHook,
    narrativeArc: ep.narrativeArc,
    bRollIdeas: ep.bRollIdeas,
    cliffhanger: ep.cliffhanger,
    items: linksByEpisode.get(ep.id) ?? [],
  }));

  const hydratedFigures: FigureEntry[] = rawFigures.map((f) => ({
    id: f.id,
    name: f.name,
    spanishName: f.spanishName,
    roleTag: f.roleTag as FigureRoleTag,
    lifespan: f.lifespan,
    era: f.era as EraId,
    debutEpisodeNumber: f.debutEpisodeNumber,
    tagline: f.tagline,
    bioSummary: f.bioSummary,
    dramaticContrast: f.dramaticContrast,
    famousQuote: f.famousQuote,
    sources: f.sources ?? [],
    isStarred: f.isStarred,
    creatorNote: f.creatorNote,
    isCustom: f.isCustom,
    sortOrder: f.sortOrder,
  }));

  const hydratedThreads: NarrativeThreadEntry[] = rawThreads.map((t) => ({
    id: t.id,
    code: t.code,
    title: t.title,
    colorHex: t.colorHex,
    coreQuestion: t.coreQuestion,
    keyMilestones: t.keyMilestones ?? [],
    creatorNote: t.creatorNote,
    sortOrder: t.sortOrder,
  }));

  return {
    items,
    glossary,
    episodes: hydratedEpisodes,
    figures: hydratedFigures,
    threads: hydratedThreads,
  };
}
