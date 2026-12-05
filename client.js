window.__ModuleLoader__.load({
  id: '@local/gate-contract-ticker',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // 可选的标的（已核实 Gate futures 里都存在）
    const AVAILABLE = [
      { contract: 'MU_USDT', label: 'MU' },
      { contract: 'SKHYNIX_USDT', label: 'SK' },
      { contract: 'SNDK_USDT', label: 'SNDK' },
      { contract: 'NVDA_USDT', label: 'NVDA' },
      { contract: 'AMD_USDT', label: 'AMD' },
      { contract: 'TSM_USDT', label: 'TSM' },
      { contract: 'INTC_USDT', label: 'INTC' },
      { contract: 'AAPL_USDT', label: 'AAPL' },
      { contract: 'MSFT_USDT', label: 'MSFT' },
      { contract: 'GOOGL_USDT', label: 'GOOGL' },
      { contract: 'AMZN_USDT', label: 'AMZN' },
      { contract: 'META_USDT', label: 'META' },
      { contract: 'NFLX_USDT', label: 'NFLX' },
      { contract: 'TSLA_USDT', label: 'TSLA' },
      { contract: 'PLTR_USDT', label: 'PLTR' },
      { contract: 'ORCL_USDT', label: 'ORCL' },
      { contract: 'COIN_USDT', label: 'COIN' },
      { contract: 'SOXL_USDT', label: 'SOXL' },
      { contract: 'BTC_USDT', label: 'BTC' },
      { contract: 'ETH_USDT', label: 'ETH' },
      { contract: 'SOL_USDT', label: 'SOL' },
      { contract: 'XAU_USDT', label: 'XAU' },
    ]
    const DEFAULT = ['MU_USDT', 'SKHYNIX_USDT', 'SNDK_USDT']
    const API = 'https://api.gateio.ws/api/v4/futures/usdt/tickers?contract='
    const LS_KEY = '@local/gate-contract-ticker/selected'

    const labelOf = (c) => {
      const a = AVAILABLE.find((x) => x.contract === c)
      return a ? a.label : c
    }
    function loadSelected() {
      try {
        const s = localStorage.getItem(LS_KEY)
        if (s) {
          const a = JSON.parse(s)
          if (Array.isArray(a)) return a.filter((x) => AVAILABLE.some((y) => y.contract === x))
        }
      } catch (e) { /* 读不到就用默认 */ }
      return DEFAULT.slice()
    }
    function saveSelected(a) {
      try { localStorage.setItem(LS_KEY, JSON.stringify(a)) } catch (e) { /* 忽略 */ }
    }

    function fmt(n) {
      const v = Number(n)
      if (!Number.isFinite(v)) return '--'
      return v.toFixed(2)
    }
    function pct(n) {
      const v = Number(n)
      if (!Number.isFinite(v)) return '--'
      return (v >= 0 ? '+' : '') + v.toFixed(2) + '%'
    }

    function Ticker(props) {
      const wide = !!(props && props.wide)
      const [selected, setSelected] = React.useState(loadSelected)
      const [rows, setRows] = React.useState([])
      const [collapsed, setCollapsed] = React.useState(false)
      const [showPanel, setShowPanel] = React.useState(false)
      const [busy, setBusy] = React.useState(false)
      const [stamp, setStamp] = React.useState('')

      const load = async () => {
        if (!selected.length) { setRows([]); return }
        setBusy(true)
        try {
          const data = await Promise.all(selected.map((c) =>
            fetch(API + c)
              .then((r) => (r.ok ? r.json() : Promise.reject(String(r.status))))
              .then((j) => (Array.isArray(j) ? j[0] : null))
              .catch(() => null)
          ))
          setRows(data)
          if (data.some(Boolean)) {
            const d = new Date()
            const p = (x) => ('0' + x).slice(-2)
            setStamp(p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()))
          }
        } catch (e) {
          /* 网络失败保留上一次数值，不打断侧栏 */
        } finally {
          setBusy(false)
        }
      }

      React.useEffect(() => {
        load()
        const id = setInterval(load, 60000)
        return () => clearInterval(id)
      }, [selected])

      const toggle = (c) => {
        const next = selected.indexOf(c) >= 0
          ? selected.filter((x) => x !== c)
          : selected.concat(c)
        setSelected(next)
        saveSelected(next)
      }

      const muted = 'var(--dsw-alias-label-secondary)'
      const btn = {
        border: 'none', background: 'transparent', cursor: 'pointer',
        color: muted, padding: '0 1px', margin: 0,
        fontSize: '10px', lineHeight: '14px', opacity: 0.75,
      }
      const root = { position: 'relative', width: '100%', maxWidth: '100%' }
      const wrap = {
        display: 'flex', alignItems: 'center', gap: '5px',
        width: '100%', minWidth: 0, maxWidth: '100%',
        overflow: 'hidden', whiteSpace: 'nowrap',
        fontSize: '10px', lineHeight: '14px', color: muted,
        fontVariantNumeric: 'tabular-nums', padding: '0 2px',
      }
      const item = { display: 'inline-flex', gap: '3px', alignItems: 'center', flex: '0 0 auto' }
      const panel = {
        position: 'absolute', bottom: 'calc(100% + 4px)', right: 0,
        zIndex: 20, minWidth: '150px', maxHeight: '220px', overflowY: 'auto',
        background: 'var(--dsw-alias-bg-layer-2)',
        border: '1px solid var(--dsw-alias-border-l1)',
        borderRadius: '6px', padding: '4px 6px',
        boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
        fontSize: '10px', lineHeight: '16px', color: muted,
      }
      const opt = {
        display: 'flex', alignItems: 'center', gap: '5px',
        cursor: 'pointer', padding: '1px 0', userSelect: 'none',
      }

      return h('div', { 'data-slot-content': 'gate-contract-ticker', style: root },
        h('div', { style: wrap },
          h('button', {
            type: 'button', style: btn, title: collapsed ? '展开' : '收起',
            onClick: () => setCollapsed(!collapsed),
          }, collapsed ? '▸' : '▾'),
          !collapsed && selected.map((c, i) => {
            const r = rows[i]
            const chg = r ? Number(r.change_percentage) : NaN
            return h('span', { key: c, style: item },
              h('span', { style: { opacity: 0.75 } }, labelOf(c)),
              wide ? h('span', null, r ? fmt(r.last) : '--') : null,
              h('span', null, pct(chg))
            )
          }),
          !collapsed && h('button', {
            type: 'button', style: btn, title: '选择标的',
            onClick: () => setShowPanel(!showPanel),
          }, '⚙'),
          !collapsed && h('button', {
            type: 'button', style: { ...btn, opacity: 0.5 },
            title: stamp ? '最后更新 ' + stamp : '取数失败',
            onClick: load,
          }, busy ? '…' : '↻')
        ),
        showPanel && h('div', { style: panel },
          AVAILABLE.map((a) =>
            h('label', { key: a.contract, style: opt },
              h('input', {
                type: 'checkbox', checked: selected.indexOf(a.contract) >= 0,
                onChange: () => toggle(a.contract),
                style: { margin: 0, width: '11px', height: '11px' },
              }),
              h('span', null, a.label)
            )
          )
        )
      )
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('sidebar.footer.action', () =>
          ctx.slots.register(
            { name: 'sidebar.footer.action', id: 'gate-contract-ticker', order: 5 },
            (props) => h(Ticker, props)
          )
        )
      }
    }
  }
})
