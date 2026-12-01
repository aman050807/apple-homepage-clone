# Apple homepage clone

An unaffiliated, educational, non-commercial clone of [apple.com/in](https://www.apple.com/in/), built to study layout, typography and page structure. Apple and all related marks and images belong to Apple Inc. Nothing here is for sale.

## Status

`site/` is a static copy of the page (markup, styles and images) with the Apple TV+ gallery behaviour rewritten in `site/gallery.js`. The plan is to replace each section with hand-written markup and CSS, one at a time, and compare it against the real page.

## Run

```
python3 -m http.server 8000 -d site
```

Then open http://localhost:8000.

## Sections

| Section | State |
|---------|-------|
| Global nav | Copied |
| EMI ribbon | Copied |
| iPhone hero | Copied |
| (RED) Collection | Copied |
| Watch Series 12 | Copied |
| Product tile grid | Copied |
| Apple TV+ gallery | Own script |
| Footer | Copied |
