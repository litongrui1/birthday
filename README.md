# 小侯的十八岁 · 01.27 生日惊喜

奶油纸张、酒红墨水、八张明信片、可以拖动旋转的 3D 蛋糕，以及最后一页「是否收下这份心意」的签收互动。

## 打开

- 微信 / 手机公网：<https://hearts-neighbors-protocols-pepper.trycloudflare.com/>
- 电脑：<http://127.0.0.1:8765/>
- 同一 Wi-Fi 手机：<http://192.168.3.19:8765/>

公网链接由本机的 cloudflared 快速隧道提供：电脑、本地静态服务和 cloudflared 进程都要保持运行；电脑重启或隧道重连后域名会变，需要重新发一次链接。重新生成地址：

```powershell
powershell -ExecutionPolicy Bypass -File .\_tools\start-public.ps1
```

新地址会打印到控制台，并写入 `_tools\public-url.txt`。

微信内置浏览器不允许自动播放音频，进入正文后需点右上角的音符按钮才会响起 BGM。

如果服务停止，在本目录运行：

```powershell
python -m http.server 8765 --bind 0.0.0.0
```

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
