# DSH 摸鱼看盘插件

查看链上合约价格，方便上班看盘。在左侧任务栏底部用一行小字显示链上美股永续合约的涨跌，默认标的为 MU、SK hynix（SKHYNIX_USDT）、SanDisk（SNDK_USDT）。

数据每 60 秒从 Gate 公开接口 `https://api.gateio.ws/api/v4/futures/usdt/tickers` 直接拉取，在网页里完成，不进对话、不载入上下文、不消耗 token。侧栏展开时同时显示现价，收起时只保留代码和涨跌幅，不占空间、不弹窗、不抢焦点。

网络失败时保留上一次数值，不打断侧栏。合约与刷新间隔写在 `client.js` 顶部的 `CONTRACTS` 与 `setInterval` 里，改标的可直接编辑这两处。
