# Mapping Shanghai

[简体中文](README.zh-CN.md) · [Website source](https://github.com/holynova/shanghai-roads) · v1.0.3

Two short films explore Shanghai through its streets, rivers and historic maps. Each runs for 1 minute 49 seconds, with Chinese captions and an instrumental score.

[Watch the film](https://roads.xiaosang.cc/)

![Film player with the Shanghai road map and chapter list](assets/screenshot.png)

[![Scan to watch on your phone](assets/qr.png)](https://roads.xiaosang.cc/)

## Episode 2 · Shanghai’s Old Town and the Concessions

Choose episode 02 above the player. Follow two bridges north from the old city gate on an 1882 map, then look for the crossings on Henan South Road today. The shaded areas show the local positions of the concessions. The 240-metre estimate measures the modern junctions.

[Watch episode 2](https://roads.xiaosang.cc/old-town/) · [Landscape](https://roads.xiaosang.cc/old-town/?view=wide) · [Portrait](https://roads.xiaosang.cc/old-town/?view=tall)

[![Scan to watch episode 2](public/images/old-town-qr.png)](https://roads.xiaosang.cc/old-town/)

![Old Town player and chapter index](assets/old-town.png)

[Map sources and measurement notes](public/data/old-town.md) · [Chinese subtitles](public/data/old-town.srt)

## Episode 1 · Shanghai’s Longest Roads

The player selects [landscape](https://roads.xiaosang.cc/?view=wide) or [portrait](https://roads.xiaosang.cc/?view=tall) on first load. Switch as you watch to keep your place. Both edits have their own 1080p framing, labels and caption layout. Use Chapters to jump to a road, or Top 10 to see all the distances.

## How far is a road?

We screened 336 names ending in 公路 and measured continuous sections inside Shanghai in one direction. Connected city sections with the same base name count. Expressways and elevated roads are excluded. These estimates depend on endpoints and may differ from official mileage.

[Route notes and sources in Chinese](public/data/method.md) · [GeoJSON](public/data/roads.geojson) · [Screening data](public/data/screen.csv) · [Subtitles](public/data/roads.srt)

## Run locally

With Node.js 22 or newer and pnpm, run the following from the repository root. No installation or build is needed.

```sh
pnpm run preview
pnpm run test
```

The preview prints its local address. Cloudflare serves the public directory. The Worker handles video byte ranges for seeking.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Derived road data is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The instrumental score was made with Sound for this film. This repository contains the player and web editions of the film.
