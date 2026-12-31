# 地图里的上海

[English](README.md) · [站点仓库](https://github.com/holynova/shanghai-roads) · v1.0.3

两支地图短片，一支沿着上海公路倒数前十，一支跟着老地图寻找消失的河道。每集 1 分 49 秒，只有地图、中文字幕和器乐配乐。

[观看短片](https://roads.xiaosang.cc/)

![上海公路地图、播放器和章节目录](assets/screenshot.png)

[![扫码在手机上观看](assets/qr.png)](https://roads.xiaosang.cc/)

## 第二集 · 上海老城厢与租界

在播放器上方选择第 02 集。沿着一张 1882 年的老地图，从老北门向北过两座桥，穿过法租界，抵达公共租界。今天在河南南路上还能找到对应的两个路口。片中的色带只示意当时两处租界的相对位置，约 240 米为今天两处路口之间的直线距离。

[观看第二集](https://roads.xiaosang.cc/old-town/) · [电脑横版](https://roads.xiaosang.cc/old-town/?view=wide) · [手机竖版](https://roads.xiaosang.cc/old-town/?view=tall)

[![扫码看第二集](public/images/old-town-qr.png)](https://roads.xiaosang.cc/old-town/)

![老城厢与租界的播放器和章节目录](assets/old-town.png)

[地图与史料](public/data/old-town.md) · [中文字幕](public/data/old-town.srt)

## 第一集 · 上海公路长度榜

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

底图和路网数据 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。衍生路网按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。器乐配乐由 Sound 为本系列生成。本仓库包含播放器和两集的横竖版成片。
