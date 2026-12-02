# MeiloX 网易云 GD 播放音源

MeiloX 第三方音源插件：内容（首页/发现/搜索/歌单/歌词）来自网易云官方接口，**播放链接**由 [GD Studio 音乐 API](https://music-api.gdstudio.xyz/api.php) 解析，**无需登录即可播放**。可与内置官方网易云音源并存。

## 导入

1. 在 MeiloX「设置 → 音源管理」粘贴本链接导入，或下载 [netease-gd.meisource](https://raw.githubusercontent.com/hhhmb763-collab/MeiloX-Netease-GD-Source/main/netease-gd.meisource) 后从文件导入：
   ```
   https://raw.githubusercontent.com/hhhmb763-collab/MeiloX-Netease-GD-Source/main/netease-gd.meisource
   ```
2. 启用「网易云 GD 播放」，可设为默认浏览/搜索源。

## 媒体库导入网易云歌单（免登录）

1. 复制网易云 App / 网页的分享链接（如 `https://music.163.com/m/playlist?id=8568315156&creatorId=xxx`）。
2. 打开 MeiloX（已开启「设置 → 通用 → 剪贴板 → 识别链接」时启动自动弹窗；也可在浏览器直接点链接拉起 MeiloX）。
3. 弹窗确认后进入歌单详情页。
4. 点右上角菜单 →「收藏歌单」——歌单保存在本机（插件存储），**无需登录**。
5. 打开「媒体库 → 歌单」即可看到收藏的歌单，点开播放（走 GD API 解析）。

## 说明

- 播放数据来自 GD 音乐台（music.gdstudio.xyz），许可 CC BY-NC 4.0，仅供学习交流，**禁止商用**。
- VIP 歌曲：GD 网易源拿不到直链时，自动按歌名+歌手在酷我/酷狗/咪咕/QQ 源匹配播放（v1.2.1）。
- API 有频率限制（约 5 分钟 50 次请求），请勿批量下载。
- 音乐内容版权归网易云音乐及相关权利人所有。
- 歌单收藏保存在插件本地存储（随音源卸载清除）。
- 包 ID：`org.meilox.source.netease.gd`，provider：`netease-gd`，版本 1.2.1。
- 注：账号登录与手机号绑定功能已随改包移除。
