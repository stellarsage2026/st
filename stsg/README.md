# stsg — 星创学社下载与协议目录

把整个 `stsg` 文件夹放在 `stellarsage2026/st` 仓库根目录（与 `index.html` 同级）。

## 仓库内只放这些（单文件都 < 24 MB）

```
stsg/
├─ xingchuang-setup.exe          22.8 MB
├─ xingchuang-work-setup.exe     22.8 MB
├─ xingchuang.apk                23.5 MB
├─ xingchuang-work.apk           23.5 MB
├─ logo-xingchuangxueshe.png
├─ guide.html
├─ terms.html
├─ privacy.html
├─ README.md
└─ icon.png
```

## 运行库：改回本地服务器

在线安装器不再从 GitHub Releases 下载，改为：

```
http://192.168.0.108:3001/downloads/payload-user.7z.001
http://192.168.0.108:3001/downloads/payload-user.7z.002
http://192.168.0.108:3001/downloads/payload-user.7z.003
http://192.168.0.108:3001/downloads/payload-user.7z.004
http://192.168.0.108:3001/downloads/payload-user.7z.005
```

工作台对应 `payload-admin.7z.001…005`。

运行库文件在本机：
- `E:\星创社_Server\app\release\downloads\payload-*.7z.001…005`
- 备份：`D:\星创社\release\payload-parts`

## 官网

- 导航栏 logo：`stsg/logo-xingchuangxueshe.png`
- 标签标题：星创学社 STELLARSAGE
- 标签图标：同 logo
- 学社动态接口：`https://xingchuang-2026-fix2.serveousercontent.com/api/news`

## 安装包链接

```
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-setup.exe
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-work-setup.exe
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang.apk
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-work.apk
```

> 本地服务器安装器只适合同一局域网；外网安装需要把 `payload_parts` 改成公网地址或 GitHub Releases。
