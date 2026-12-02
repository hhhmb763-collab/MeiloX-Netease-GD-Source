# MeiloX 网易云 GD 播放音源

MeiloX 的第三方音源插件：内容（首页/发现/搜索/歌单/歌词）来自网易云官方接口，**播放链接**改由 [GD Studio 音乐 API](https://music-api.gdstudio.xyz/api.php) 解析，无需登录即可播放。可与内置官方网易云音源并存（名称与包 ID 均不同）。

## 导入

1. 下载 [netease-gd.meisource](https://raw.githubusercontent.com/hhhmb763-collab/MeiloX-Netease-GD-Source/main/netease-gd.meisource)（或在 MeiloX「音源管理」中直接粘贴本 raw 链接导入）。
2. 打开 MeiloX →「设置 → 音源管理 → 从文件导入」，选择该文件并确认安装。
3. 在音源管理中启用「网易云 GD 播放」，可设为默认浏览/搜索源。

## 说明

- 播放数据来自 GD 音乐台（music.gdstudio.xyz），许可 CC BY-NC 4.0，仅供学习交流，**禁止商用**。
- API 有频率限制（约 5 分钟 50 次请求），请勿批量下载。
- 音乐内容版权归网易云音乐及相关权利人所有。
- 包 ID：`org.meilox.source.netease.gd`，provider：`netease-gd`，版本 1.1.0。
