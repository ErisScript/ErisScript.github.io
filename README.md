# ErisScript Official Website (Redirect)

The official ErisScript website has moved to Cloudflare Pages:

- **New official site**: https://eris-script.pages.dev/
- **Source**: https://github.com/ErisScript/erisscript/tree/main/website
- **Legacy URL**: https://erisscript.github.io/ (redirects to `https://eris-script.pages.dev/`)

## Redirect behavior

- `index.html` and `404.html` redirect all traffic to `https://eris-script.pages.dev/` using both `<meta http-equiv="refresh">` (non-JS fallback) and `window.location.replace(...)` (preserving paths, query strings, and mapping legacy hash routes `#docs`, `#api`, `#examples`, `#benchmarks`, `#registry`, `#home`).
- `<link rel="canonical" href="https://eris-script.pages.dev/" />` points crawlers to the new origin.
- Legacy static files and assets remain in the repository so existing raw asset links do not break.
