# ORCA-REPORT-20270101 黄大仙灵签审查

仓库：`liangsili2022/wong-tai-sin-fortune`  
分支：`wong-tai-sin-review-20270101`  
审查日：2027-01-01  
范围：求签/解签、签文数据、移动端、加载、无障碍、站内 SEO。未买域名，未改 DNS，未启用 GitHub Pages，未合并 `main`。

## 审查结论

上线前的公开仓库不能完成一次有效求签。页面脚本读取 `number`、`level`、`text`、`interpretation`，数据文件只有 `fortune` 和 `signature`。签文是 96 条英文幸运饼干短句，不是一百支黄大仙灵签。`index.html` 引用了仓库里不存在的 `style.css`。`fetch('fortune-data.json')` 在直接打开本地文件时会被浏览器拦住，而 README 写的用法就是直接打开 `index.html`。

因此旧页面的结果会是「第 undefined 签」，样式缺失，目录在点击前是空的。这次改动把求签流程补成可打开、可抽出、可阅读的单页，并标明签文只是整理稿。

## 修复清单

1. 签文改为 100 支，字段为签号、典故、签等、签诗、解曰、释义、事业、财运、姻缘、身体。来源是本机产品目录 `~/产品经理/active/wong-tai-sin-fortune/huangdaxian-data.js`，不是新抓的网页。
2. 签文嵌进页面。直接打开 `index.html` 可以求签，不再依赖 `fetch`。
3. 补上 `style.css`。窄屏按钮纵向排满，高度至少 44px；桌面按钮并排。
4. 求签后焦点移到结果标题，连续两次不抽同一支。减少动效时不做摇签动画。结果用 `textContent` 写入，不用 `innerHTML`，也不再使用 `alert`。
5. `hidden` 按钮补了 `display: none !important`。否则 `.btn { display: inline-flex }` 会把「再求一签」在求签前也显示出来。
6. 一百签目录写在 HTML 正文里。不运行脚本也能按签号阅读。
7. 补了 title、description、Open Graph、`WebApplication` 结构化数据、单一 `h1` 和标题层级、`robots.txt`、页内链接。

## SEO 现状与缺口

已做：

- title：`黄大仙灵签｜在线求签与一百签解签`
- description 说明这是整理稿，不是啬色园官方签文
- `og:title`、`og:description`、`og:type`、`og:locale`
- JSON-LD：`WebApplication`，价格 0，没有编造评分
- 正文有求签说明、三则常见问题和一百签目录
- `robots.txt` 允许抓取

故意没做：

- 没有写 canonical，也没有写 sitemap。GitHub Pages API 返回 404，`https://liangsili2022.github.io/wong-tai-sin-fortune/` 也是 404。写一个不存在的绝对地址会把规范地址指错。
- 没有 `og:image`。仓库里没有可复用的分享图。
- 没有批量做一词一页。

一词一页只作以后的清单，这次没有生成：

- `/qian/1` 到 `/qian/100`：标题用「黄大仙灵签第 N 签 + 典故 + 签等」，正文只放该签，并链回总目录。
- 场景页只做求财、姻缘、事业、健康、出行。每页解释怎么读签，再链到相关签号。
- 有真实域名之后再补绝对 canonical、sitemap、`og:image` 和 Search Console。

## 数据仍未核对

整理稿签等分布是：上上 1、上吉 22、中吉 60、中平 2、下下 15。公开介绍里常见的五档数量不是这个比例。第 9 签签诗用了陶渊明《饮酒》的句子。第 1 签「姜公封相 / 上上」和常见流传的四句签诗一致，但不能据此说其余 99 签已经核对。

页脚和常见问题写明：这不是啬色园黄大仙祠印本，不能代替医疗、法律或财务决定。

## 测试与构建

仓库原来没有测试，也没有打包器。

- `node scripts/build-page.js`：已生成 `index.html`，124215 字节。
- `npm test`：3 项通过。检查 100 签字段、页面内嵌数据与 JSON 一致、样式和 robots 存在。
- 静态服务 `http://127.0.0.1:8765/`，headless 浏览器点过求签、再求一签、目录。抽出的结果包含签诗、解曰和四项释义。连续 12 次没有相邻重复。
- `file://` 打开 `index.html` 后可以求签。
- 1280 宽和 390 宽都看过。390 宽下 `scrollWidth` 没有超出视口，按钮纵向铺满。
- 页面请求只有文档、`style.css`、`script.js`、`favicon.svg`，没有外部字体或 CDN。

## 未验证

- 没有跑 Lighthouse。
- 没有用 VoiceOver 或真实读屏走完整页。无障碍只核对了焦点、按钮名、`hidden`、减少动效和标题层级。
- 没有把 100 签和祠内印本逐条对读。
- 没有搜索量数据，没有部署，没有改 DNS。

## 风险与对应检查

| 风险 | 检查 |
| --- | --- |
| 以后改了 JSON 却忘了重建页面 | `npm test` 比对内嵌数据和 `fortune-data.json` |
| 签等或签诗与印本不符，被当成官方签文 | 页面声明整理稿；上线前逐签核对 |
| 解签短句和商业解签站措辞接近 | 推广前再做文本来源审查，这次没有从第三方页面整段抄录 |
| 身体项里的传统签语被当成医疗建议 | 结果区有娱乐参考声明 |
| 没有规范网址，上线后收录分散 | 有域名后再加 canonical 和 sitemap |

## 下一步：现在不值得按哥飞打法推

哥飞打法要的是已核对的页面、真实域名、一词一页和可收录正文。这个仓库目前没有公开站点，签文还没和印本核对，签等分布也明显偏离常见介绍。现在去铺 100 个长尾页，会把未核对的文本放大。

建议顺序：先核对签诗和签等；确认值得做之后再买域名、补 canonical/sitemap，并只为有搜索需求的签号或场景加页面。在那之前不买域名、不上线、不批量堆页。
