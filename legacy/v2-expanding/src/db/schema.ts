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
  episodeNumber: integer("episode_number").notNull(),
  seasonTitle: text("season_title").notNull().default("第一季：走近古巴"),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull().default(""),
  status: text("status").notNull().default("planning"), // 'planning' | 'scripting' | 'filming' | 'published'
  targetDuration: text("target_duration").notNull().default("18–25 分钟"),
  openingHook: text("opening_hook").notNull().default(""),
  narrativeArc: text("narrative_arc").notNull().default(""),
  bRollIdeas: text("b_roll_ideas").notNull().default(""),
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

export type ChecklistItemRow = typeof checklistItems.$inferSelect;
export type GlossaryTermRow = typeof glossaryTerms.$inferSelect;
export type EpisodeRow = typeof episodes.$inferSelect;
export type EpisodeItemRow = typeof episodeItems.$inferSelect;
