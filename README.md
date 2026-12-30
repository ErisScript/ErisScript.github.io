# ErisScript Official Website

Official website, documentation, benchmark showcase, `wgpu-native` examples, and integrated package registry portal for **[ErisScript](https://github.com/ErisScript/erisscript)**.

- Live URL (after GitHub Pages deploy): `https://erisscript.github.io/`
- Compiler repository: `https://github.com/ErisScript/erisscript`
- Package registry: `https://github.com/ErisScript/eris-registry`

## Structure

- `index.html`, `style.css`, `app.js` — Zero-dependency static site (AppBar + SPA hash routing: `#home`, `#docs`, `#registry`, `#examples`, `#benchmarks`, JA/EN toggle, Dark/Light mode)
- `assets/erisscript-icon.svg`, `assets/erisscript-icon.png` — Official ErisScript brand icon
- `assets/wgpu_ui_demo.png` — Real `wgpu-native` + `std:ui` dashboard capture rendered by `examples/wgpu_ui_app.ers`
- `data/index.json`, `data/search.json` — Local fallback snapshot for the integrated package registry (live data is fetched from `https://raw.githubusercontent.com/ErisScript/eris-registry/main/index.json`)
