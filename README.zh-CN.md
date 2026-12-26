# 上海公路长度榜

[English](README.md) · [站点仓库](https://github.com/holynova/shanghai-roads) · v1.0.1

不出上海，沿一条公路能走多远？这部 1 分 49 秒的地图短片从市区出发，沿着十条路走到海湾和崇明岛，从第十名倒数到第一名。全片只有地图、中文字幕和器乐配乐。

[观看短片](https://roads.xiaosang.cc/)

![上海公路地图、播放器和章节目录](assets/screenshot.png)

[![扫码在手机上观看](assets/qr.png)](https://roads.xiaosang.cc/)

## 按章节观看

页面按屏幕方向选择[电脑横版](https://roads.xiaosang.cc/?view=wide)或[手机竖版](https://roads.xiaosang.cc/?view=tall)，中途切换保留进度。两版都是 1080p，分别安排镜头、标注和字幕。点章节可跳到某条路，点“长度榜”可直接查看全部里程。

## 公路怎么量

从 336 个以“公路”结尾的路名中筛选，按上海境内连续路段单程图测，合并相接的同名市区段，排除高速和高架。起终点会影响长度，图测结果和官方管养里程可能有差异。

[测量区间和资料](public/data/method.md) · [路线数据](public/data/roads.geojson) · [筛选表](public/data/screen.csv) · [中文字幕](public/data/roads.srt)

## 本地运行

使用 Node.js 22 或更新版本及 pnpm，在仓库根目录运行，无需安装依赖或构建。

```sh
pnpm run preview
pnpm run test
```

预览命令会打印本地地址。线上由 Cloudflare 托管 public 目录，Worker 处理视频分段请求，支持拖动进度条。

底图和路网数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。衍生路网按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。器乐配乐由 Sound 为本片生成。本仓库包含播放器和两版网络成片。
