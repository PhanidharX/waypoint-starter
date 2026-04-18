# Waypoint Starter

A team operating system — a structured site any engineering team can use to make themselves legible to the people around them.

Four questions every visitor can answer:

- **What does this team offer?** — Capabilities
- **Who do they work with?** — Partners
- **What are they building now?** — Active Projects
- **How do I work with them?** — How to Engage

**See it live:** [PE Demo](https://waypoint-demo-ebon.vercel.app) | [Data Platform Demo](https://waypoint-demo-dp.vercel.app) — two fictional teams at Meridian Corp built from this starter.

## Quick Start

```bash
git clone https://github.com/nondualworks/waypoint-starter.git
cd waypoint-starter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Make It Yours

1. Edit `data/config.yaml` — team name, vocabulary, sprint cadence
2. Edit `data/capabilities/index.yaml` — what your team offers
3. Edit `data/partners.yaml` — who you collaborate with
4. Edit `data/projects.yaml` — what you're building
5. Edit `data/team.yaml` — who's on the team

All pages read from YAML files in `data/`. Change the data, the site updates.

## Structure

```
data/                   YAML files — single source of truth
content/                Markdown prose (how-to-engage, onboarding, retro)
docs/                   Diataxis documentation (tutorials, how-to, reference, explanation, decisions)
scripts/                Automation (scope-creep, stats, context generation)
src/
  app/                  Next.js App Router pages
  components/           React components (catalog, home, layout, team, projects, etc.)
  lib/                  Utilities (yaml reader, types, docs scanner)
  styles/               Design tokens, global styles, custom overrides
```

## Pages

| Zone | Routes |
|------|--------|
| Marketing | `/` `/capabilities` `/partners` `/engage` `/overview` |
| Work | `/work` `/work/projects` `/work/team` `/work/retro` `/work/knowledge` `/work/onboarding` `/work/rituals` `/work/idp` |
| Meta | `/meta` + section indexes + 35 doc pages |

## Tech Stack

- **Next.js 15** App Router, TypeScript strict
- **Tailwind CSS** — extend pattern only
- **shadcn/ui** primitives ported to .tsx (no Radix dependency)
- **js-yaml** for data layer
- **IBM Plex Sans** + **JetBrains Mono** fonts
- Unicode icons only — no icon library

## Vocabulary

Waypoint uses configurable vocabulary. In `data/config.yaml`:

```yaml
vocabulary:
  consumers: "Customers"    # or Users, Clients, Tenants
  planes: "Planes"          # or Domains, Squads, Areas
  intake: "Intake"          # or Requests, Tickets
  rotation: "Support Rotation"
```

## Deploy

**Vercel** (recommended):
Connect the repo and push. Zero config.

**Docker**:
```bash
docker build -t waypoint .
docker run -p 3000:3000 waypoint
```

**Static export**:
Uncomment `output: 'export'` in `next.config.mjs`, then `npm run build`. Serve the `out/` directory.

## Related Repos

| Repo | What |
|------|------|
| `nondualworks/waypoint-starter` | This repo — vendor-agnostic contract |
| `nondualworks/waypoint-demo` | Demo with Vercel stack, two fictional teams at Meridian Corp |

## License

Apache 2.0
