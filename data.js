// Shared data for Weekly Investing Digest
// 2026-07-15a: removed 7 miscategorized tickers from TIER2 (LMT, RTX, TSLA, PANW, CRWD, MU, CRM) per audit + locked framework HBM skip.
// Strict scope: Bucket A = pure picks-and-shovels AGI supplier; defense/cyber/CR...

// Legacy TICKERS IIFE (L25727) builds minimal tickerCard-shape from TIER1+TIER2.
// index.html inline script re-synthesizes TICKERS with full schema (ca, se, ticker, ...).
// Single source of truth = TIER1+TIER2. Do NOT add raw `const TICKERS = [...]` here — both pages load this file and would conflict.

// ============================================================
// NEWS FEED (added 2026-07-15) — injected daily by `news-tier1-daily`
// cron and weekly by `news-tier2-weekly` cron. Each entry shape:
//   {ticker:'VST', tier:1, ts:'2026-07-15T08:30:00Z', source:'Reuters',
//    title:'...', url:'...', sentiment:'bullish'|'bearish'|'neutral'}
// 3-day rolling cap enforced by cron trim logic.
// ============================================================
// DATA_META — auto-managed by dashboard_data_writer.update_data_meta()
var DATA_META = {
  "reporting_period": {
    "start": "2026-12-13",
    "end": "2026-12-20"
  },
  "prices_as_of": "2026-12-20T02:02:04Z",
  "fundamentals_as_of": "2026-12-20T02:02:04Z",
  "news_lookback_days": 3,
  "sources": {
    "price": {
      "name": "yfinance",
      "url": "https://pypi.org/project/yfinance/"
    },
    "fundamentals": {
      "name": "SEC EDGAR XBRL",
      "url": "https://www.sec.gov/edgar"
    },
    "news": {
      "name": "anysearch",
      "url": "https://github.com/furryredball/weekly-digest-dashboard"
    }
  },
  "coverage": {
    "universe": 48,
    "in_tier1": 16,
    "in_tier2": 32,
    "in_tier3": 0,
    "with_price": 48,
    "with_fundamentals": 39,
    "missing_data": 9
  },
  "computed_at": "2026-12-20T02:02:04Z",
  "schema_version": 1
};

