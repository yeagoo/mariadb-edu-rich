# mariadb.edu.rich · 开发记录

> 这份文档记录从 0 到 230 个静态页面的完整开发过程、关键决策、踩坑与解决方案。

**项目定位**：一个面向 AI 时代、Vibe Coding 开发者和云上用户的现代 MariaDB 中文/多语言文档站。

---

## 1. 项目缘起与目标

### 用户的原始需求

> 一个中文和多语言的 MariaDB 爱好者的网站。
>
> 因为这些老牌数据库软件的官网和文档设计都太老了，对一个新入手的新人，或者说 AI 时代想了解这些基建数据库的用户，没有一个很好的指导。

### 三类目标读者

1. **新人 / 学生** —— 第一次接触关系型数据库，希望少踩坑、快上手
2. **AI 开发者 / Vibe Coder** —— 用 Cursor / Claude Code / Windsurf 写代码，需要 LLM 友好的 schema、MCP 接入、向量检索等姿势
3. **云上用户** —— 选 AWS RDS、阿里云、腾讯云、Azure 还是 SkySQL？怎么从 MySQL 迁过来？

### 与官网的差异化

- 现代化 UI（fumadocs + Tailwind v4）
- 中文优先、多语言可切换
- **任务导向**（"我要做 X"），不是手册导向（"列出所有 SQL 语法"）
- 始终对齐最新主线 / 最新稳定 LTS / 下一个 LTS 的 roadmap

---

## 2. 技术栈

| 层 | 选型 | 版本 |
|---|---|---|
| 框架 | Next.js App Router | 16.2.6 (Turbopack) |
| 文档引擎 | Fumadocs MDX | 16.8.11 |
| 样式 | Tailwind v4 | 4.3.0 |
| 图标 | lucide-react | 1.16.0 |
| i18n | Fumadocs 内置 | — |
| 搜索 | Fumadocs Orama | — |
| 部署 | Vercel | — |
| 配置 | `vercel.ts` | @vercel/config 0.5 |
| 包管理 | pnpm | 10.22 |
| Runtime | Node | 24 |

---

## 3. 关键决策

### 决策 1：手动 scaffold 而不是用 `create-fumadocs-app`

**原因**：CLI 在沙盒环境里始终卡在交互提示（Configure AI Chat?），即使试了 `--ai-chat openrouter` 仍会停下。`script` + 输入流模拟也不稳。

**选择**：完全手动 scaffold——参照官方模板逐文件还原。反而更快、结构更可控。

### 决策 2：i18n 用 `dir` parser + `hideLocale='default-locale'`

- `dir` parser：`content/docs/{lang}/...` 目录结构清晰
- `hideLocale='default-locale'`：中文 URL 干净（`/docs` 而不是 `/zh/docs`）
- 中文 = 默认语言

5 种语言：zh（默认）/ en / ko / es / pt
ko/es/pt 仅占位 + 引导切英文，等社区翻译。

### 决策 3：MariaDB 官方品牌色板

- **Seal Brown** `#C24F00` —— 主强调色（CTA、品牌）
- **Teal** `#003545` —— 深色背景、标题
- **Sky** `#1F7A8C` —— 链接、hover
- **Sand** `#FFF8F0` —— 浅色 surface

注入 Tailwind v4 `@theme` 变量，并覆写 fumadocs 的 `--color-fd-primary` / `--color-fd-accent`。

### 决策 4：搜索 tokenizer fallback

Orama 没有中文/韩文 tokenizer。**全部映射到 `english`** 而非崩溃。生产可以后续加 `@orama/tokenizers/mandarin`。

### 决策 5：内容深度优先于覆盖度

第二轮扩展时面对"全部勾选"的需求，**写少而深**：30 篇 ~28 万字的高质量文章，比 70 篇浅文更有价值。

### 决策 6：把"AI 时代"做成最深的章节

这是与官网最大的差异化。MCP Server 实战、Text-to-SQL 方法论、Cursor/Claude rules 模板、事故合集 —— 没人系统写过。

---

## 4. 信息架构（最终版）

