import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

export interface SourceCitation {
  name: string;
  note: string;
  url?: string;
}

export interface ThreadMilestone {
  era: string;
  point: string;
}

export const checklistItems = pgTable("checklist_items", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  yearLabel: text("year_label").notNull(),
  era: text("era").notNull(), // 'pre-1959' | '1959-1969' | '1970-1989' | '1990-2007' | '2008-2020' | '2021-2026'
  category: text("category").notNull(), // 'history' | 'daily' | 'culture' | 'recent'
  title: text("title").notNull(),
  spanishTerm: text("spanish_term"),
  audienceHook: text("audience_hook").notNull(),
  summary: text("summary").notNull(),
  details: jsonb("details").$type<string[]>().notNull(),
  perspectives: text("perspectives"),
  sources: jsonb("sources").$type<SourceCitation[]>().notNull(),
  tags: jsonb("tags").$type<string[]>().notNull(),
  isChecked: boolean("is_checked").notNull().default(false),
  isStarred: boolean("is_starred").notNull().default(false),
  creatorNote: text("creator_note").notNull().default(""),
  isCustom: boolean("is_custom").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const glossaryTerms = pgTable("glossary_terms", {
  id: serial("id").primaryKey(),
  term: text("term").notNull(),
  literal: text("literal").notNull(),
  explanation: text("explanation").notNull(),
  source: text("source").notNull(),
  categoryTag: text("category_tag").notNull().default("街头日常"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const episodes = pgTable("episodes", {
  id: serial("id").primaryKey(),
  seasonNumber: integer("season_number").notNull().default(1),
  episodeNumber: integer("episode_number").notNull(),
  seasonTitle: text("season_title").notNull().default("第一季：百年岛屿与革命熔炉"),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  status: text("status").notNull().default("planning"), // 'planning' | 'scripting' | 'filming' | 'published'
  targetDuration: text("target_duration").notNull().default("18–25 分钟"),
  keyTakeaway: text("key_takeaway").notNull().default(""),
  openingHook: text("opening_hook").notNull().default(""),
  narrativeArc: text("narrative_arc").notNull().default(""),
  bRollIdeas: text("b_roll_ideas").notNull().default(""),
  cliffhanger: text("cliffhanger").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const episodeItems = pgTable("episode_items", {
  id: serial("id").primaryKey(),
  episodeId: integer("episode_id")
    .notNull()
    .references(() => episodes.id, { onDelete: "cascade" }),
  checklistItemId: integer("checklist_item_id")
    .notNull()
    .references(() => checklistItems.id, { onDelete: "cascade" }),
  position: integer("position").notNull().default(0),
  segmentRole: text("segment_role").notNull().default("主线叙事"),
  angleNote: text("angle_note").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const figures = pgTable("figures", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  spanishName: text("spanish_name"),
  roleTag: text("role_tag").notNull().default("历史关键人物"), // '历史关键人物' | '冷战博弈者' | '文化思想符号' | '当代民间群像'
  lifespan: text("lifespan").notNull().default(""),
  era: text("era").notNull().default("1959-1969"),
  debutEpisodeNumber: integer("debut_episode_number"),
  tagline: text("tagline").notNull(),
  bioSummary: text("bio_summary").notNull(),
  dramaticContrast: text("dramatic_contrast").notNull(),
  famousQuote: text("famous_quote"),
  sources: jsonb("sources").$type<SourceCitation[]>().notNull(),
  isStarred: boolean("is_starred").notNull().default(false),
  creatorNote: text("creator_note").notNull().default(""),
  isCustom: boolean("is_custom").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const narrativeThreads = pgTable("narrative_threads", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  colorHex: text("color_hex").notNull().default("#C44D34"),
  coreQuestion: text("core_question").notNull(),
  keyMilestones: jsonb("key_milestones").$type<ThreadMilestone[]>().notNull(),
  creatorNote: text("creator_note").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ChecklistItemRow = typeof checklistItems.$inferSelect;
export type GlossaryTermRow = typeof glossaryTerms.$inferSelect;
export type EpisodeRow = typeof episodes.$inferSelect;
export type EpisodeItemRow = typeof episodeItems.$inferSelect;
export type FigureRow = typeof figures.$inferSelect;
export type NarrativeThreadRow = typeof narrativeThreads.$inferSelect;
