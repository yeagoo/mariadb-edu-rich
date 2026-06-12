import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Cloud,
  GitBranch,
  Sparkles,
  Database,
  BookOpen,
  Layers,
  ShieldAlert,
  Wrench,
  History,
} from 'lucide-react';

const t = {
  zh: {
    badge: '社区驱动 · 中文优先 · 永远是最新版本',
    title: 'MariaDB，重新讲一遍。',
    subtitle:
      '为 AI 时代、Vibe Coding 开发者和云上用户打造的现代 MariaDB 知识库。覆盖最新主线、稳定 LTS 与未来版本，附带云厂商对照与 Agent 集成范式。',
    ctaPrimary: '开始阅读',
    ctaSecondary: '给 AI 开发者看',
    cards: [
      {
        icon: 'sparkles',
        title: '5 分钟跑起来',
        desc: 'Docker / Homebrew / 一键云实例，新手最短上手路径。',
        href: '/docs/quickstart',
      },
      {
        icon: 'bot',
        title: 'AI / Agent 时代',
        desc: 'MCP Server 实战、Text-to-SQL、RAG with VECTOR、事故合集。',
        href: '/docs/ai/mcp-server',
      },
      {
        icon: 'cloud',
        title: '云上深度',
        desc: '各家 RDS 实测对比、跨云迁移、Aurora/PolarDB 魔改真相。',
        href: '/docs/cloud/rds-comparison',
      },
      {
        icon: 'history',
        title: '从 X 迁过来',
        desc: 'MySQL 8 / PostgreSQL / Aurora → MariaDB 的完整 checklist。',
        href: '/docs/migration/from-mysql-8',
      },
      {
        icon: 'layers',
        title: '原理深入',
        desc: 'InnoDB 内部、优化器、复制、锁与事务、存储引擎全家桶。',
        href: '/docs/internals/innodb',
      },
      {
        icon: 'wrench',
        title: '实战 / Recipes',
        desc: '7 种语言 ORM 模板、Docker/K8s 部署、6 个行业 schema 案例。',
        href: '/docs/recipes/orm-and-drivers',
      },
      {
        icon: 'book',
        title: '新手 5 分钟系列',
        desc: '事务 / 索引 / JOIN / CTE / 窗口 / JSON / 全文检索。',
        href: '/docs/newbie/transactions',
      },
      {
        icon: 'shield',
        title: '错误码字典',
        desc: '50+ 常见错误码，人话解释 + 解决方案 + 预防建议。',
        href: '/docs/errors',
      },
    ],
  },
  en: {
    badge: 'Community-driven · Always up to date',
    title: 'MariaDB, retold for 2026.',
    subtitle:
      'A modern MariaDB knowledge base for the AI era, vibe-coding developers and cloud users. Covers the latest mainline, current LTS and upcoming releases, with cloud-vendor matrices and agent integration patterns.',
    ctaPrimary: 'Read the docs',
    ctaSecondary: 'For AI developers',
    cards: [
      {
        icon: 'sparkles',
        title: 'Up in 5 minutes',
        desc: 'Docker / Homebrew / one-click cloud — the shortest path to a working DB.',
        href: '/en/docs/quickstart',
      },
      {
        icon: 'bot',
        title: 'For AI / Vibe Coding',
        desc: 'Schema design, MCP wiring, vector search, safe agent write patterns.',
        href: '/en/docs/for-ai-devs',
      },
      {
        icon: 'cloud',
        title: 'MariaDB on the cloud',
        desc: 'AWS RDS, Aliyun, Tencent, Azure, SkySQL — pick the right managed flavor.',
        href: '/en/docs/on-cloud',
      },
      {
        icon: 'branch',
        title: 'Versions & forks',
        desc: 'Mainline, LTS, differences from MySQL, and the Percona/Drizzle landscape.',
        href: '/en/docs/versions',
      },
    ],
  },
  ko: {
    badge: '커뮤니티 · 한국어 (준비 중)',
    title: 'MariaDB, 다시 쓰는 문서.',
    subtitle: '한국어 번역은 곧 추가됩니다. 영어 문서로 먼저 시작해 보세요.',
    ctaPrimary: '문서 열기',
    ctaSecondary: 'AI 개발자용',
    cards: [],
  },
  es: {
    badge: 'Comunidad · Español (en preparación)',
    title: 'MariaDB, contado de nuevo.',
    subtitle: 'La traducción al español llegará pronto. Mientras tanto, lee la documentación en inglés.',
    ctaPrimary: 'Ir a los docs',
    ctaSecondary: 'Para desarrolladores de IA',
    cards: [],
  },
  pt: {
    badge: 'Comunidade · Português (em preparação)',
    title: 'MariaDB, recontado.',
    subtitle: 'A tradução em português chega em breve. Por enquanto, leia a documentação em inglês.',
    ctaPrimary: 'Abrir docs',
    ctaSecondary: 'Para desenvolvedores de IA',
    cards: [],
  },
} as const;