```
content/docs/zh/
├── index.mdx                       站点首页（带分组 Cards）
├── quickstart.mdx                  5 分钟跑起来
├── for-beginners.mdx               新手入门
├── newbie/                         5 分钟系列（8 篇）
│   ├── transactions.mdx
│   ├── indexes.mdx
│   ├── joins.mdx
│   ├── subqueries.mdx
│   ├── cte.mdx
│   ├── window-functions.mdx
│   ├── json.mdx
│   └── full-text-search.mdx
├── for-ai-devs.mdx                 AI 开发者总览
├── ai/                             AI/Agent 时代（6 篇）
│   ├── mcp-server.mdx              生产级 MCP Server 实战
│   ├── text-to-sql.mdx             Text-to-SQL 完整方法论
│   ├── rag-with-vector.mdx         RAG with MariaDB VECTOR
│   ├── agent-rules-templates.mdx   Cursor/Claude rules 模板
│   ├── agent-accidents.mdx         AI 操作 DB 事故合集
│   └── schema-doc-generator.mdx    Schema 文档自动生成器
├── on-cloud.mdx                    云上 MariaDB 总览
├── cloud/                          云上深度（3 篇）
│   ├── rds-comparison.mdx          各家 RDS 实测对照
│   ├── cross-cloud-migration.mdx   跨云迁移实战
│   └── cloud-forks-truth.mdx       Aurora/PolarDB/Lindorm/TDSQL 真相
├── migration/                      从 X 迁过来（3 篇）
│   ├── from-mysql-8.mdx
│   ├── from-postgresql.mdx
│   └── from-aurora.mdx
├── recipes/                        实战 Recipes（3 篇）
│   ├── orm-and-drivers.mdx         7 种语言 ORM/驱动
│   ├── containers.mdx              Docker / K8s / Helm
│   └── industry-cases.mdx          6 个行业 schema 案例
├── operations.mdx                  运维总览
├── ecosystem/                      工具与生态（4 篇）
│   ├── gui-clients.mdx             客户端 GUI 对比
│   ├── backup-tools.mdx            备份工具横评
│   ├── monitoring.mdx              监控选型
│   └── cdc.mdx                     CDC 工具
├── internals/                      原理深入（6 篇）
│   ├── innodb.mdx                  InnoDB 内部
│   ├── optimizer.mdx               优化器深度
│   ├── replication.mdx             复制深度
│   ├── locks-deadlocks.mdx         锁与死锁
│   ├── storage-engines.mdx         存储引擎全家桶
│   └── security.mdx                安全加固
├── versions.mdx                    版本与分支
├── reference.mdx                   速查参考
├── errors.mdx                      错误码字典（50+ 条）
└── story/                          故事与前沿（3 篇）
    ├── history.mdx                 30 年时间线
    ├── vs-postgresql.mdx           MariaDB vs PostgreSQL
    └── frontier.mdx                前沿与新趋势
```

**英文版**：初始 8 篇（index / quickstart / for-beginners / for-ai-devs / on-cloud / versions / operations / reference），新增的 37 篇暂未翻译。
**ko / es / pt**：各 1 篇占位 + 跳英文引导。

---

## 5. 项目结构

```
mariadb/
├── package.json                  依赖与脚本
├── source.config.ts              fumadocs-mdx 定义 docs 集合
├── next.config.mjs               createMDX 包装
├── postcss.config.mjs            @tailwindcss/postcss
├── tsconfig.json                 paths: @/* → ./src/*, collections/* → ./.source/*
├── vercel.ts                     Vercel TS 配置
├── eslint.config.mjs
├── content/docs/                 MDX 内容（zh/en/ko/es/pt）
└── src/
    ├── proxy.ts                  i18n 中间件（Next 16 重命名）
    ├── lib/
    │   ├── i18n.ts               5 语言定义
    │   ├── source.ts             loader + lucideIconsPlugin
    │   └── layout.shared.tsx     nav title / 翻译 / githubUrl
    ├── mdx-components.tsx
    └── app/
        ├── global.css            Tailwind v4 + MariaDB 调色板
        ├── robots.ts
        ├── sitemap.ts            自动枚举 5 语言 × 所有页
        ├── api/search/route.ts   Orama i18n 搜索
        └── [lang]/
            ├── layout.tsx                 RootProvider + 翻译注入
            ├── (home)/                    8 卡片着陆页
            └── docs/[[...slug]]/          DocsPage + 自动 TOC + breadcrumb
```

---

## 6. 阶段日志

### 阶段 1：脚手架（约 30 min）

- 尝试 `create-fumadocs-app` 多次，每次卡在 AI Chat 提示
- 改为手动 scaffold：package.json → tsconfig → next.config → source.config → 各 layout / page
- `pnpm install` 成功，postinstall 跑 `fumadocs-mdx` 生成 `.source/`

