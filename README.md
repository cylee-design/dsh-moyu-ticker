# DSH 摸鱼看盘插件

一个给 [DeepSeek Harness](https://github.com/ccch1mneyyy/dsh-Go) 用的侧边栏小插件：查看链上合约价格，方便上班看盘。左下角一行小字，瞄一眼就够了。

![侧边栏效果](assets/screenshot-hd.png)

## 它解决什么

问一句行情，就得开一个对话、载入一遍历史上下文，一次好几毛钱。

这个插件不进对话、不载入上下文、不消耗任何 token。数据每 60 秒从 Gate 公开接口在网页里直接拉，纯显示。

默认是 MU、SK hynix（SKHYNIX_USDT）、SanDisk（SNDK_USDT）三个链上美股永续合约——就是那批盯得最勤的。

## 功能

- 低调：一行小字，压成次要文字色，不弹窗、不抢焦点。侧栏展开时多显示现价，收起时只留代码和涨跌幅。
- 选标的：行末 ⚙ 点开勾选，22 个已核实存在的 Gate 合约（MU / SK / SNDK / NVDA / AMD / TSM / INTC / AAPL / MSFT / GOOGL / AMZN / META / NFLX / TSLA / PLTR / ORCL / COIN / SOXL + BTC / ETH / SOL / XAU）。选择存在浏览器本地，刷新保留。
- 折叠：行首 ▾ 收成 ▸，不想看时能收掉。
- 手动刷新：行末 ↻，鼠标悬停显示最后更新时间。
- 抗网络抖动：拉取失败就保留上一次数值，不会打断侧栏、不会显示一堆报错。

## 安装

1. 下载本仓库源码到本地。
2. 打开 DSH 的插件管理，安装本地 bundle，目录指向本仓库根（就是有 `package.json` 的这一层）。
3. 刷新 DSH 页面，左下角出现一行行情字就生效了。

## 改标的 / 改刷新间隔

可选列表在 `client.js` 顶部的 `AVAILABLE` 数组；刷新间隔在同一文件的 `setInterval(load, 60000)`（单位毫秒）。新增合约前先到 `https://api.gateio.ws/api/v4/futures/usdt/contracts` 确认它确实存在，否则那一行会显示 `--`。

## 说明

- 数据来自第三方公开接口，仅供参考，不构成投资建议。
- 插件只在浏览器端发请求，不上传你的任何对话内容。
- 包名沿用 `@local/gate-contract-ticker`，作为源码仓库直接装本地 bundle 不受影响；若要上架插件市场，需要改成正式包名并发布到 npm。
