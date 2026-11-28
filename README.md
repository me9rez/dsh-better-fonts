# dsh-better-fonts

给 DeepSeek Harness Web GUI 换一套自带的可变字体，字体文件随插件一起分发、由 DSH 本地服务，不联网、不依赖系统安装字体。

- **界面 / 正文**：Schibsted Grotesk Variable（400–900）
- **中文**：Noto Sans SC Variable（100–900）
- **代码 / 终端**：JetBrains Mono Variable（100–800），中文回退到 Noto Sans SC

字体来自 [Fontsource](https://fontsource.org/) 的 `@fontsource-variable/*` 包（SIL Open Font License 1.1），已按 unicode-range 切成子集，浏览器只下载实际用到的字形。

## 安装

```sh
dsh plugin --profile web add github:me9rez/dsh-better-fonts
```

装完重启 `dsh web`。插件声明了 `dsh.client.immediately`，页面加载时就会注入样式。

本地开发时也可以直接装目录：

```sh
dsh plugin --profile web add file:/path/to/dsh-better-fonts
```

## 换字体

字体栈写在 `scripts/build-fonts.mjs` 末尾的 `rootRules` 里。改完在仓库根目录执行：

```sh
npm install        # 首次，安装 @fontsource-variable 依赖
npm run build:fonts
```

然后重启 `dsh web`。产物是 `client.js`（内嵌 `@font-face` 与变量覆盖）和 `assets/` 下的 woff2 文件，两者都要提交。

要增删字体，改 `scripts/build-fonts.mjs` 里的 `PACKAGES` 列表，并同步 `devDependencies` 与 `package.json` 的 `files`。

## 原理

DSH Web 的字号 token 全部派生自两个 CSS 变量：

| 变量 | 作用 |
|---|---|
| `--dsw-font-family` | 界面、正文、Markdown、按钮、侧栏 |
| `--ds-font-family-code` | 代码块、终端、JSON 树、diff |

主题 bundle 把它们定义在 `body` 上（值来自 `--dsh-font-family-text` / `--dsh-font-family-code`）。同优先级的 `:root, body` 规则会被它盖掉，所以这里用 `html body`（更高 specificity）同时设置源变量和结果变量。

`@font-face` 的 `src` 指向 `/plugins/dsh-better-fonts/assets/<包名>/files/*.woff2`，由 `dsh-client-modules` 的包资源路由提供。前提是 `package.json` 里声明了 `exports["./assets/*"]`；该路由只服务 `.svg/.png/.webp/.jpg/.woff2/.woff/.ttf/.otf`，所以 CSS 必须内嵌进 `client.js`，不能作为独立文件引用。

## 目录

```
index.js              host 半部（空实现，仅作 loader 入口）
client.js             浏览器半部（生成产物，含 @font-face 与变量覆盖）
cordis.patch.yml      profile patch：插入一个 loader 条目
assets/<包名>/files/  woff2 子集
scripts/build-fonts.mjs  生成 client.js 并复制字体
```

## 许可

代码 MIT。字体为 SIL Open Font License 1.1，见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