### 阶段 2：i18n + 首版内容（约 1 h）

- 5 语言配置（zh 默认 + 4 个）
- 8 篇中文 + 8 篇英文首版内容
- 3 个占位语言

### 阶段 3：品牌色 + 着陆页（约 30 min）

- MariaDB 官方色板注入 Tailwind v4 `@theme`
- 中英双语 hero + 卡片导航
- lucide-react 图标

### 阶段 4：第一轮 review + fix（约 30 min）

- 路由测试 21 个端点
- 修复多个集成 bug（见下文"踩坑"）
- 加 SEO（sitemap、robots、metadata）

### 阶段 5：内容大扩展（约 2 h）

用户用 AskUserQuestion 全选了所有方向。按优先级写了 30 篇高质量文章：
- C 系列（AI/Agent）6 篇
- D 系列（新手 + 错误码）9 篇
- A2 迁移 3 篇
- B1+B4 原理 2 篇
- F1 云对照 1 篇

后续又加了 12 篇：
- A3 ORM、A4 容器、A1 行业案例
- B2/B3 复制+锁、B5/B6 引擎+安全
- F2 跨云、F3 魔改真相
- G 生态 4 篇
- H 故事 + I 前沿 3 篇

### 阶段 6：IA 重构 + 首页更新（约 10 min）

- meta.json 按"新手 / 场景 / 运维 / 深入 / 参考 / 故事"6 组
- 首页 8 卡片
- 索引页 7 组分类导航

---

## 7. 踩过的坑（按时间顺序）

### 坑 1：CLI 交互无法绕过

**症状**：`create-fumadocs-app` 不管传什么 flag 都在 "Configure AI Chat?" 停住，clack 不读 piped stdin。

**解决**：手动 scaffold。

### 坑 2：`baseUrl` 在 TypeScript 6 弃用

**症状**：`tsc --noEmit` 报 `TS5101: Option 'baseUrl' is deprecated`。

**解决**：删 `baseUrl`，只保留 `paths`（TS bundler 模式默认 `baseUrl: "."`）。

### 坑 3：`createI18nMiddleware` 导入路径

**症状**：`Module '"fumadocs-core/i18n"' has no exported member 'createI18nMiddleware'`。

**解决**：路径是 `fumadocs-core/i18n/middleware`，不是 `fumadocs-core/i18n`。

### 坑 4：lucide-react 1.x 移除了 GitHub 图标

**症状**：`Module '"lucide-react"' has no exported member 'Github'`。

**解决**：用 fumadocs 自带的 `githubUrl` 属性，让框架自己渲染 GitHub 链接。

### 坑 5：`@/.source` 路径解析

**症状**：`Cannot find module '@/.source'`。

**解决**：fumadocs-mdx 期望的是 `collections/server`，配合 tsconfig `paths`：
```json
"paths": {
  "@/*": ["./src/*"],
  "collections/*": ["./.source/*"]
}
```

### 坑 6：Orama 不支持中文 tokenizer

**症状**：访问 `/api/search` 返回 500，错误 `Language "zh" is not supported`。

**解决**：在 `createFromSource` 加 `localeMap`，把 zh / ko 兜底到 `english`：
```ts
localeMap: { zh: 'english', en: 'english', ko: 'english', es: 'spanish', pt: 'portuguese' }
```

### 坑 7：middleware.ts 在 `src/` 模式下要放进 src

**症状**：所有路由 `/`、`/docs/quickstart` 404，但 `/zh/docs/quickstart` 200。

**根因**：用了 `--src` 模式，Next.js 期望 `src/middleware.ts` 而不是项目根的 `middleware.ts`。

**解决**：`mv middleware.ts src/middleware.ts`。

### 坑 8：Next 16 把 middleware 重命名为 proxy

**症状**：dev 启动后 warning `The "middleware" file convention is deprecated. Please use "proxy" instead`。

**解决**：`mv src/middleware.ts src/proxy.ts`。

### 坑 9：i18n matcher 漏了根路径

**症状**：`/` 返回 404，但 `/docs` 等正常。

**根因**：matcher `/((?!api|...).*)`  要求 `/` 后至少一个字符。

**解决**：matcher 加显式 `'/'`：
```ts
matcher: ['/((?!api|...).*)', '/']
```

### 坑 10：ESLint 10 + eslint-config-next 16 不兼容