const icons = {
  sparkles: Sparkles,
  bot: Bot,
  cloud: Cloud,
  branch: GitBranch,
  database: Database,
  book: BookOpen,
  layers: Layers,
  shield: ShieldAlert,
  wrench: Wrench,
  history: History,
} as const;

type Lang = keyof typeof t;

const metaTitle: Record<string, string> = {
  zh: 'MariaDB 中文社区 — 给 AI 时代的现代数据库文档',
  en: 'MariaDB Community — modern docs for the AI era',
  ko: 'MariaDB 커뮤니티 — 현대적 문서',
  es: 'Comunidad MariaDB — documentación moderna',
  pt: 'Comunidade MariaDB — documentação moderna',
};

const metaDesc: Record<string, string> = {
  zh: '一份面向新手、AI 开发者与云上用户的现代 MariaDB 知识库。覆盖最新主线、稳定 LTS 与未来版本。',
  en: 'A modern MariaDB knowledge base for beginners, AI developers and cloud users. Covers the latest mainline, current LTS and upcoming releases.',
  ko: 'MariaDB 문서 (한국어, 준비 중)',
  es: 'Documentación MariaDB en español (en preparación)',
  pt: 'Documentação MariaDB em português (em preparação)',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const key = (['zh', 'en', 'ko', 'es', 'pt'] as const).includes(lang as Lang) ? (lang as Lang) : 'zh';
  return {
    title: metaTitle[key],
    description: metaDesc[key],
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const key = (['zh', 'en', 'ko', 'es', 'pt'] as const).includes(lang as Lang) ? (lang as Lang) : 'zh';
  const copy = t[key];
  const prefix = key === 'zh' ? '' : `/${key}`;

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative isolate overflow-hidden border-b border-fd-border bg-gradient-to-b from-mariadb-sand via-white to-white dark:from-mariadb-teal-900 dark:via-fd-background dark:to-fd-background">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_var(--color-mariadb-seal-100),_transparent_60%)] dark:bg-[radial-gradient(circle_at_top,_var(--color-mariadb-teal-700),_transparent_60%)]"
        />
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-mariadb-seal-200 bg-mariadb-seal-50 px-4 py-1 text-sm font-medium text-mariadb-seal-700 dark:border-mariadb-seal-800 dark:bg-mariadb-seal-900/30 dark:text-mariadb-seal-200">
            <Sparkles className="size-4" />
            {copy.badge}
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-mariadb-teal-600 dark:text-white sm:text-6xl">
            {copy.title}
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-fd-muted-foreground">{copy.subtitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={`${prefix}/docs`}
              className="inline-flex items-center gap-2 rounded-full bg-mariadb-seal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-mariadb-seal-600"
            >
              {copy.ctaPrimary}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href={`${prefix}/docs/for-ai-devs`}
              className="inline-flex items-center gap-2 rounded-full border border-mariadb-teal-200 bg-white/70 px-5 py-2.5 text-sm font-semibold text-mariadb-teal-600 backdrop-blur transition hover:bg-white dark:border-mariadb-teal-700 dark:bg-mariadb-teal-800/30 dark:text-mariadb-teal-100 dark:hover:bg-mariadb-teal-800/60"
            >
              <Bot className="size-4" />
              {copy.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {copy.cards.length > 0 && (
        <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {copy.cards.map((card) => {
            const Icon = icons[card.icon as keyof typeof icons] ?? BookOpen;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group relative flex flex-col gap-3 rounded-2xl border border-fd-border bg-fd-card p-6 transition hover:-translate-y-0.5 hover:border-mariadb-seal-300 hover:shadow-lg"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-mariadb-seal-50 text-mariadb-seal-600 transition group-hover:bg-mariadb-seal-500 group-hover:text-white dark:bg-mariadb-teal-800 dark:text-mariadb-seal-200">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-fd-foreground">{card.title}</h3>
                <p className="text-sm text-fd-muted-foreground">{card.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-mariadb-seal-600 dark:text-mariadb-seal-300">
                  →
                </span>
              </Link>
            );
          })}
        </section>
      )}
    </main>
  );
}
