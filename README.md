<div align="center">

# NvcLab Web

**Official public homepage for [nvclab.com](https://nvclab.com)**

[![CI](https://github.com/NvcLab/nvclab-web/actions/workflows/ci.yml/badge.svg)](https://github.com/NvcLab/nvclab-web/actions/workflows/ci.yml)
[![Release](https://github.com/NvcLab/nvclab-web/actions/workflows/release.yml/badge.svg)](https://github.com/NvcLab/nvclab-web/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](./LICENSE)
[![Live](https://img.shields.io/badge/Live-nvclab.com-10b981)](https://nvclab.com)

</div>

---

## Overview

`nvclab-web` is the open-source landing page and product showcase for **NvcLab** — an independent product lab building fast, ad-free web platforms, browser games, and Telegram ecosystems.

### Featured Products

| Product | Description | Live URL |
| :--- | :--- | :--- |
| **HubSupports** | Multi-tenant Telegram support platform with bots, operator web dashboard, and Mini App | [hs.nvclab.com](https://hs.nvclab.com) |
| **GameHub** | Ad-free browser gaming platform with 14 instant games, real-time PvP, and cloud saves | [gamehub.nvclab.com](https://gamehub.nvclab.com) |
| **idwick** | Lightweight, headless-first OpenID Connect (OIDC) Identity Provider written in Rust (`v0.x WIP`) | [idwick.nvclab.com](https://idwick.nvclab.com) |

---

## Highlights

- **Modern Frontend:** React 19, strict TypeScript, Vite, Tailwind CSS 4, `shadcn/ui`, and self-hosted Geist Variable typography (Latin + Cyrillic).
- **Internationalization (i18n):** Built-in English (`EN`) and Russian (`RU`) language switcher powered by `i18next` with automatic browser language detection and persistence.
- **Minimal Runtime:** Zero-dependency Go HTTP static server (`server/main.go`) with immutable asset caching, strict security headers (CSP, `nosniff`, `DENY`), `/health` probe, and graceful shutdown.
- **Hardened Container:** Multi-stage BuildKit `Dockerfile` with digest-pinned base images and a non-root `distroless` final stage.
- **Automated Supply Chain:** GitHub Actions CI, multi-arch (`linux/amd64`, `linux/arm64`) container builds with SBOM & SLSA provenance, and weekly Dependabot updates.

---

## Quick Start

### Prerequisites

- Node.js `>= 22`
- Go `>= 1.24` (optional, for running the production static server locally)

### Local Development

```bash
npm ci
npm run dev
```

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
```

### Run with Docker

```bash
docker build -t nvclab-web .
docker run --rm -p 8080:8080 nvclab-web
```

---

## Project Structure

```text
.
├── .github/            # CI/CD workflows, Dependabot, CODEOWNERS, issue/PR templates
├── public/             # Static assets (favicon)
├── server/             # Zero-dependency Go static HTTP server + healthcheck
├── src/
│   ├── components/     # Navbar & shadcn/ui components
│   ├── data/           # Product & open-source catalog definitions
│   ├── i18n/           # i18next config and EN/RU locale files
│   ├── App.tsx         # Main application layout
│   └── main.tsx        # Entry point
├── Dockerfile          # Multi-stage distroless container build
└── vite.config.ts      # Vite & Tailwind CSS 4 configuration
```

---

## Contributing & Security

- Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.
- To report a security vulnerability privately, see [SECURITY.md](./SECURITY.md).
- For product bug reports or feature ideas across NvcLab, visit [NvcLab/nvclab-issues](https://github.com/NvcLab/nvclab-issues).

## License

Released under the [MIT License](./LICENSE).
