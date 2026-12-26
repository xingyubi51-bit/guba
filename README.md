# guba · 古巴全景档案与长系列策划台

面向超长系列科普与纪实内容创作的古巴全景数据库、民间高频词典与分集策划工作台（1898–2026 历史事件与民间日常观察）。

## 技术栈

- Next.js 16 + React 19 + TypeScript + Tailwind CSS 4
- Drizzle ORM + PostgreSQL（`pg`）

## 本地运行

1. 准备 PostgreSQL 数据库，并设置环境变量 `DATABASE_URL`，例如：

   ```bash
   export DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
   ```

2. 安装依赖并启动：

   ```bash
   npm install
   npm run dev
   ```

3. 初始化表结构与种子数据（见 `src/db/schema.ts`、`src/db/seed.ts`）。

## 目录说明

- `src/app/`：页面与 API 路由（dossier、episodes、items、glossary、health）
- `src/components/`：工作台、清单卡片、分集策划、词典、时间线矩阵等组件
- `src/data/initialCubaData.ts`：古巴全景初始数据
- `src/db/`：Drizzle schema、数据库连接与种子脚本
- `src/lib/cubaMeta.ts`：元数据
- `legacy/v2-expanding/`：上一版（扩展版）完整快照，作版本留底
- `legacy/`：初版 Vite 单文件静态网站备份（可独立 `npm install && npm run dev` 运行）

## 版本演进

1. `legacy/`：初版 Vite + Tailwind 单文件静态站（1959–2026 清单）。
2. `legacy/v2-expanding/`：Next.js + PostgreSQL 全栈工作台（1898–2026 档案与分集策划）。
3. 当前根目录：丰富版，在上一版基础上新增人物档案（`figures`）、叙事线索（`threads`）、`cubaItemsExtra.ts`（+24 条事件）与 `cubaSeriesExpansion.ts`（扩展剧集/词典），数据库 seed 与前端工作台同步升级。

## 素材与字幕（写稿 / 选片用）

- `分集与事件编号对照.md`：总共 64 集，一集一个事件编号，分三季（1–22 / 23–44 / 45–64）；工作台分集与写稿顺序均以此为准。
- `事件时间线_按年代排序.md`：64 集按年代排列的集号、事件编号与事件对照表。
- `原18集策划留底.md`：拆成 64 集之前的打包式分集策划，仅作叙事框架参考。
- `素材主题索引_给写稿AI.md`：按情景主题梳理的选片地图，含逐片关键片段时间戳与选用建议。
- `分段内容速览.md`：按每 8 分钟一段抽取代表句，快速判断某段时间讲什么；精确对白查同名 SRT。
- `字幕覆盖清单.md`：51 部视频与字幕文件的对应关系、来源与语言。
- `字幕质量体检.md`：识别质量筛查，标注需对照画面的片子。
- `bili/`、`youtube/`、`asr/`：与本地 `D:/work/古巴字幕/` 同名的 60 个 SRT 字幕文件，索引中的相对路径可直接对照。
