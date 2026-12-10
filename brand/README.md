# I Am Ratan — the logo

Everything here is generated from `assets/mark-signature.png`, which is the
master artwork: 2679 x 1835, white, on transparency. Nothing in this folder is
served on the website; `brand` is excluded in `.vercelignore` so the masters are
not one guessed URL away from anybody.

## Which file to send someone

| file | use it for |
|---|---|
| `iar-logo-navy.png`  | the house navy `#162544`. This is the mark as it appears on the site. |
| `iar-logo-gold.png`  | the foil gold `#DCA15D`, as on the presentation box. |
| `iar-logo-bone.png`  | bone `#EDE9E0`, for dark grounds. |
| `iar-logo-black.png` | plain black, for single-colour printing. |
| `iar-logo-white.png` | pure white, for a printer who asks for white rather than bone. |
| `iar-logo-on-navy.png`, `iar-logo-on-bone.png` | flattened, with margin. For anyone who cannot handle transparency, or just to look at. |

All transparent files are 2663 x 1819 with the empty border trimmed, so they
sit flush when placed.

## Where the logo already lives on the site

- `assets/mark-signature.png` — the master, white on transparency
- `assets/mark-signature-gold.png` — the same artwork in gold, on white, no alpha
- `assets/mark-wordmark.webp` — 1052 x 706. This is the one the site actually
  uses: the header paints it as a CSS mask in `--mark`, so it follows the ground
  it sits on. Do not replace it with a coloured version.
- `assets/favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`,
  `icon-512.png` — bone wordmark on the house navy
- `images/og-card.jpg` — 1200 x 630, navy wordmark on bone, the card that shows
  when the site is shared

## There is no vector

The master is raster. If a printer, a signmaker or an embroiderer asks for an
`.ai`, `.eps` or `.svg`, it has to come from whoever drew the wordmark;
auto-tracing the PNG would move the curves of the script and the result would no
longer be the logo. For anything at scale, send the 2663 x 1819 PNG and say it
is the largest master that exists.