const NEWS = [{"ticker":"GDS","tier":1,"ts":"2026-12-17T02:29:12.418681Z","source":"anysearch","title":"Share Quote & Chart","url":"https://investors.gds-services.com/stock-information/stock-quote","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-12-17T02:29:12.418683Z","source":"anysearch","title":"GDS Holdings Limited (GDS) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/GDS/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-17T02:29:15.347527Z","source":"anysearch","title":"NVIDIA Corporation (NVDA) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/NVDA/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-17T02:29:15.347540Z","source":"anysearch","title":"NVIDIA: NVDA Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/NVDA/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-17T02:29:15.347543Z","source":"anysearch","title":"NVDA Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/NVDA","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-17T02:29:16.577947Z","source":"anysearch","title":"Credo Technology Group Holding Ltd (CRDO) Stock Price, News, Quote & ...","url":"https://finance.yahoo.com/quote/CRDO/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-17T02:29:16.577960Z","source":"anysearch","title":"Credo Technology Group: CRDO Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/CRDO/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-17T02:29:16.577961Z","source":"anysearch","title":"CRDO Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/CRDO","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-17T02:29:17.815988Z","source":"anysearch","title":"Republic Services, Inc. (RSG) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/RSG/","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-17T02:29:17.816001Z","source":"anysearch","title":"RSG Stock Price Quote & News - Republic Services","url":"https://robinhood.com/us/en/stocks/RSG/","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-17T02:29:17.816003Z","source":"anysearch","title":"RSG Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/RSG","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-17T02:29:19.634654Z","source":"anysearch","title":"Stock Price & Performance","url":"https://investors.wm.com/why-invest/stock-information/stock-quote-chart","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-17T02:29:19.634669Z","source":"anysearch","title":"Waste Management, Inc. (WM) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/WM/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-17T02:29:19.634671Z","source":"anysearch","title":"WM Stock Price Quote & News - Waste Management","url":"https://robinhood.com/us/en/stocks/WM/","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-17T02:29:20.783087Z","source":"anysearch","title":"Waste Connections: WCN Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/WCN/","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-17T02:29:20.783101Z","source":"anysearch","title":"Waste Connections, Inc. (WCN) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/WCN/","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-17T02:29:20.783103Z","source":"anysearch","title":"WCN Stock Price (XNYS) & Analyst Rating","url":"https://www.morningstar.com/stocks/xnys/wcn/quote","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-17T02:29:22.617230Z","source":"anysearch","title":"NextEra Energy, Inc. (NEE) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/NEE/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-17T02:29:22.617244Z","source":"anysearch","title":"NEE Stock Price Quote & News - NextEra Energy","url":"https://robinhood.com/us/en/stocks/NEE/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-17T02:29:22.617247Z","source":"anysearch","title":"NextEra Energy, Inc. Common Stock (NEE)","url":"https://www.nasdaq.com/market-activity/stocks/nee","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-17T02:29:24.861519Z","source":"anysearch","title":"SNOW Snowflake Inc.","url":"https://finance.yahoo.com/quote/SNOW/","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-17T02:29:24.861533Z","source":"anysearch","title":"Snowflake: SNOW Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/SNOW/","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-17T02:29:24.861536Z","source":"anysearch","title":"SNOW Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/SNOW","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-17T02:29:26.094063Z","source":"anysearch","title":"Oracle Corporation (ORCL) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/ORCL/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-17T02:29:26.094079Z","source":"anysearch","title":"Oracle: ORCL Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/ORCL/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-17T02:29:26.094082Z","source":"anysearch","title":"ORCL Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/ORCL","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-17T02:32:36.544151Z","source":"anysearch","title":"Vistra Corp. (VST)","url":"https://finance.yahoo.com/quote/VST/","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-17T02:32:36.544167Z","source":"anysearch","title":"Vistra: VST Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/VST/","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-17T02:32:36.544170Z","source":"anysearch","title":"Vistra Corp (VST: NYSE) Stock Price & News - Google Finance","url":"https://www.google.com/finance/quote/VST:NYSE?hl=en-US","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-17T02:32:38.546988Z","source":"anysearch","title":"Constellation Energy Corporation (CEG) Stock Price, News, Quote & ...","url":"https://finance.yahoo.com/quote/CEG/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-17T02:32:38.547004Z","source":"anysearch","title":"CEG Stock Price Quote & News - Constellation Energy","url":"https://robinhood.com/us/en/stocks/CEG/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-17T02:32:38.547008Z","source":"anysearch","title":"Constellation Energy Corporation Common Stock (CEG)","url":"https://www.nasdaq.com/market-activity/stocks/ceg","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-18T00:00:49.458997Z","source":"anysearch","title":"Vistra Corp. (VST)","url":"https://finance.yahoo.com/quote/VST/","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-18T00:00:49.459019Z","source":"anysearch","title":"Vistra Corp. Stock Quote (U.S.: NYSE) - VST","url":"https://www.marketwatch.com/investing/stock/vst","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-18T00:00:49.459024Z","source":"anysearch","title":"Vistra: VST Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/VST/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-18T00:00:51.873845Z","source":"anysearch","title":"Constellation Energy Corporation (CEG) Stock Price, News, Quote & ...","url":"https://finance.yahoo.com/quote/CEG/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-18T00:00:51.873860Z","source":"anysearch","title":"Constellation Energy Corp Stock Price Today | NASDAQ: CEG Live","url":"https://www.investing.com/equities/constellation-energy","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-12-18T00:00:51.873867Z","source":"anysearch","title":"Constellation Energy Corp. Stock Quote (U.S. - CEG","url":"https://www.marketwatch.com/investing/stock/ceg","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-18T00:00:53.691573Z","source":"anysearch","title":"Vertiv Holdings Co (VRT) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/VRT/","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-18T00:00:53.691592Z","source":"anysearch","title":"Vertiv Holdings Co. Stock Quote (U.S.: NYSE) - VRT","url":"https://www.marketwatch.com/investing/stock/vrt","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-18T00:00:53.691597Z","source":"anysearch","title":"Vertiv: VRT Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/VRT/","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-12-18T00:00:55.698480Z","source":"anysearch","title":"Eaton Corporation plc (ETN)","url":"https://finance.yahoo.com/quote/ETN/","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-12-18T00:00:55.698493Z","source":"anysearch","title":"Eaton: ETN Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/ETN/","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-12-18T00:00:55.698496Z","source":"anysearch","title":"Eaton Corp. PLC Stock Quote (U.S.: NYSE) - ETN","url":"https://www.marketwatch.com/investing/stock/etn","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-12-18T00:00:57.658154Z","source":"anysearch","title":"GE Vernova Inc. (GEV) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/GEV/","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-12-18T00:00:57.658166Z","source":"anysearch","title":"GEV Stock Price | GE Vernova Inc. Stock Quote (U.S.: NYSE)","url":"https://www.marketwatch.com/investing/stock/gev","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-12-18T00:00:57.658168Z","source":"anysearch","title":"GEV: GE Vernova Inc Stock Price Quote - New York","url":"https://www.bloomberg.com/quote/GEV:US","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-18T00:00:59.010717Z","source":"anysearch","title":"BE Stock Price | Bloom Energy Corp. Stock Quote (U.S.: NYSE)","url":"https://www.marketwatch.com/investing/stock/be","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-18T00:00:59.010738Z","source":"anysearch","title":"Bloom Energy Corporation (BE) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/BE/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-18T00:00:59.010741Z","source":"anysearch","title":"Bloom Energy: BE Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/BE/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-18T00:01:00.204810Z","source":"anysearch","title":"CoreWeave, Inc. (CRWV) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/CRWV/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-18T00:01:00.204824Z","source":"anysearch","title":"CRWV Stock Price | CoreWeave Inc. Cl A Stock Quote (U.S.: Nasdaq)","url":"https://www.marketwatch.com/investing/stock/crwv","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-18T00:01:00.204826Z","source":"anysearch","title":"CoreWeave: CRWV Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/CRWV/","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-12-18T00:01:01.560616Z","source":"anysearch","title":"GDS GDS Holdings Limited","url":"https://finance.yahoo.com/quote/GDS/","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-12-18T00:01:01.560629Z","source":"anysearch","title":"GDS Holdings Ltd. ADR Stock Quote (U.S.: Nasdaq)","url":"https://www.marketwatch.com/investing/stock/gds","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-12-18T00:01:01.560632Z","source":"anysearch","title":"GDS Holdings: GDS Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/GDS/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-18T00:01:02.849325Z","source":"anysearch","title":"NVIDIA Corporation (NVDA) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/NVDA/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-18T00:01:02.849338Z","source":"anysearch","title":"NVIDIA Corp. Stock Quote (U.S.: Nasdaq) - NVDA","url":"https://www.marketwatch.com/investing/stock/nvda","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-18T00:01:02.849341Z","source":"anysearch","title":"NVDA: NVIDIA Corp Stock Price Quote - NASDAQ GS","url":"https://www.bloomberg.com/quote/NVDA:US","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-18T00:01:04.130461Z","source":"anysearch","title":"Credo Technology Group Holding Ltd (CRDO) Stock Price, News, Quote & ...","url":"https://finance.yahoo.com/quote/CRDO/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-18T00:01:04.130476Z","source":"anysearch","title":"Credo Technology Group: CRDO Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/CRDO/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-18T00:01:04.130497Z","source":"anysearch","title":"CRDO Stock Price | Credo Technology Group Holding Ltd. Stock Quote (U.S.","url":"https://www.marketwatch.com/investing/stock/crdo","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-18T00:01:05.339936Z","source":"anysearch","title":"Republic Services, Inc. (RSG) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/RSG/","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-18T00:01:05.339951Z","source":"anysearch","title":"Republic Services (RSG) Stock price today - quote & chart","url":"https://www.kraken.com/stocks/rsg","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-18T00:01:05.339953Z","source":"anysearch","title":"Republic Services Inc. Stock Quote (U.S.: NYSE) - RSG","url":"https://www.marketwatch.com/investing/stock/rsg","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-18T00:01:07.127229Z","source":"anysearch","title":"Waste Management, Inc. (WM) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/WM/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-18T00:01:07.127241Z","source":"anysearch","title":"Waste Management, Inc. Common Stock (WM)","url":"https://www.nasdaq.com/market-activity/stocks/wm","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-18T00:01:07.127244Z","source":"anysearch","title":"Waste Management Inc. Stock Quote (U.S. - WM","url":"https://www.marketwatch.com/investing/stock/wm","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-18T00:01:08.928310Z","source":"anysearch","title":"Waste Connections, Inc. (WCN) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/WCN/","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-18T00:01:08.928323Z","source":"anysearch","title":"WCN Stock Price | Waste Connections Inc. Stock Quote (U.S.: NYSE)","url":"https://www.marketwatch.com/investing/stock/wcn","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-18T00:01:08.928325Z","source":"anysearch","title":"Waste Connections: WCN Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/WCN/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-18T00:01:10.954723Z","source":"anysearch","title":"NextEra Energy, Inc. (NEE) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/NEE/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-18T00:01:10.954739Z","source":"anysearch","title":"NextEra Energy, Inc. Common Stock (NEE)","url":"https://www.nasdaq.com/market-activity/stocks/nee","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-18T00:01:10.954743Z","source":"anysearch","title":"NEE Stock Quote Price and Forecast","url":"https://www.cnn.com/markets/stocks/NEE","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-18T00:01:13.605487Z","source":"anysearch","title":"Snowflake Inc. (SNOW) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/SNOW/","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-18T00:01:13.605501Z","source":"anysearch","title":"SNOW Stock Price | Snowflake Inc. Stock Quote (U.S.: NYSE)","url":"https://www.marketwatch.com/investing/stock/snow","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-18T00:01:13.605504Z","source":"anysearch","title":"Snowflake: SNOW Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/SNOW/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-18T00:01:15.014153Z","source":"anysearch","title":"Oracle Corporation (ORCL) Stock Price, News, Quote & History","url":"https://finance.yahoo.com/quote/ORCL/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-18T00:01:15.014166Z","source":"anysearch","title":"Oracle: ORCL Stock Price Quote & News","url":"https://robinhood.com/us/en/stocks/ORCL/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-18T00:01:15.014169Z","source":"anysearch","title":"Oracle Corp. Stock Quote (U.S.: NYSE) - ORCL","url":"https://www.marketwatch.com/investing/stock/orcl","sentiment":"neutral"},{"ticker":"TLN","tier":2,"ts":"2026-12-20T02:01:16.507751Z","source":"anysearch","title":"Talen Energy Corporation (TLN) Latest Stock News & Headlines","url":"https://ca.finance.yahoo.com/quote/TLN/news/","sentiment":"neutral"},{"ticker":"GE","tier":2,"ts":"2026-12-20T02:01:18.948809Z","source":"anysearch","title":"GE Aerospace (GE) Stock Price, News, Quote & History","url":"https://ca.finance.yahoo.com/quote/GE/latest-news/","sentiment":"neutral"},{"ticker":"EQIX","tier":2,"ts":"2026-12-20T02:01:20.888610Z","source":"anysearch","title":"Equinix, Inc. (EQIX:US) Stock Overview","url":"https://defillama.com/equities/EQIX%3AUS","sentiment":"neutral"},{"ticker":"DLR","tier":2,"ts":"2026-12-20T02:01:23.125247Z","source":"anysearch","title":"What happened to my DLR positions, -30%??? : r/CanadianInvestor","url":"https://www.reddit.com/r/CanadianInvestor/comments/1jbwn1l/what_happened_to_my_dlr_positions_30/","sentiment":"neutral"},{"ticker":"ANET","tier":2,"ts":"2026-12-20T02:01:24.407411Z","source":"anysearch","title":"Arista Networks (ANET) Is In Focus Again, So What Is The Market Weighing?","url":"https://finance.yahoo.com/markets/stocks/articles/arista-networks-anet-focus-again-181545597.html","sentiment":"neutral"},{"ticker":"AMD","tier":2,"ts":"2026-12-20T02:01:25.959722Z","source":"anysearch","title":"Advanced Micro Devices, Inc. (AMD)","url":"https://finance.yahoo.com/quote/AMD/","sentiment":"neutral"},{"ticker":"AVGO","tier":2,"ts":"2026-12-20T02:01:27.306202Z","source":"anysearch","title":"Investors Are Gobbling Up Broadcom (AVGO) Shares Ahead of These Shareholder Initiatives","url":"https://finance.yahoo.com/markets/stocks/articles/investors-gobbling-broadcom-avgo-shares-024525142.html","sentiment":"neutral"},{"ticker":"MRVL","tier":2,"ts":"2026-12-20T02:01:29.111019Z","source":"anysearch","title":"Marvell Technology Stock Price: MRVL Stock Chart, Market Cap & News Today","url":"https://www.coingecko.com/en/stocks/marvell-technology","sentiment":"neutral"},{"ticker":"ARM","tier":2,"ts":"2026-12-20T02:01:32.638686Z","source":"anysearch","title":"Arm Holdings plc Tokenized Stock (Ondo) Price (ARMON)","url":"https://www.coinbase.com/en-gb/price/arm-holdings-plc-ondo-tokenized-stock","sentiment":"neutral"},{"ticker":"MSFT","tier":2,"ts":"2026-12-20T02:01:34.628233Z","source":"anysearch","title":"Microsoft Stock Price: MSFT Stock Chart, Market Cap & News Today","url":"https://www.coingecko.com/en/stocks/microsoft","sentiment":"neutral"},{"ticker":"GOOG","tier":2,"ts":"2026-12-20T02:01:36.219684Z","source":"anysearch","title":"Alphabet (Nasdaq:GOOGL) - Stock Analysis","url":"https://simplywall.st/stocks/us/media/nasdaq-googl/alphabet","sentiment":"neutral"},{"ticker":"PLTR","tier":2,"ts":"2026-12-20T02:01:37.271938Z","source":"anysearch","title":"Palantir Technologies Inc. (PLTR)","url":"https://finance.yahoo.com/quote/PLTR/","sentiment":"neutral"},{"ticker":"META","tier":2,"ts":"2026-12-20T02:01:39.669031Z","source":"anysearch","title":"META Stock Alert: What to Know as Meta Platforms Announces Stock Split","url":"https://finance.yahoo.com/markets/stocks/articles/meta-stock-alert-know-meta-185154035.html","sentiment":"neutral"},{"ticker":"AMZN","tier":2,"ts":"2026-12-20T02:01:42.033185Z","source":"anysearch","title":"Amazon.com (Nasdaq:AMZN) - Stock Analysis","url":"https://simplywall.st/stocks/us/retail/nasdaq-amzn/amazoncom","sentiment":"neutral"},{"ticker":"HON","tier":2,"ts":"2026-12-20T02:01:45.089974Z","source":"anysearch","title":"Honeywell Aerospace Inc. (HONA) Stock Price, News, Quote & History","url":"https://ca.finance.yahoo.com/quote/HONA/","sentiment":"neutral"},{"ticker":"UNH","tier":2,"ts":"2026-12-20T02:01:46.669328Z","source":"anysearch","title":"UnitedHealth Group Incorporated (UNH) Stock Price, News, Quote & History","url":"https://ca.finance.yahoo.com/quote/UNH/latest-news/","sentiment":"neutral"},{"ticker":"LLY","tier":2,"ts":"2026-12-20T02:01:47.824107Z","source":"anysearch","title":"Eli Lilly and Company (LLY) Stock Price, News, Quote & History","url":"https://ca.finance.yahoo.com/quote/LLY/latest-news/","sentiment":"neutral"},{"ticker":"JNJ","tier":2,"ts":"2026-12-20T02:01:49.600206Z","source":"anysearch","title":"Johnson & Johnson (Derivatives) Price (JNJ/USD) Today","url":"https://www.binance.com/en/price/johnson-johnson-derivatives","sentiment":"neutral"},{"ticker":"JPM","tier":2,"ts":"2026-12-20T02:01:51.776168Z","source":"anysearch","title":"JPMorgan Picks Its 'Top 3 Magnificent Seven Stocks' to Buy for 2027","url":"https://finance.yahoo.com/markets/stocks/articles/jpmorgan-picks-top-3-magnificent-213000350.html","sentiment":"neutral"},{"ticker":"BAC","tier":2,"ts":"2026-12-20T02:01:54.050555Z","source":"anysearch","title":"Bank of America (NYSE:BAC) - Stock Analysis","url":"https://simplywall.st/stocks/us/banks/nyse-bac/bank-of-america","sentiment":"neutral"}];

