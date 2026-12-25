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