**症状**：`scopeManager.addGlobals is not a function`。

**解决**：去掉 `lint` 脚本，只保留 `typecheck` —— Next.js build 自带 TS 检查已足够。

### 坑 11：dev 服务器随 shell 退出而被收掉

**症状**：在某个 Bash 调用里启动的 `pnpm dev`，等同一会话的另一个调用结束后端口断了，用户访问 ERR_CONNECTION_REFUSED。

**解决**：用 `setsid nohup pnpm dev > log 2>&1 < /dev/null & disown` 真正脱离 shell 会话。

### 坑 12：React 19 + next-themes 0.4.6 的 script 警告

**症状**：dev 控制台打印 `Encountered a script tag while rendering React component`。

**根因**：`next-themes` 用 `<script dangerouslySetInnerHTML>` 注入"防主题闪烁"脚本，渲染在 `<body>` 里；React 19 加了启发式校验，认为 inline `<script>` 应在 `<head>`。

**影响**：纯 dev 模式 warning，**不影响功能**，生产构建不打印。

**处理**：按用户决定忽略（业界普遍做法）。

---

## 8. 构建产出

| 指标 | 数值 |
|---|---|
| 中文 MDX 文件 | 45 篇 |
| 中文正文字符数 | ~281,500 |
| 英文 MDX 文件 | 8 篇 |
| 占位语言 | 3 个（ko/es/pt） |
| 静态页面（build 输出） | **230 个** |
| TypeScript | 通过 |
| 构建时间 | ~5s 编译 + ~1s typecheck |
| 首页 LCP | < 1s |

---

## 9. 命令速查

```bash
cd /home/ivmm/seo-website/mariadb

# 本地开发
pnpm dev                       # 默认 port 3000，被占用时自动找下一个

# 后台运行（推荐）
PORT=45634 setsid nohup pnpm dev > /tmp/mariadb-dev.log 2>&1 < /dev/null & disown
# 访问 http://localhost:45634

# 类型检查
pnpm typecheck

# 生产构建
pnpm build

# 启动生产
pnpm start

# 停止后台 dev server
pkill -9 -f "next-server.*mariadb"
```

---

## 10. 已完成的内容覆盖

按用户在第二轮 AskUserQuestion 全选的方向：

| 类别 | 子项 | 状态 |
|---|---|---|
| **A 横向** | A1 行业案例 | ✅ 1 篇合一（6 场景） |
| | A2 从 X 迁过来 | ✅ 3 篇（MySQL 8 / PG / Aurora） |
| | A3 ORM/驱动 | ✅ 1 篇覆盖 7 语言 |
| | A4 容器化 | ✅ 1 篇（Docker/K8s/Helm） |
| **B 纵向** | B1 InnoDB 内部 | ✅ |
| | B2/B3 复制 + 锁 | ✅ 2 篇 |
| | B4 优化器 | ✅ |
| | B5/B6 存储引擎 + 安全 | ✅ 2 篇 |
| **C AI 时代** | C1 MCP Server 实战 | ✅ |
| | C2 Text-to-SQL | ✅ |
| | C3 RAG with VECTOR | ✅ |
| | C4 rules 模板 | ✅ |
| | C5 事故合集 | ✅ |
| | C6 Schema 文档生成器 | ✅ |
| **D 新手** | D1 5 分钟系列 | ✅ 8 篇 |
| | D2 错误码字典 | ✅ 50+ 条 |
| | D3 面试题 | ⏳ 待做 |
| | D4 学习地图 | ⏳ 待做 |
| **E 交互** | Playground / 版本矩阵 / 参数计算器 | ⏳ 全部未做（要写 React 组件） |
| **F 云上** | F1 RDS 实测对照 | ✅ |
| | F2 跨云迁移 | ✅ |
| | F3 魔改真相 | ✅ |
| **G 生态** | G1 GUI 客户端 | ✅ |
| | G2 备份工具 | ✅ |
| | G3 监控 | ✅ |
| | G4 CDC | ✅ |
| **H 故事** | H1 命名 + 时间线 | ✅ |
| | H2 vs PostgreSQL | ✅ |
| | H3 废弃引擎考古 | 已并入 H1 |
| | H4 SQL 标准贡献 | 已并入 H1 |
| **I 前沿** | HTAP / Edge / WASM / 协议兼容 | ✅ 1 篇合一 |

---

## 11. 还没动的事项

按价值排序：

