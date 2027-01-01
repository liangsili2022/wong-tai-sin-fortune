# 黄大仙灵签

一个单页求签页面。可以随机抽出一支签，也可以按签号阅读全部一百签的签诗和解签。

## 功能

- 随机求签，连续两次不会抽到同一支
- 显示签号、典故、签等、签诗、解曰、释义，以及事业、财运、姻缘、身体
- 一百签目录写在页面正文里，不运行脚本也可以阅读
- 签文嵌在页面中，直接打开 `index.html` 也能求签
- 适配窄屏，按钮高度不少于 44px，支持键盘焦点和减少动效

## 技术栈

- HTML
- CSS
- JavaScript
- JSON

不使用构建框架，也不请求外部字体或 CDN。

## 使用方法

1. 克隆或下载项目
2. 用浏览器打开 `index.html`
3. 点「求签」
4. 点「再求一签」重新抽
5. 点「查看全部签文」或直接滚动到目录

## 修改签文

`fortune-data.json` 是签文来源，必须是 100 支，签号 1 到 100 各一支。改完后运行：

```bash
node scripts/build-page.js
npm test
```

`index.html` 由 `index.template.html` 和签文数据生成。直接改 `index.html` 会在下次构建时被覆盖。

## 数据说明

签文是整理稿，不是啬色园黄大仙祠的官方印本。签等和签诗还没有逐条核对。本页只供娱乐和文化参考，不能代替医疗、法律或财务决定。

## 项目结构

```
wong-tai-sin-fortune/
├── index.html              # 生成后的页面
├── index.template.html     # 页面模板
├── style.css
├── script.js
├── fortune-data.json
├── scripts/build-page.js
├── tests/fortune-data.test.js
├── robots.txt
└── README.md
```

## 检查

```bash
npm test
```

仓库里没有打包器。页面是静态文件。

## 部署

本仓库目前没有启用 GitHub Pages，也没有公开站点域名。部署、域名和 DNS 不在当前改动范围内。站点上线前再补绝对 canonical 和 sitemap。

## 许可证

MIT License
