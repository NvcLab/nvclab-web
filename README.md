<div align="center">

<img src="public/brand/nvclab.svg" alt="NvcLab logo" width="76" height="76" />

# NvcLab Web

**Public homepage for [nvclab.com](https://nvclab.com)**

[![Live](https://img.shields.io/badge/Live-nvclab.com-10b981?style=flat-square)](https://nvclab.com)
[![CI](https://img.shields.io/github/actions/workflow/status/NvcLab/nvclab-web/ci.yml?label=CI&style=flat-square)](https://github.com/NvcLab/nvclab-web/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/actions/workflow/status/NvcLab/nvclab-web/release.yml?label=Release&style=flat-square)](https://github.com/NvcLab/nvclab-web/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-zinc?style=flat-square)](./LICENSE)

</div>

---

Open-source homepage for **NvcLab**, an independent lab building ad-free web apps, browser games, and Telegram tools.

## Products

| Product | Status | Description | Link |
| :--- | :---: | :--- | :--- |
| **HubSupports** | Live | Multi-tenant Telegram support platform with bots, operator dashboard, and Mini App | [hs.nvclab.com](https://hs.nvclab.com/miniapp/) |
| **GameHub** | Live | Ad-free browser gaming platform with 14 games, real-time PvP, and cloud saves | [gamehub.nvclab.com](https://gamehub.nvclab.com) |
| **idwick** | Live (`v1.0.0`) | Self-hosted OpenID Connect (OIDC) Identity Provider written in Rust | [idwick.nvclab.com](https://idwick.nvclab.com) |

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, `shadcn/ui`, `KokonutUI`, `Motion`, self-hosted Geist Variable fonts, and EN/RU `i18next` locales.
- **Runtime:** static Go HTTP server (`server/main.go`) in a non-root `distroless` container with CSP, Trusted Types, HSTS, COOP headers, and a `/health` endpoint.

## Links

- Live site: [nvclab.com](https://nvclab.com) · Status: [status.nvclab.com](https://status.nvclab.com)
- Bug reports and ideas: [NvcLab/nvclab-issues](https://github.com/NvcLab/nvclab-issues)
- [CONTRIBUTING.md](./CONTRIBUTING.md) · [SECURITY.md](./SECURITY.md)

## License

Released under the [MIT License](./LICENSE).
