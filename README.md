# NvcLab Web (`nvclab.com`)

Public product engineering showcase for [**nvclab.com**](https://nvclab.com).

## Engineering Highlights

- **Frontend:** React 19, TypeScript (strict), Vite, Tailwind CSS 4, `shadcn/ui`, self-hosted Geist Variable typography, zero third-party runtime dependencies.
- **Runtime:** Zero-dependency Go HTTP server (`server/main.go`) serving static assets with immutable caching, strict CSP/security headers, `/health` endpoint, and graceful `SIGTERM` shutdown.
- **Container Hardening:** Multi-stage BuildKit Dockerfile (`# syntax=docker/dockerfile:1.19`, `# check=error=true`) with digest-pinned base images running on `gcr.io/distroless/static-debian13:nonroot` (no shell, no package manager, `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges:true`, built-in `-healthcheck` binary probe).
- **Supply Chain CI/CD:** GitHub Actions publishes multi-arch (`linux/amd64`, `linux/arm64`) images to GHCR with `sbom: true`, `provenance: mode=max`, and weekly Dependabot updates.
- **Zero-Port Deployment:** Deployed behind a dedicated Cloudflare Tunnel inside an isolated Docker network with zero exposed host ports.

## Local Development

```bash
npm ci
npm run dev
```

## Production Build & Typecheck

```bash
npm run typecheck
npm run build
```
