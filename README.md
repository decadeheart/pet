# 遇见你之前 · 宠物时光机

[打开互动介绍页](https://decadeheart.github.io/pet/) · [前往 AI4Network 试用](https://www.ai4network.xyz/pet/)

![成年橘白猫和 AI 想象的两个月大的它](assets/cover.jpg)

如果第一次见到它的时候，它就已经长大了呢？

我想给相册的开头多加一页。这个静态小项目用两组 AI 样片展示了时光机的想法。选一只猫咪或狗狗，再切换 1、2、5 个月，对照眼睛、耳朵和毛色。也可以点开它的 5 秒无声短片。

另一个开源作品是 [大猿的小屋 · 家庭 KTV](https://decadeheart.github.io/vibe/ktv/)。也可以在 [Vibe Coding 作品集](https://decadeheart.github.io/vibe/) 查看两个项目。

## 在本地看

直接打开 `index.html`，或在仓库目录运行以下命令后访问 [本地预览](http://127.0.0.1:8080/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

无需构建工具、账号或 API 密钥。部署到另一个地址时，请同步更新 `index.html` 的规范链接、分享信息和仓库地址。复制按钮使用规范链接。

## 页面如何工作

- `index.html` 包含默认样片、项目手记和常见问题。禁用脚本也可以阅读。
- `style.css` 控制相纸、胶带、手绘装饰和手机布局。
- `gallery.js` 按需请求当前选择的样片。两张照片都就绪后才同时切换，过期的加载结果会被忽略。用户点击播放时才请求对应的 MP4。
- `assets/` 只包含项目演示素材。成年样片也是 AI 示意图，幼年照由 FLUX.2 Klein 生成，短片由 LTX-Video 生成。画面用于展示 AI 的想象，不能还原真实的童年。

这里没有照片上传、广告脚本或模型推理。点击「打开时光机」会前往独立的 AI4Network 试用网站，试用说明、次数限制、照片处理及广告选项见该站。仓库不含试用站后端、模型权重或部署配置。

## 许可范围

- 本介绍页原创的 HTML、CSS、JavaScript 和纸张纹理代码（`grain.svg`）采用 [MIT 许可](LICENSE)。
- `assets/` 内的照片、短片、封面、爪印标识以及项目名称、品牌不在上述许可范围内。若要复用页面，请替换为自己的素材和品牌。GitHub 标识归其权利人所有。
- 字体为本地托管的 [Noto Serif SC](https://fonts.google.com/specimen/Noto+Serif+SC) 和 [Ma Shan Zheng](https://fonts.google.com/specimen/Ma+Shan+Zheng) 字符子集，各自遵循 SIL Open Font License 1.1。详见 [Noto Serif SC 许可](fonts/notoserifsc-OFL.txt) 和 [Ma Shan Zheng 许可](fonts/mashanzheng-OFL.txt)。
