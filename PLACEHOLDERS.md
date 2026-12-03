# Placeholder images to replace

All temporary photographs are defined in `lib/site.ts` (`work` array) and currently load from Unsplash. Replace each `src` with a file under `public/work/` (for example `/work/harbor-morning.jpg`). Update `width` / `height` to the real pixel size so the gallery keeps the correct aspect ratio; adjust `span` (out of 12 columns) if you want a different desktop layout weight.

| ID | Where it appears | Suggested replacement |
| --- | --- | --- |
| `harbor-morning` | Full-bleed hero + first gallery frame | Signature landscape / place photograph |
| `window-light` | Gallery portrait tile | Favorite portrait |
| `quiet-interior` | Gallery still / interior tile | Interior or still-life frame |
| `open-field` | Wide landscape tile | Landscape that defines your voice |
| `evening-street` | Documentary tile | Street / candid series image |
| `soft-detail` | Square detail tile | Texture, botanical, or intimate detail (not gear) |

Also update copy in `lib/site.ts`:

- `site.name`, `site.email`, `site.tagline`, `site.location`
- `site.intro.title`, `site.intro.headline`, `site.intro.body`
- `site.work.title`, `site.work.headline`, `site.work.note`
- `pricing` names, prices, and includes