// ============================================================
// LINUS'S OVERVIEW (added 2026-07-15) — narrative commentary by
// sector, refreshed every 3 days by `overview-refresh` cron. Shape:
//   {sector:'power'|'compute'|'semis'|'nonagi'|'sentiment',
//    ts:'2026-07-15T09:00:00Z', body:'paragraph text...'}
// Voice: 港式英文混繁中 (matches existing dashboard tone).
// Seed entries below preserve the original hardcoded content.
// ============================================================
const OVERVIEW = [{sector:'power',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>電力 Power bottleneck</strong> — gas turbine backlog, SMR timeline, nuclear PPA tailwinds. VST/CEG keep leading on ERCOT scarcity pricing. 近 3 日重點: hyperscaler power-purchase flows 持續 dominate narrative。Watch TLN nuclear pipeline 及 BE fuel-cell demand.'},{sector:'compute',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>GPU Cloud</strong> — neocloud re-rating, hyperscaler capacity, AI inference demand。CRWV 係核心 bottleneck proxy, GDS data-center REIT 配合。近 3 日焦點: cloud capex 同 GPU rental rate 既 correlation。避開 direct LLM exposure per locked framework。'},{sector:'semis',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>半導體</strong> — TSM/NVDA/CRDO CoWoS spread, fwd P/E compression, insider activity。Skip MU/Hynix per locked framework (DRAM/NAND = commodity Buffett 0/20)。Observe-only TSMC, active NVDA/CRDO。近 3 日 signal: insider sells 同 short-interest divergence。'},{sector:'software',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>Software demand-side</strong> — SNOW/ORCL capture AGI demand, not bottleneck。近 3 日 catalyst: FY26 forward-guidance dispersion, enterprise AI 部署 speed。Bucket C = demand-side beneficiary, framework 容許 direct 持貨。'},{sector:'nonagi',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>Non-AGI defensive</strong> — WM/RSG/WCN/GFL defensive compounder status。Waste sector RNG = byproduct, NOT power gen industry per locked framing rule。Ranking: WM (scale + landfill moat) > RSG (best BS, 32.1% EBITDA margin) > WCN (insider signal + Q2 7/22 catalyst)。Terminal value 不 depend on AGI。'},{sector:'sentiment',ts:'2026-12-18T20:01:17.543337Z',body:'<strong>Sentiment signals</strong> — analyst upside surprises, insider sell/buy imbalance, contrarian picks。INCLUDES: ORCL (+88% upside), GDS (+61%), NVDA (+56%), CEG (+56%)。EXCLUDES: CRDO (insider sells $8.3M), BE (insider sells $2.5M)。Filter >3d 之前 dedupe。'}];

const SECTORS = {power:['VST','CEG','TLN','VRT','ETN','GEV','BE'],compute:['CRWV','GDS'],semis:['NVDA','CRDO'],software:['SNOW','ORCL'],nonagi:['RSG','WM','WCN','NEE']};
const SECTOR_NAMES = {power:'Power',compute:'Compute Infra',semis:'半導體',software:'Software',nonagi:'Non AGI'};
const SECTOR_SUBTITLES = {power:'電力 bottleneck · 7 tickers · Tier 1-3',compute:'GPU Cloud + networking · 2 tickers',semis:'Observe only · 2 tickers',software:'Data + apps · 2 tickers',nonagi:'避險 defensive · 4 tickers (waste + utility)'};

function _esc(s){return (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function _yahooUrl(ticker){
  // BRK.B → BRK-B; everything else passes through
  var enc = String(ticker).replace(/\./g,'-');
  return 'https://finance.yahoo.com/quote/'+encodeURIComponent(enc)+'/';
}
function _fmtN(v,d){
  if(v==null||v===''||(typeof v==='number'&&isNaN(v)))return '—';
  if(typeof v==='string')v=parseFloat(v);
  if(isNaN(v))return '—';
  return v.toLocaleString('en-US',{minimumFractionDigits:(d==null?2:d),maximumFractionDigits:(d==null?2:d)});
}
function _fmtBig(v){
  // Format big numbers: 1234567890 → "1.23B", 12345678 → "12.3M", 12345 → "12.3K"
  if(v==null||v===''||isNaN(parseFloat(v)))return '—';
  v=parseFloat(v);
  if(Math.abs(v)>=1e12)return (v/1e12).toFixed(2)+'T';
  if(Math.abs(v)>=1e9)return (v/1e9).toFixed(2)+'B';
  if(Math.abs(v)>=1e6)return (v/1e6).toFixed(1)+'M';
  if(Math.abs(v)>=1e3)return (v/1e3).toFixed(1)+'K';
  return v.toFixed(0);
}
function tickerCard(t){
  var tc=(t.conviction_tier==1?'tier-1':t.conviction_tier==2?'tier-2':t.conviction_tier==3?'tier-3':t.conviction_tier==4?'tier-4':'tier-unrated');
  var tl=(String(t.tier||'Unrated').match(/Tier\s*\d+|Unrated/i)||['','UNRATED'])[0].toUpperCase();
  var priceClass=t.trend==='↑'?'ticker-price-up':'ticker-price-down';
  var gradeClass='grade-'+(t.grade==='B+'?'B-plus':String(t.grade).replace('+','-plus'));
  var p=parseFloat(t.price);
  var priceStr=!isNaN(p)?'$'+p.toFixed(p<1?4:2):'—';
  // Build fundamentals row (PE / MCap / Upside) + Yahoo link button
  var pe=t.pe!=null&&t.pe!==''?'<span class="ticker-fund"><span class="ticker-fund-label">PE</span>'+_fmtN(t.pe,1)+'</span>':'';
  var mc=t.mc!=null&&t.mc!==''?'<span class="ticker-fund"><span class="ticker-fund-label">MCap</span>'+_fmtBig(t.mc)+'</span>':'';
  var up=t.upside!=null&&t.upside!==''?'<span class="ticker-fund"><span class="ticker-fund-label">Upside</span><span class="'+(t.upside>=0?'up-pos':'up-neg')+'">'+(t.upside>=0?'+':'')+_fmtN(t.upside,1)+'%</span></span>':'';
  return '<div class="ticker-card" data-ticker="'+_esc(t.ticker)+'">'
    +'<div class="ticker-head"><div class="ticker-symbol"><a href="'+_yahooUrl(t.ticker)+'" target="_blank" rel="noopener">'+_esc(t.ticker)+'</a></div><span class="sector-tier-badge '+tc+'">'+tl+'</span></div>'
    +'<div class="ticker-price-row"><span class="ticker-price '+priceClass+'">'+priceStr+'</span><span class="'+priceClass+'">'+t.trend+' '+_esc(t.pct||'—')+'</span><span class="ticker-score '+gradeClass+'">'+(t.score==null?'insufficient data':_esc(t.score)+' '+_esc(t.grade||''))+'</span></div>'
    +(pe||mc||up?'<div class="ticker-fund-row">'+pe+mc+up+'</div>':'')
    +'<div class="ticker-name">'+_esc(t.name)+'</div>'
    +(t.desc?'<div class="ticker-desc">'+_esc(t.desc)+'</div>':'')
    +(t.why?'<div class="ticker-why">💡 '+_esc(t.why)+'</div>':'')
    +'<div class="ticker-news-count">'+(t.news&&t.news.length?t.news.length+' news items':'No news')+'</div>'
    +(t.news&&t.news[0]?'<div class="ticker-signal"><div class="ticker-signal-label">Latest</div>'+_esc((t.news[0].title||'').slice(0,100))+'...</div>':'')
    +'<div class="ticker-yahoo"><a href="'+_yahooUrl(t.ticker)+'" target="_blank" rel="noopener">Yahoo Finance ↗</a></div>'
    +'</div>';
}

function renderSectorGrid(id, list, _tickersMap){
  var g=document.getElementById(id);if(!g)return;
  // _tickersMap is the legacy-shape array passed from caller (index.html synthesizes from TIER1+TIER2;
  // sector pages can build a minimal one). Falls back to empty if not provided.
  var src = _tickersMap || (typeof TICKERS !== 'undefined' ? TICKERS : []);
  var ts=src.filter(function(t){return list.indexOf(t.ticker)>=0});
  g.innerHTML=ts.length?ts.map(tickerCard).join(''):'<div style="color:var(--text-muted);padding:40px;text-align:center;">No tracked tickers this week</div>';
}
// ============================================================
// LINUS INVEST — 55-stock two-tier (3-lens Munger/Buffett/Bezos)
// ============================================================
// ⚠️ MIXED MODE (2026-07-05):
// Non-AGI basket (WM/RSG/WCN/AMT) has REAL Munger/Buffett/Bezos scores
// from business-model-quality-gate 2026-07-05 evaluation. AGI bucket still
// uses proxy heuristic until 55-stock dataset arrives.
//
// Sector bias:
//   power:    M=17 B=14 Bz=10  (structural moat, moderate ROE, low growth)
// Resolve sector name from SECTORS map (ticker→sector name)
var _sectorByTicker = {};
Object.keys(SECTORS).forEach(function(k){
  SECTORS[k].forEach(function(t){ _sectorByTicker[t] = SECTOR_NAMES[k] || k; });
});
var TIER1 = [
  { t:"VST", p:139.86, se:"power", ca:"agi", name:"Vistra Energy", desc:"Texas-based integrated utility with the lowest-cost nuclear and gas fleet in the most load-growth-rich region of the US.", why:"Geographic moat in ERCOT/PJM scarcity-priced markets", roe:18.47, roic:3.3, bp:90.9, ev:14.17, ups:42.6, mg:22, bf:20, bz:21 },
  { t:"CEG", p:273.67, se:"power", ca:"agi", name:"Constellation Energy", desc:"Largest US nuclear power operator with 33GW of irreplaceable assets.", why:"Hyperscaler PPA tailwind + Three Mile Island restart validates nuclear pricing power", roe:15.97, roic:4, bp:70, ev:23.13, ups:52.2, mg:21, bf:17, bz:15 },
  { t:"VRT", p:191.81, se:"power", ca:"agi", name:"Vertiv", desc:"Dominant global supplier of thermal management and power distribution for data centers.", why:"Liquid cooling bottleneck as GPU density rises above 100kW per rack", roe:33.82, roic:18.55, bp:94.7, ev:29.73, ups:-15.3, mg:22, bf:18, bz:16 },
  { t:"ETN", p:335.34, se:"power", ca:"agi", name:"Eaton Corp", desc:"Diversified power management for data centers and grid upgrades transformers/switchgear.", why:"2-3 year transformer lead times lock in pricing power through decade", roe:21.05, roic:13.14, bp:64.1, ev:22.56, ups:1.2, mg:22, bf:18, bz:16 },
  { t:"GEV", p:817.66, se:"power", ca:"agi", name:"GE Vernova", desc:"Gas turbine + wind power equipment maker benefiting from US/EU data center grid buildout.", why:"Gas turbine order backlog multi-year direct AI infrastructure beneficiary", roe:43.69, roic:6.3, bp:75, ev:45.89, ups:-16.8, mg:21, bf:17, bz:18 },
  { t:"BE", p:212.87, se:"power", ca:"agi", name:"Bloom Energy", desc:"Solid-oxide fuel cell manufacturer for onsite power without grid interconnection.", why:"Grid interconnection 4-7 year waits make fuel cells a niche but valuable option", roic:1.89, bp:51.6, ev:1068.65, ups:-30, mg:19, bf:15, bz:12 },
  { t:"CRWV", p:55.51, se:"compute", ca:"agi", name:"CoreWeave", desc:"GPU cloud provider built for AI workloads with 20+ data centers running tens of thousands of NVIDIA GPUs.", why:"No proprietary technology pricing pressure when GPU supply normalizes", bp:57.1, ev:23.11, ups:42.9, mg:10, bf:8, bz:16 },
  { t:"GDS", p:13.66, se:"compute", ca:"agi", name:"GDS Holdings", desc:"China carrier-neutral data center operator serving Chinese cloud providers.", why:"China AI buildout leverage but entirely China-risk-laden watchlist speculation", roe:3.54, roic:1.35, bp:90, ev:13.12, ups:61.3, mg:11, bf:8, bz:17 },
  { t:"NVDA", p:141.22, se:"semis", ca:"agi", name:"NVIDIA", desc:"Designer of AI accelerators and CUDA ecosystem that defines AI training and inference.", why:"CUDA moat is years of developer tooling pricing power into next decade", roe:76.33, roic:62.88, bp:75.9, ev:31.43, ups:31.1, mg:15, bf:15, bz:19 },
  { t:"CRDO", p:102.41, se:"semis", ca:"agi", name:"Credo Technology", desc:"High-speed connectivity serdes and retimers for AI networking at 800G/1.6T.", why:"Networking fabric bottleneck as GPU clusters scale to hundreds of thousands of chips", roe:22.89, roic:21.02, bp:86.7, ev:62.25, ups:-13.4, mg:16, bf:16, bz:21 },
  { t:"RSG", p:242.76, se:"nonagi", ca:"nonagi", name:"Republic Services", desc:"Second-largest US waste services with 14M customers across 40+ states.", why:"Contractual price escalators + landfill permits provide inflation-protected compounding", roe:17.87, roic:8.83, bp:54.3, ev:13.07, ups:11.6, mg:22, bf:20, bz:16 },
  { t:"WM", p:236.37, se:"nonagi", ca:"nonagi", name:"Waste Management", desc:"North America's largest waste services with 300 landfills and 25000 collection vehicles.", why:"Best landfill network and route density natural monopoly economics", roe:27.11, roic:8.88, bp:57.1, ev:15.44, ups:9.1, mg:22, bf:22, bz:16 },
  { t:"WCN", p:169.62, se:"nonagi", ca:"nonagi", name:"Waste Connections", desc:"North American waste services focused on secondary and exclusive markets with multi-year contracts.", why:"Higher margins from monopolistic small-market positions", roe:13.13, roic:6.82, bp:78.8, ev:18.01, ups:19.1, mg:18, bf:20, bz:16 },
  { t:"NEE", p:82.24, se:"nonagi", ca:"nonagi", name:"NextEra Energy", desc:"Largest US renewable utility: FPL rate-base (50-60% EV) + NEER merchant renewables (40-50% EV).", why:"Bucket B per primary mix — FPL regulated rate-base > NEER merchant. ⚠ MONITOR: NEER has hyperscaler DC PPA exposure (24/7 clean energy contracts). If NEER >50% EV, reclassify to Bucket A.", roe:12.51, roic:4.23, bp:66.7, ev:16.12, ups:10.4, mg:17, bf:16, bz:15 },
  { t:"SNOW", p:294.88, se:"software", ca:"demand", name:"Snowflake", desc:"Cloud data platform for warehousing/analytics/AI across multi-cloud.", why:"Switching cost moat in enterprise data + multi-cloud architecture", bp:80.8, ups:3.4, mg:13, bf:17, bz:15 },
  { t:"ORCL", p:120.55, se:"software", ca:"demand", name:"Oracle", desc:"Enterprise software + cloud infrastructure OCI with database moat pivoting to AI.", why:"OCI multi-cloud strategy extends database moat to AI workloads", roe:40.2, roic:7.99, bp:65.1, ev:26.11, ups:109.1, mg:16, bf:17, bz:15 }
];
var TIER2 = [
  { t:"TLN", p:409.15, se:"power", ca:"agi", name:"Talen Energy", desc:"Independent power producer owning 1.2GW Susquehanna nuclear plant with 300MW Nautilus AI campus.", why:"Susquehanna site most valuable industrial real estate in PJM", roic:0.16, bp:100, ev:45.31, ups:21.3, mg:19, bf:16, bz:12 },
  { t:"GE", p:339.44, se:"power", ca:"agi", name:"General Electric", desc:"Aerospace power systems and grid equipment benefiting from AI infrastructure capex.", why:"GE Vernova spinoff parent grid equipment exposure with smaller scale than GEV/Eaton", roe:46.6, roic:8.12, bp:68.6, ev:27.92, ups:99.9, mg:18, bf:15, bz:15 },
  { t:"EQIX", p:1054.31, se:"compute", ca:"agi", name:"Equinix", desc:"Global data center REIT with 260+ IBX colocation facilities across 30+ metros.", why:"Colocation scale leader but stock at premium quality but expensive", roe:9.54, roic:4.36, bp:75, ev:23.57, ups:0.7, mg:15, bf:12, bz:15 },
  { t:"DLR", p:172.85, se:"compute", ca:"agi", name:"Digital Realty Trust", desc:"Data center REIT with 300+ facilities across 50+ metros globally.", why:"Diversified DC exposure at slightly lower multiple than EQIX", roe:5.71, roic:1.3, bp:60.4, ev:20.59, ups:21.9, mg:15, bf:12, bz:15 },
  { t:"ANET", p:226.2, se:"compute", ca:"agi", name:"Arista Networks", desc:"Cloud networking platform for hyperscale data centers and AI back-end fabrics.", why:"Dominant in hyperscaler back-end networking alongside Cisco/Broadcom", roe:28.39, roic:22.64, bp:75, ev:37.68, ups:-57.9, mg:18, bf:15, bz:20 },
  { t:"AMD", p:512.84, se:"semis", ca:"agi", name:"Advanced Micro Devices", desc:"CPU and GPU maker competing with Intel and NVIDIA in AI accelerators.", why:"MI300 series traction but margin profile challenged by NVIDIA pricing", roe:6.88, roic:5.4, bp:71.4, ev:47.85, ups:126.9, mg:12, bf:9, bz:21 },
  { t:"AVGO", p:391.05, se:"semis", ca:"agi", name:"Broadcom", desc:"Custom AI silicon ASIC partner for hyperscalers + networking chips + software assets VMware.", why:"Custom ASIC + networking double exposure with VMware cost synergies", roe:28.45, roic:16.36, bp:86.4, ev:50.62, ups:-65.2, mg:18, bf:15, bz:18 },
  { t:"MRVL", p:175.2, se:"semis", ca:"agi", name:"Marvell Technology", desc:"Data center networking and custom silicon for cloud and AI infrastructure.", why:"Custom silicon partner but smaller scale than Broadcom", roe:18.66, roic:5.98, bp:82.2, ev:15.44, ups:153.3, mg:13, bf:10, bz:19 },
  { t:"ARM", p:195.25, se:"semis", ca:"agi", name:"Arm Holdings", desc:"CPU instruction set architecture licensor for mobile/edge/AI inference.", why:"Architectural moat but heavy valuation premium", roe:10.91, roic:7.29, bp:74.1, ev:112.53, ups:90.5, mg:16, bf:12, bz:20 },
  { t:"MSFT", p:452.15, se:"software", ca:"demand", name:"Microsoft", desc:"Software/cloud/AI conglomerate with Azure OpenAI partnership and GitHub Copilot.", why:"Multi-decade compounding with AI optionality through OpenAI partnership", roe:29.65, roic:21.63, bp:80.5, ev:23.6, ups:33.3, mg:18, bf:17, bz:21 },
  { t:"GOOG", p:278.61, se:"software", ca:"demand", name:"Alphabet", desc:"Search/cloud/YouTube conglomerate with internal AI deployment Gemini and TPU infrastructure.", why:"AI optionality through Gemini + TPU + YouTube data moat", roe:31.83, roic:21.82, bp:87.3, ev:21.23, ups:105.1, mg:17, bf:15, bz:22 },
  { t:"PLTR", p:204.26, se:"software", ca:"agi", name:"Palantir Technologies", desc:"Data integration and AI deployment platform for government and enterprise.", why:"Government contracts + AIP but valuation already extreme", roe:22, roic:17.95, bp:46.2, ev:249.48, ups:291.5, mg:14, bf:10, bz:20 },
  { t:"META", p:712.46, se:"software", ca:"demand", name:"Meta Platforms", desc:"Social + advertising + AI infrastructure builder with Llama + Reels + WhatsApp.", why:"AI capex cycle + Reels monetization + WhatsApp Business model", roe:27.83, roic:17.95, bp:80, ev:16.38, ups:44.4, mg:18, bf:15, bz:22 },
  { t:"AMZN", p:264.38, se:"software", ca:"demand", name:"Amazon", desc:"Retail + AWS cloud + advertising + AI infrastructure.", why:"AWS AI infrastructure leader with retail cash flow backstop", roe:18.89, roic:10.7, bp:88.3, ev:15.28, ups:42.7, mg:18, bf:15, bz:22 },
  { t:"HON", p:227.5, se:"power", ca:"agi", name:"Honeywell", desc:"Industrial conglomerate with aerospace building automation and energy transition.", why:"Automation + aerospace diversification with AI data center cooling adjacency", roe:30.63, roic:9.22, bp:64.3, ev:17.88, ups:18.7, mg:17, bf:16, bz:14 },
  { t:"UNH", p:347.28, se:"nonagi", ca:"nonagi", name:"UnitedHealth Group", desc:"Largest US health insurer with Optum healthcare services platform.", why:"Optum + Medicare Advantage scale but regulatory overhang", roe:12.81, roic:8.23, bp:82.7, ev:15.37, ups:-25, mg:16, bf:17, bz:11 },
  { t:"LLY", p:1315.876, se:"nonagi", ca:"nonagi", name:"Eli Lilly", desc:"Pharmaceutical innovator with GLP-1 leader tirzepatide Mounjaro/Zepbound.", why:"GLP-1 franchise + Alzheimer's pipeline at premium valuation", roe:77.78, roic:30.2, bp:73.3, ev:35.81, ups:51.6, mg:17, bf:15, bz:16 },
  { t:"JNJ", p:254.11, se:"nonagi", ca:"nonagi", name:"Johnson & Johnson", desc:"Healthcare conglomerate with pharma medical devices and consumer health.", why:"Dividend aristocrat + MedTech innovation + pharma pipeline", roe:32.87, roic:13.71, bp:52.5, ev:12.97, ups:45.9, mg:17, bf:18, bz:12 },
  { t:"JPM", p:304.23, se:"nonagi", ca:"nonagi", name:"JPMorgan Chase", desc:"Largest US bank with investment banking asset management and consumer banking.", why:"Scale advantage + trading revenue + capital return", roe:15.74, roic:4.23, bp:52.5, ev:18.39, ups:59.6, mg:16, bf:17, bz:12 },
  { t:"BAC", p:46.56, se:"nonagi", ca:"nonagi", name:"Bank of America", desc:"Second-largest US bank with consumer banking wealth management focus.", why:"Rate-sensitive earnings with credit risk in CRE/unsecured portfolios", roe:10.06, roic:3.39, bp:64.8, ev:13.48, ups:45.7, mg:15, bf:16, bz:11 },
  { t:"XOM", p:154.21, se:"nonagi", ca:"nonagi", name:"ExxonMobil", desc:"Largest US supermajor with upstream refining and chemicals.", why:"Permian + Guyana + LNG dividend aristocrat with E&P scale", roe:11.12, roic:6.34, ev:8.16, ups:31.1, mg:15, bf:17, bz:10 },
  { t:"CVX", p:200.57, se:"nonagi", ca:"nonagi", name:"Chevron", desc:"Second-largest US oil major with Permian and LNG export exposure.", why:"Permian + TCO + LNG capex self-funded", roe:6.6, roic:3.59, bp:62.3, ev:7.78, ups:30.1, mg:15, bf:17, bz:10 },
  { t:"WMT", p:121.78, se:"nonagi", ca:"nonagi", name:"Walmart", desc:"Largest US retailer with grocery dominant market share and Walmart+ subscription.", why:"Scale + automation + e-commerce momentum", roe:21.98, roic:11.87, bp:72.7, ev:21.68, ups:14.7, mg:17, bf:16, bz:13 },
  { t:"COST", p:1041.02, se:"nonagi", ca:"nonagi", name:"Costco", desc:"Membership warehouse club with 130M+ members globally.", why:"Membership stickiness + pricing discipline", mg:17, bf:17, bz:12 },
  { t:"HD", p:332.2, se:"nonagi", ca:"nonagi", name:"Home Depot", desc:"Largest US home improvement retailer with pro-customer focus.", why:"Housing cycle exposure but Pro and contractor segments durable", mg:15, bf:15, bz:12 },
  { t:"NKE", p:31.75, se:"nonagi", ca:"nonagi", name:"Nike", desc:"Global athletic footwear and apparel with brand moat in Jordan/Dunk", why:"Turnaround story with channel inventory normalization", mg:14, bf:12, bz:12 },
  { t:"DIS", p:129.095, se:"nonagi", ca:"nonagi", name:"Walt Disney", desc:"Disney+ streaming parks Experiences consumer products linear networks.", why:"Streaming profitability + parks capex cycle", mg:14, bf:12, bz:13 },
  { t:"NBIS", p:106.17, se:"compute", ca:"agi", name:"Nebius Group", desc:"European GPU cloud provider operating AI infrastructure across Europe and North America.", why:"Highest risk in cohort GPU oversupply + Meta cloud competition pressure", mg:10, bf:8, bz:16 },
  { t:"NET", p:374.75, se:"compute", ca:"agi", name:"Cloudflare", desc:"Edge cloud + AI inference platform with global CDN + Workers + R2 storage.", why:"Edge network moat + AI inference economics at lowest latency", mg:16, bf:13, bz:18 },
  { t:"SMCI", p:26.06, se:"semis", ca:"agi", name:"Super Micro Computer", desc:"AI server manufacturer with rack-scale liquid-cooled solutions for GPU clusters.", why:"Direct beneficiary of GPU cluster buildout but margin profile volatile", mg:12, bf:10, bz:19 },
  { t:"MRK", p:136.13, se:"nonagi", ca:"nonagi", name:"Merck", desc:"Global pharmaceutical company with Keytruda cancer blockbuster + vaccines + animal health.", why:"Patent cliff risk for Keytruda but $30B FCF + deep pipeline", mg:17, bf:18, bz:11 },
  { t:"TMO", p:712.39, se:"nonagi", ca:"nonagi", name:"Thermo Fisher Scientific", desc:"Largest life sciences tools + diagnostics company serving pharma and biotech.", why:"Research/diagnostics duopoly with Danaher — recession-resilient recurring revenue", mg:17, bf:18, bz:12 }
]; // TODO: populate 40-stock watchlist with M/B/Bz scores
// ============================================================

// ============================================================
// CONVICTION REGISTRY — approved conviction tiers ONLY.
// Populated exclusively by an approved proposal (see workspace/universe/universe.json).
// Empty = unrated. The UI must say "Unrated"; sector is never a conviction proxy.
// ============================================================
var CONVICTION = {};

// ============================================================
// 5-DIMENSION SCORING (Aschenbrenner Situational Awareness)
// DATA-TRUST CONTRACT (locked 2026-11-15):
//   1. A dimension with no verified input returns null. Never a default number.
//   2. A stock scores only when ALL FIVE dimensions have inputs; otherwise
//      total = null, grade = null, and it is excluded from the ranking.
//   3. Valid component scores are still reported, so partial evidence is visible
//      without being dressed up as a total.
//   4. Real ceiling is 95 (19+20+19+19+18). Thresholds are unchanged; the page
//      copy states the real maximum. Rescaling to 100 is an approval-only change.
// ============================================================
function _scGradeForScore(s){if(s==null)return null;if(s>=85)return 'A';if(s>=75)return 'B+';if(s>=65)return 'B';if(s>=55)return 'B-';if(s>=45)return 'C+';if(s>=35)return 'C';return 'D/F';}
function _scDimFramework(t){if(t.ca==='nonagi')return 9;if(t.ca==='agi'){if(t.tier===1&&(t.se==='power'||t.se==='semis'))return 19;if(t.tier===1&&t.se==='compute')return 16;return 12;}if(t.ca==='demand')return t.tier===1?14:10;return 8;}
function _scDimFundamental(t){const roe=t.roe,roic=t.roic;if(roe==null&&roic==null)return null;if(roic!=null&&roic<0)return 5;let base;if(roe==null){if(roic>=20)base=17;else if(roic>=10)base=14;else if(roic>=5)base=11;else base=8;}else{if(roe>=25)base=18;else if(roe>=20)base=16;else if(roe>=15)base=14;else if(roe>=10)base=12;else if(roe>=5)base=9;else base=6;if(roic!=null){if(roic>=15)base+=2;else if(roic<3&&roe>10)base-=2;}}return Math.max(4,Math.min(20,base));}
function _scDimMomentum(t){const u=t.ups;if(u==null)return null;if(u>=50)return 19;if(u>=30)return 17;if(u>=15)return 14;if(u>=5)return 12;if(u>=0)return 10;if(u>=-10)return 7;if(u>=-25)return 5;return 3;}
function _scDimSentiment(t){const bp=t.bp;if(bp==null)return null;if(bp>=85)return 19;if(bp>=70)return 16;if(bp>=55)return 13;if(bp>=40)return 10;if(bp>=25)return 8;return 5;}
function _scDimScarcity(t){if(t.ca==='nonagi')return 8;if(t.ca==='agi'){if(t.tier===1&&(t.se==='power'||t.se==='semis'))return 18;if(t.tier===1&&t.se==='compute')return 14;return 11;}if(t.ca==='demand')return 10;return 6;}
function _scScoreStock(t){
  const d={framework:_scDimFramework(t),fundamental:_scDimFundamental(t),momentum:_scDimMomentum(t),sentiment:_scDimSentiment(t),scarcity:_scDimScarcity(t)};
  const missing=Object.keys(d).filter(function(k){return d[k]==null;});
  const complete=missing.length===0;
  const total=complete?(d.framework+d.fundamental+d.momentum+d.sentiment+d.scarcity):null;
  return {total:total,dims:d,missing:missing,complete:complete,grade:_scGradeForScore(total)};
}

// Build legacy-shape TICKERS from TIER1+TIER2.
function _scTierLabel(t){const c=CONVICTION[t.t];return (c==null)?'Unrated':('Tier '+c);}
function _scTierEmoji(se){return ({power:'🔋',compute:'🟠',semis:'🟡',software:'🟡',nonagi:'🟢'})[se] || '🟡';}

var TICKERS = (function(){
  var out = [];
  [].concat(TIER1, TIER2).forEach(function(t){
    var isIn1=Array.isArray(TIER1)&&TIER1.indexOf(t)>=0;
    var enriched=Object.assign({},t,{tier:isIn1?1:2});
    var sc=_scScoreStock(enriched);
    var ups=t.ups;
    out.push({
      ticker: t.t, name: t.name || t.t, desc: t.desc || '', why: t.why || '',
      tier: _scTierLabel(t),
      tier_emoji: _scTierEmoji(t.se),
      conviction_tier: CONVICTION[t.t] != null ? CONVICTION[t.t] : null,
      price: t.p,
      trend: ups != null ? (ups >= 0 ? '↑' : '↓') : '—',
      pct:  ups != null ? (ups >= 0 ? '+' : '') + ups.toFixed(1) + '%' : '—',
      score: sc.total, dims: sc.dims, grade: sc.grade,
      score_complete: sc.complete, missing: sc.missing,
      ca: t.ca || '', se: t.se || '',
      pe: t.pe || '', mc: t.mc || '', upside: t.ups || '',
      news: []
    });
  });
  return out;
})();
