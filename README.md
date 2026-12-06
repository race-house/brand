# race.house brand

Logos and marks for the [race-house](https://github.com/race-house) GitHub org and [race.house](https://race.house).

The current mark is a forward-slanted RH monogram under a roof chevron. Paths are hand-drawn geometry (no fonts, no raster). `concepts/` holds the earlier AI studies this was built from.

## Colors

| Role | Hex | Use |
| --- | --- | --- |
| Indigo | `#2E1A6B` | Primary background, dark mark |
| White | `#FFFFFF` | RH on indigo, white mark |
| Violet | `#A66CFF` | Roof on indigo and on the white mark |
| Light ground | `#F5F2FA` | Light background |
| Purple | `#5B2A86` | RH on the light ground |
| Violet (dark roof) | `#8E44EC` | Roof on the light ground and on the dark mark |

## Files

**Org avatar, app icon, or any square crop** — `logo/rh-indigo.svg`. It has about 20% side margin so a circular crop (GitHub, Slack) still clears the roof and the feet. PNG exports: `png/rh-indigo-{1024,512,256,128}.png`.

**Light backgrounds, docs, print** — `logo/rh-light.svg`. PNG: `png/rh-light-512.png`.

**On a dark background (site header, dark slides)** — `logo/rh-mark-white.svg` (transparent, tight viewBox).

**On a light background when you do not want the square tile** — `logo/rh-mark-dark.svg`.

**Favicons** — `favicon/favicon.svg` (same as the indigo tile), `favicon/favicon-32.png`, `favicon/apple-touch-icon.png` (180×180), and `favicon/favicon.ico` (16/32/48).

Do not scale the concept JPEGs up for production; use the SVGs or the PNGs in `png/`.
