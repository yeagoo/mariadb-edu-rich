# mariadb.edu.rich

A modern, multilingual MariaDB knowledge base built with [Fumadocs](https://fumadocs.dev) on Next.js 16.

- **Primary language:** Chinese (`/`)
- **Additional:** English (`/en`), with Korean / Spanish / Portuguese placeholders
- **Brand palette:** MariaDB Seal Brown `#C24F00`, Teal `#003545`, Sky `#1F7A8C`
- **Stats:** 45 中文文章 · ~28 万字符 · 230 个静态页面

> 📓 完整开发过程、决策、踩坑、内容架构见 **[DEVELOPMENT.md](./DEVELOPMENT.md)**

## Local dev

```bash
pnpm install
pnpm dev
# 默认 port 3000；被占时自动找下一个
```

后台跑（推荐 —— 不会随 shell 退出被收掉）：

```bash
PORT=45634 setsid nohup pnpm dev > /tmp/mariadb-dev.log 2>&1 < /dev/null & disown
# 访问 http://localhost:45634
```

停掉：

```bash
pkill -9 -f "next-server.*mariadb"
```

## Build & verify

```bash
pnpm typecheck        # tsc --noEmit
pnpm build            # Next 生产构建
pnpm start            # 跑生产
```

## Project layout

```
src/
  app/
    global.css                       Tailwind v4 + MariaDB brand tokens
    sitemap.ts                       自动枚举 5 语言 × 所有页
    robots.ts
    [lang]/
      layout.tsx                     RootProvider with i18n
      (home)/                        8 卡片着陆页
      docs/[[...slug]]/              文档页（自动 TOC + breadcrumb）
    api/search/route.ts              Orama i18n search (locale fallback)
  lib/
    i18n.ts                          Languages: zh (default), en, ko, es, pt
    source.ts                        fumadocs loader + lucideIconsPlugin
    layout.shared.tsx                Nav + translations + githubUrl
  mdx-components.tsx
  proxy.ts                           Next 16: locale rewrite middleware
content/docs/
  zh/  en/  ko/  es/  pt/            MDX content, dir-parser i18n
source.config.ts                     fumadocs-mdx config
next.config.mjs                      createMDX wrapper
vercel.ts                            Vercel deployment config
DEVELOPMENT.md                       📓 详细开发记录
```

## Content map

中文（45 篇 / 主力）：

| 区 | 内容 |
|---|---|
| 入门 | quickstart · for-beginners · 5 分钟系列（事务/索引/JOIN/子查询/CTE/窗口/JSON/全文）|
| AI/Agent | MCP Server · Text-to-SQL · RAG with VECTOR · Cursor/Claude rules · 事故合集 · Schema 文档生成器 |
| 云上 | RDS 实测对照 · 跨云迁移 · Aurora/PolarDB/Lindorm/TDSQL 真相 |
| 迁移 | from MySQL 8 / PostgreSQL / Aurora |
| 实战 | 7 语言 ORM · Docker/K8s · 6 行业 schema |
| 原理 | InnoDB · 优化器 · 复制 · 锁与死锁 · 存储引擎 · 安全加固 |
| 生态 | GUI 客户端 · 备份工具 · 监控 · CDC |
| 参考 | 错误码字典 50+ · 速查 · 版本与分支 |
| 故事 | 30 年时间线 · vs PostgreSQL · 前沿趋势 |

英文 8 篇（初版），ko/es/pt 各 1 篇占位。

## Deploy

```bash
vercel link
vercel deploy --prod
# 域名: mariadb.edu.rich
```

> Vercel CLI 老版本可能漏特性，建议 `pnpm add -g vercel@latest` 升到最新。

## Contributing

PRs welcome — translations (ko / es / pt → 正文)、英文同步、纠错、新主题。

See [DEVELOPMENT.md](./DEVELOPMENT.md) for full project history and design decisions.
