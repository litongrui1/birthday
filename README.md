# 小侯的十八岁 · 01.27 生日惊喜

奶油纸张、酒红墨水、八张明信片、可以拖动旋转的 3D 蛋糕，以及最后一页「是否收下这份心意」的签收互动。

## 打开

永久地址（GitHub Pages 托管，电脑关机也能开，微信内置浏览器可直接打开）：

<https://litongrui1.github.io/birthday/>

本地预览：<http://127.0.0.1:8765/>，在本目录运行 `python -m http.server 8765 --bind 0.0.0.0` 即可。

站点已加 `noindex` 元标签和 `robots.txt`，搜索引擎不会收录；但仓库是公开的，源码在 <https://github.com/litongrui1/birthday>。

微信内置浏览器不允许自动播放音频，进入正文后需点右上角的音符按钮才会响起 BGM。

## 更新线上版本

改完本地文件后，在工作区根目录运行（需要 `repo` 权限的 GitHub token）：

```powershell
powershell -ExecutionPolicy Bypass -File .\_tools\deploy-pages.ps1 -Owner litongrui1 -Token <你的 token>
```

脚本会覆盖上传全部文件并触发 Pages 重新构建，约 1–3 分钟后生效。

## 内容

- 开场：一封带火漆印的邀请函
- 手写信：逐字打出，可跳过
- 三句话：对不起 / 我在改 / 慢慢来
- 3D 蛋糕：Three.js 实时渲染，手指左右拖动旋转，可吹灭蜡烛
- 八张生日明信片
- BGM：Reynard Silva《The Way I Still Love You》官方 30 秒试听片段
- 三件小事：好好听你说话 / 说到做到 / 重新认识
- 最后一页：Can we still fall in love this spring? + 心意签收单

## 自定义

- 默认署名：小侯
- 链接参数：`?name=名字&from=署名`
- 文案、愿望、三件小事：`app.js` 顶部 `CONFIG`
- BGM 音源：`index.html` 里的 `#bgmAudio`

BGM 卡片中引用了三句中文译意（版权归原权利人），仅作氛围呈现；完整版入口在卡片内。
