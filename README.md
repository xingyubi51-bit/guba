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
- `legacy/`：初版 Vite 单文件静态网站备份（可独立 `npm install && npm run dev` 运行）