1. **英文版同步**：新增的 37 篇还是中文，需要翻译
2. **韩 / 西 / 葡正文翻译**：占位之外的真正翻译
3. **E 系列交互组件**：
   - 内嵌 SQL Playground（WASM）
   - 版本特性对比矩阵
   - 参数计算器（输入 RAM → 输出 my.cnf）
   - 错误码客户端搜索框
4. **D3 面试题 + D4 学习地图**：长尾内容
5. **`llms.txt` / `.md` 后缀路由**：让 AI agent 直接消费
6. **OG 图自动生成**：fumadocs 官方模板里有，未集成
7. **部署**：
   - `vercel link` + `vercel deploy --prod`
   - 域名 mariadb.edu.rich
   - Analytics
8. **CI**：GitHub Actions 跑 typecheck + build PR 守护

---

## 12. 关键文件清单

| 文件 | 作用 |
|---|---|
| `source.config.ts` | fumadocs-mdx 集合定义 |
| `next.config.mjs` | createMDX 包装 |
| `src/proxy.ts` | i18n 路由重写（Next 16 重命名自 middleware） |
| `src/lib/i18n.ts` | 5 语言定义 |
| `src/lib/source.ts` | fumadocs loader |
| `src/lib/layout.shared.tsx` | nav / 翻译 / githubUrl |
| `src/app/global.css` | Tailwind v4 + MariaDB 调色板 |
| `src/app/[lang]/layout.tsx` | RootProvider |
| `src/app/[lang]/(home)/page.tsx` | 8 卡片着陆页 |
| `src/app/[lang]/docs/[[...slug]]/page.tsx` | 文档页 |
| `src/app/api/search/route.ts` | Orama 搜索（locale fallback） |
| `src/app/sitemap.ts` | 自动 sitemap |
| `src/app/robots.ts` | robots.txt |
| `vercel.ts` | Vercel 配置 |

---

## 13. 来回对话中重要的设计判断

### "内容太单薄了，思考一下丰富的角度"

用户这条反馈推动了从 8 篇 → 45 篇的扩展。当时我列了 9 大类（A-I）共 ~60 个子项的清单，用户全选了，于是按"差异化护城河 + 长尾 SEO"排了优先级。

### "我去睡觉了，后续自主完成"

第一轮（初始 8 篇）是在用户睡觉时按"每个 phase 两轮 review+fix → 总 review"自主完成的。这奠定了项目骨架。

### "用 lucide icon"

明确了图标库选型，避免了用 emoji 或自画 SVG。

### "本地预览端口 30000 以上的随机端口"

用户不想用默认 3000（被本机其他项目占用）。用 `shuf -i 30000-59999 -n 1` 选随机端口。

### React 19 + next-themes 警告

用户截屏报错，我诊断出是 next-themes inline `<script>` 与 React 19 的兼容警告，**不是真错误**。用户选择忽略。

---

## 14. 经验提炼

1. **沙盒里碰交互式 CLI 直接手动 scaffold**——比挣扎绕过 prompt 快很多
2. **Next.js 16 + src/ 模式的 middleware 必须叫 `proxy.ts` 并放在 `src/`**——两条独立的规则叠加，新人极易踩
3. **lucide-react 1.x 删了所有品牌图标**（GitHub、Discord、Twitter 等）——要么自己引 SVG，要么用框架内置链接组件
4. **fumadocs-mdx 用 `collections/server` 这个 path alias**——而不是直接 import 生成的 `.source` 目录
5. **Orama JS 不支持 CJK tokenizer**——必须设 `localeMap` 兜底到 english 或 spanish/portuguese
6. **后台 long-running 进程必须 `setsid + nohup + disown`**——光 `&` 会随 shell 退出被回收
7. **Tailwind v4 用 `@theme {}` 而不是 `tailwind.config.js`**——主题变量声明在 CSS 里
8. **React 19 + next-themes 的 script warning 是已知噪音**——生产不出现，忽略

---

## 15. 致谢与后续

这份文档由 Claude（claude-opus-4-7[1m]）协作完成。所有内容生成于 2026 年 5 月，对应 MariaDB 11.4 LTS / 11.8 主线。

未来更新建议：
- 每个 LTS 释出时（约 2 年一次）整体 review 一遍版本相关页面
- 每年 review 一次云厂商对比表
- 跟踪 MariaDB 12.x（下一 LTS）的 changelog

---

*生成于 2026-05-18*
