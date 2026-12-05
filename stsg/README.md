# stsg — 星创社下载与协议目录

把整个 `stsg` 文件夹放在 `stellarsage2026/st` 仓库根目录（与 `index.html` 同级）。

## 仓库内只放这些（合计约 90 MB，单文件都 < 25 MB）

```
stsg/
├─ xingchuang-setup.exe          21.4 MB
├─ xingchuang-work-setup.exe     21.4 MB
├─ xingchuang.apk                23.5 MB
├─ xingchuang-work.apk           23.5 MB
├─ guide.html
├─ terms.html
├─ privacy.html
├─ README.md
└─ icon.png
```

## 运行库不要放仓库，放 GitHub Releases

`payload-user.7z.001…005`、`payload-admin.7z.001…005`、`xingchuang-class-wallpaper-setup.exe` 放到同一个 Release（例如 `v1.0.0`）。文件名必须一致：

- `payload-user.7z.001` … `payload-user.7z.005`
- `payload-admin.7z.001` … `payload-admin.7z.005`
- `xingchuang-class-wallpaper-setup.exe`

在线安装器会从：
```
https://github.com/stellarsage2026/st/releases/latest/download/payload-user.7z.001
...
```
依次下载并解压。

## 官网下载链接（已写入 index.html）

```
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-setup.exe
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-work-setup.exe
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang.apk
https://raw.githubusercontent.com/stellarsage2026/st/main/stsg/xingchuang-work.apk
```

班级壁纸：
```
https://github.com/stellarsage2026/st/releases/latest/download/xingchuang-class-wallpaper-setup.exe
```

## 本机文件
- 仓库文件夹：`D:\星创社\stsg`
- 运行库分卷：`D:\星创社\release\payload-parts`
- 安装器：`D:\星创社\release\installers\星创社-1.0.0-在线安装程序.exe`
