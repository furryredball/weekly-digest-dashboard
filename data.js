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
    "start": "2026-11-23",
    "end": "2026-11-30"
  },
  "prices_as_of": "2026-11-30T00:01:12Z",
  "fundamentals_as_of": "2026-11-30T00:01:12Z",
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
  "computed_at": "2026-11-30T00:01:12Z",
  "schema_version": 1
};

const NEWS = [{"ticker":"TLN","tier":2,"ts":"2026-11-29T02:01:12.808705Z","source":"anysearch","title":"Talen Energy's $9.5B Debt: A Risk to Its Long-Term Growth Plans?","url":"https://www.zacks.com/stock/news/3034332/talen-energy-s-9-5b-debt-a-risk-to-its-long-term-growth-plans?cid=CS-STOCKNEWSAPI-FT-analyst_blog|company_news_energy_sector-3034332","sentiment":"neutral"},{"ticker":"GE","tier":2,"ts":"2026-11-29T02:01:14.813037Z","source":"anysearch","title":"Malaysia Aviation Group Selects GE Aerospace GEnx Engines to Power New 787 Dreamliners","url":"https://www.globenewswire.com/news-release/2026/11/25/3410120/0/en/malaysia-aviation-group-selects-ge-aerospace-genx-engines-to-power-new-787-dreamliners.html","sentiment":"neutral"},{"ticker":"EQIX","tier":2,"ts":"2026-11-29T02:01:16.336809Z","source":"anysearch","title":"EllisDon, Equinix and Compass Datacenters Headline Data Center World's Canadian Debut in Toronto","url":"https://www.businesswire.com/news/home/20261124804097/en/EllisDon-Equinix-and-Compass-Datacenters-Headline-Data-Center-World%E2%80%99s-Canadian-Debut-in-Toronto/","sentiment":"neutral"},{"ticker":"DLR","tier":2,"ts":"2026-11-29T02:01:17.813215Z","source":"anysearch","title":"Data Center REITs: The Boring Way To Own AI","url":"https://seekingalpha.com/article/4971110-data-center-reits-the-boring-way-to-own-ai","sentiment":"neutral"},{"ticker":"ANET","tier":2,"ts":"2026-11-29T02:01:19.287660Z","source":"anysearch","title":"Arista Networks vs. Snowflake: Which Technology Stock Is a Better Buy for 2027?","url":"https://www.fool.com/coverage/better-buy/2026/11/27/arista-networks-vs-snowflake-which-technology-stock-is-a-better-buy-for-2027/","sentiment":"neutral"},{"ticker":"AMD","tier":2,"ts":"2026-11-29T02:01:20.751659Z","source":"anysearch","title":"Trump to break ground on massive Arizona chip plant expansion projected to generate 21,000 jobs","url":"https://nypost.com/2026/11/28/business/trump-to-break-ground-on-massive-arizona-chip-plant-expansion-projected-to-generate-21000-jobs/","sentiment":"neutral"},{"ticker":"AVGO","tier":2,"ts":"2026-11-29T02:01:22.291465Z","source":"anysearch","title":"Trump to break ground on massive Arizona chip plant expansion projected to generate 21,000 jobs","url":"https://nypost.com/2026/11/28/business/trump-to-break-ground-on-massive-arizona-chip-plant-expansion-projected-to-generate-21000-jobs/","sentiment":"neutral"},{"ticker":"MRVL","tier":2,"ts":"2026-11-29T02:01:23.778885Z","source":"anysearch","title":"Marvell Stock Heads Into Tuesday's Earnings on Pace for Its Worst November Since 2000","url":"https://247wallst.com/investing/2026/11/28/marvell-stock-heads-into-tuesdays-earnings-on-pace-for-its-worst-november-since-2000/","sentiment":"neutral"},{"ticker":"ARM","tier":2,"ts":"2026-11-29T02:01:25.702985Z","source":"anysearch","title":"PLTR vs. ARM: Which AI-Tech Stock is Better Positioned Now?","url":"https://www.zacks.com/stock/news/3036849/pltr-vs-arm-which-ai-tech-stock-is-better-positioned-now?cid=CS-STOCKNEWSAPI-FT-analyst_blog|most_popular_stocks-3036849","sentiment":"neutral"},{"ticker":"MSFT","tier":2,"ts":"2026-11-29T02:01:27.204530Z","source":"anysearch","title":"Is Microsoft Office's Moat In Trouble?","url":"https://www.fool.com/investing/2026/11/28/is-microsoft-office-s-moat-in-trouble/","sentiment":"neutral"},{"ticker":"GOOG","tier":2,"ts":"2026-11-29T02:01:28.711025Z","source":"anysearch","title":"GOOGL SHAREHOLDER ACTION REMINDER: Faruqi & Faruqi, LLP Reminds Alphabet Investors of Securities Class Action Lawsuit Deadline on November 30, 2026","url":"https://www.newsfilecorp.com/release/325690/GOOGL-SHAREHOLDER-ACTION-REMINDER-Faruqi-Faruqi-LLP-Reminds-Alphabet-Investors-of-Securities-Class-Action-Lawsuit-Deadline-on-November-30-2026","sentiment":"neutral"},{"ticker":"PLTR","tier":2,"ts":"2026-11-29T02:01:30.245270Z","source":"anysearch","title":"Is Palantir Stock a Buy After Poland Signed a Deal to Use Its AI Software Across Its Military?","url":"https://www.fool.com/investing/2026/11/28/is-palantir-stock-a-buy-after-poland-signed-a-deal-to-use-its-ai-software-across-its-military/","sentiment":"neutral"},{"ticker":"META","tier":2,"ts":"2026-11-29T02:01:31.759880Z","source":"anysearch","title":"Meta Platforms: Looking Beyond Capex, At Efficiency Gains For 2027 (Upgrade)","url":"https://seekingalpha.com/article/4972688-meta-platforms-looking-beyond-capex-at-efficiency-gains-for-2027-rating-upgrade","sentiment":"neutral"},{"ticker":"AMZN","tier":2,"ts":"2026-11-29T02:01:33.313440Z","source":"anysearch","title":"Amazon Has Never Paid a Dividend. That's Exactly Why I'd Own It for the Next Decade.","url":"https://www.fool.com/investing/2026/11/28/amazon-has-never-paid-a-dividend-thats-exactly-why-id-own-it-for-the-next-decade/","sentiment":"neutral"},{"ticker":"HON","tier":2,"ts":"2026-11-29T02:01:34.782019Z","source":"anysearch","title":"Is It Worth Investing in Honeywell International (HON) Based on Wall Street's Bullish Views?","url":"https://www.zacks.com/stock/news/3034423/is-it-worth-investing-in-honeywell-international-hon-based-on-wall-street-s-bullish-views?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|average_broker_rating-3034423","sentiment":"neutral"},{"ticker":"UNH","tier":2,"ts":"2026-11-29T02:01:36.288567Z","source":"anysearch","title":"UNITEDHEALTH GROUP INC. UNH INVESTORS: Contact Kirby McInerney LLP About the Firm's Securities Investigation Following 10.2% Share Drop","url":"https://www.globenewswire.com/news-release/2026/11/25/3410339/937/en/unitedhealth-group-inc-unh-investors-contact-kirby-mcinerney-llp-about-the-firm-s-securities-investigation-following-10-2-share-drop.html","sentiment":"neutral"},{"ticker":"LLY","tier":2,"ts":"2026-11-29T02:01:37.761828Z","source":"anysearch","title":"Lilly highlights strength of breast cancer portfolio with new data across validated drivers of hormone receptor-positive disease at the 2026 San Antonio Breast Cancer Symposium","url":"https://www.prnewswire.com/news-releases/lilly-highlights-strength-of-breast-cancer-portfolio-with-new-data-across-validated-drivers-of-hormone-receptor-positive-disease-at-the-2026-san-antonio-breast-cancer-symposium-302948353.html","sentiment":"neutral"},{"ticker":"JNJ","tier":2,"ts":"2026-11-29T02:01:39.238665Z","source":"anysearch","title":"S&P 500 Market Correction: 3 “Safe” Stocks to Buy Now","url":"https://www.fool.com/investing/2026/11/28/s-and-p-500-market-correction-3-safe-stocks-to-buy-now/","sentiment":"neutral"},{"ticker":"JPM","tier":2,"ts":"2026-11-29T02:01:40.912947Z","source":"anysearch","title":"JPMorgan: A Sector Sell-Off Left It Priced At The Floor","url":"https://seekingalpha.com/article/4972741-jpmorgan-a-sector-sell-off-left-it-priced-at-the-floor","sentiment":"neutral"},{"ticker":"BAC","tier":2,"ts":"2026-11-29T02:01:39.913735Z","source":"anysearch","title":"BAC Investors Have Opportunity to Lead Bank of America Corporation Securities Fraud Lawsuit with SBS Law","url":"https://www.prnewswire.com/news-releases/bac-investors-have-opportunity-to-lead-bank-of-america-corporation-securities-fraud-lawsuit-with-sbs-law-302951546.html","sentiment":"neutral"},{"ticker":"XOM","tier":2,"ts":"2026-11-29T02:01:41.431620Z","source":"anysearch","title":"Exxon Stock Is on Pace for Its Worst Month Since March 2020","url":"https://247wallst.com/investing/2026/11/28/exxon-stock-is-on-pace-for-its-worst-month-since-march-2020/","sentiment":"neutral"},{"ticker":"CVX","tier":2,"ts":"2026-11-29T02:01:43.146139Z","source":"anysearch","title":"Own SCHD? These 6 Dividend Aristocrats Are Protecting Your Income for 2027","url":"https://247wallst.com/investing/etf/2026/11/27/own-schd-these-6-dividend-aristocrats-are-protecting-your-income-for-2027/","sentiment":"neutral"},{"ticker":"WMT","tier":2,"ts":"2026-11-29T02:01:44.603208Z","source":"anysearch","title":"Walmart and Costco Are Beating the S&P 500 and Nasdaq This Year. Here's the Better Buy for 2027.","url":"https://www.fool.com/investing/2026/11/28/walmart-and-costco-are-beating-the-sp-500-and-nasdaq-this-year-heres-the-better-buy-for-2027/","sentiment":"neutral"},{"ticker":"COST","tier":2,"ts":"2026-11-29T02:01:46.080053Z","source":"anysearch","title":"Walmart and Costco Are Beating the S&P 500 and Nasdaq This Year. Here's the Better Buy for 2027.","url":"https://www.fool.com/investing/2026/11/28/walmart-and-costco-are-beating-the-sp-500-and-nasdaq-this-year-heres-the-better-buy-for-2027/","sentiment":"neutral"},{"ticker":"HD","tier":2,"ts":"2026-11-29T02:01:47.591760Z","source":"anysearch","title":"Disney's Beat Expectations, Home Depot's New CEO, and the Defense Company Behind the Grounding","url":"https://www.fool.com/investing/2026/11/28/disney-s-beat-expectations-home-depot-s-new-ceo-and-the-defense-company-behind-the-grounding/","sentiment":"neutral"},{"ticker":"NKE","tier":2,"ts":"2026-11-29T02:01:49.033118Z","source":"anysearch","title":"Nike Stock Is Down 42% in 2026, and Lululemon Is Doing Even Worse","url":"https://247wallst.com/investing/2026/11/26/nike-stock-is-down-42-in-2026-and-lululemon-is-doing-even-worse/","sentiment":"neutral"},{"ticker":"DIS","tier":2,"ts":"2026-11-29T02:01:50.523968Z","source":"anysearch","title":"Disney's Beat Expectations, Home Depot's New CEO, and the Defense Company Behind the Grounding","url":"https://www.fool.com/investing/2026/11/28/disney-s-beat-expectations-home-depot-s-new-ceo-and-the-defense-company-behind-the-grounding/","sentiment":"neutral"},{"ticker":"NBIS","tier":2,"ts":"2026-11-29T02:01:52.320086Z","source":"anysearch","title":"Anthropic Gains 4%, Climbs Back Above $83 IPO Price as Cathie Wood Keeps Buying; SpaceX Rises 3%, Nebius Advances 2%","url":"https://247wallst.com/investing/2026/11/27/anthropic-gains-4-climbs-back-above-83-ipo-price-as-cathie-wood-keeps-buying-spacex-rises-3-nebius-advances-2/","sentiment":"neutral"},{"ticker":"NET","tier":2,"ts":"2026-11-29T02:01:53.789616Z","source":"anysearch","title":"Baron Technology ETF Q3 2026 Portfolio Activity","url":"https://seekingalpha.com/article/4971900-baron-technology-etf-q3-2026-portfolio-activity","sentiment":"neutral"},{"ticker":"SMCI","tier":2,"ts":"2026-11-29T02:01:55.317576Z","source":"anysearch","title":"Supermicro's $80 Billion Sales Ambition Could Change Its Stock Outlook","url":"https://247wallst.com/investing/2026/11/27/supermicros-80-billion-sales-ambition-could-change-its-stock-outlook/","sentiment":"neutral"},{"ticker":"MRK","tier":2,"ts":"2026-11-29T02:01:56.848185Z","source":"anysearch","title":"Merck to Participate in the Citi 2026 Global Healthcare Conference","url":"https://www.businesswire.com/news/home/20261125947929/en/Merck-to-Participate-in-the-Citi-2026-Global-Healthcare-Conference/","sentiment":"neutral"},{"ticker":"TMO","tier":2,"ts":"2026-11-29T02:01:58.325230Z","source":"anysearch","title":"Thermo Fisher Scientific Expands Clinicians' Ability to Monitor Multiple Myeloma with First-of-Its-Kind FDA Clearance","url":"https://www.businesswire.com/news/home/20261124848896/en/Thermo-Fisher-Scientific-Expands-Clinicians-Ability-to-Monitor-Multiple-Myeloma-with-First-of-Its-Kind-FDA-Clearance/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-11-30T00:01:17.535635Z","source":"anysearch","title":"Meet the Industrial Stock That Soared 18% the Day Jensen Huang Returned","url":"https://www.fool.com/investing/2026/11/29/meet-the-industrial-stock-that-soared-18-the-day-jensen-huang-returned/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-11-30T00:01:19.153137Z","source":"anysearch","title":"AI-Driven Hedge Fund Spends $49,315 a Day On Claude — and Still Lost 65% Last Quarter","url":"https://247wallst.com/investing/2026/11/29/ai-driven-hedge-fund-spends-49315-a-day-on-claude-and-still-lost-65-last-quarter/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-11-30T00:01:19.153151Z","source":"anysearch","title":"Aspex Management HK Ltd Purchases 2,352,747 Shares of CoreWeave Inc. $CRWV","url":"https://www.defenseworld.net/2026/11/29/aspex-management-hk-ltd-purchases-2352747-shares-of-coreweave-inc-crwv.html","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-30T00:01:21.874703Z","source":"anysearch","title":"Nvidia Is Down 30% Over the Past Month. Is This a Buying Opportunity or Is More Downside Ahead?","url":"https://www.fool.com/investing/2026/11/29/nvidia-is-down-30-in-from-time-frame-is-this-a-buying-opportunity-or-is-more-downside-ahead/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-30T00:01:21.874715Z","source":"anysearch","title":"Bitcoin vs Nvidia: $1,000 Invested 3 Years Ago, Which Is Worth More Now?","url":"https://247wallst.com/investing/cryptocurrency/2026/11/29/bitcoin-vs-nvidia-1000-invested-3-years-ago-which-is-worth-more-now/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-30T00:01:21.874718Z","source":"anysearch","title":"Opinion | Jensen Huang Bails Out Zohran Mamdani","url":"https://www.wsj.com/opinion/jensen-huang-bails-out-zohran-mamdani-6ea0aa7d","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-11-30T00:01:31.256892Z","source":"anysearch","title":"Snowflake Inc. $SNOW Stock: Avala Global LP Increases Stake","url":"https://www.defenseworld.net/2026/11/29/snowflake-inc-snow-stock-avala-global-lp-increases-stake.html","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-11-30T00:01:32.646525Z","source":"anysearch","title":"Is AI Debt Flashing Red? Here's Two Ways To Check","url":"https://www.benzinga.com/news/26/11/63690427/is-ai-debt-flashing-red-heres-two-ways-to-check","sentiment":"neutral"}];

// ============================================================
// LINUS'S OVERVIEW (added 2026-07-15) — narrative commentary by
// sector, refreshed every 3 days by `overview-refresh` cron. Shape:
//   {sector:'power'|'compute'|'semis'|'nonagi'|'sentiment',
//    ts:'2026-07-15T09:00:00Z', body:'paragraph text...'}
// Voice: 港式英文混繁中 (matches existing dashboard tone).
// Seed entries below preserve the original hardcoded content.
// ============================================================
const OVERVIEW = [{sector:'power',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>電力 Power bottleneck</strong> — gas turbine backlog, SMR timeline, nuclear PPA tailwinds. VST/CEG keep leading on ERCOT scarcity pricing. 近 3 日重點: hyperscaler power-purchase flows 持續 dominate narrative。Watch TLN nuclear pipeline 及 BE fuel-cell demand.'},{sector:'compute',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>GPU Cloud</strong> — neocloud re-rating, hyperscaler capacity, AI inference demand。CRWV 係核心 bottleneck proxy, GDS data-center REIT 配合。近 3 日焦點: cloud capex 同 GPU rental rate 既 correlation。避開 direct LLM exposure per locked framework。'},{sector:'semis',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>半導體</strong> — TSM/NVDA/CRDO CoWoS spread, fwd P/E compression, insider activity。Skip MU/Hynix per locked framework (DRAM/NAND = commodity Buffett 0/20)。Observe-only TSMC, active NVDA/CRDO。近 3 日 signal: insider sells 同 short-interest divergence。'},{sector:'software',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>Software demand-side</strong> — SNOW/ORCL capture AGI demand, not bottleneck。近 3 日 catalyst: FY26 forward-guidance dispersion, enterprise AI 部署 speed。Bucket C = demand-side beneficiary, framework 容許 direct 持貨。'},{sector:'nonagi',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>Non-AGI defensive</strong> — WM/RSG/WCN/GFL defensive compounder status。Waste sector RNG = byproduct, NOT power gen industry per locked framing rule。Ranking: WM (scale + landfill moat) > RSG (best BS, 32.1% EBITDA margin) > WCN (insider signal + Q2 7/22 catalyst)。Terminal value 不 depend on AGI。'},{sector:'sentiment',ts:'2026-11-27T20:00:32.653101Z',body:'<strong>Sentiment signals</strong> — analyst upside surprises, insider sell/buy imbalance, contrarian picks。INCLUDES: ORCL (+88% upside), GDS (+61%), NVDA (+56%), CEG (+56%)。EXCLUDES: CRDO (insider sells $8.3M), BE (insider sells $2.5M)。Filter >3d 之前 dedupe。'}];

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
  { t:"VST", p:122.65, se:"power", ca:"agi", name:"Vistra Energy", desc:"Texas-based integrated utility with the lowest-cost nuclear and gas fleet in the most load-growth-rich region of the US.", why:"Geographic moat in ERCOT/PJM scarcity-priced markets", roe:18.47, roic:3.3, bp:90.9, ev:14.17, ups:42.6, mg:22, bf:20, bz:21 },
  { t:"CEG", p:238.1, se:"power", ca:"agi", name:"Constellation Energy", desc:"Largest US nuclear power operator with 33GW of irreplaceable assets.", why:"Hyperscaler PPA tailwind + Three Mile Island restart validates nuclear pricing power", roe:15.97, roic:4, bp:70, ev:23.13, ups:52.2, mg:21, bf:17, bz:15 },
  { t:"VRT", p:178.71, se:"power", ca:"agi", name:"Vertiv", desc:"Dominant global supplier of thermal management and power distribution for data centers.", why:"Liquid cooling bottleneck as GPU density rises above 100kW per rack", roe:33.82, roic:18.55, bp:94.7, ev:29.73, ups:-15.3, mg:22, bf:18, bz:16 },
  { t:"ETN", p:325.92, se:"power", ca:"agi", name:"Eaton Corp", desc:"Diversified power management for data centers and grid upgrades transformers/switchgear.", why:"2-3 year transformer lead times lock in pricing power through decade", roe:21.05, roic:13.14, bp:64.1, ev:22.56, ups:1.2, mg:22, bf:18, bz:16 },
  { t:"GEV", p:735.31, se:"power", ca:"agi", name:"GE Vernova", desc:"Gas turbine + wind power equipment maker benefiting from US/EU data center grid buildout.", why:"Gas turbine order backlog multi-year direct AI infrastructure beneficiary", roe:43.69, roic:6.3, bp:75, ev:45.89, ups:-16.8, mg:21, bf:17, bz:18 },
  { t:"BE", p:163.02, se:"power", ca:"agi", name:"Bloom Energy", desc:"Solid-oxide fuel cell manufacturer for onsite power without grid interconnection.", why:"Grid interconnection 4-7 year waits make fuel cells a niche but valuable option", roic:1.89, bp:51.6, ev:1068.65, ups:-30, mg:19, bf:15, bz:12 },
  { t:"CRWV", p:44.15, se:"compute", ca:"agi", name:"CoreWeave", desc:"GPU cloud provider built for AI workloads with 20+ data centers running tens of thousands of NVIDIA GPUs.", why:"No proprietary technology pricing pressure when GPU supply normalizes", bp:57.1, ev:23.11, ups:42.9, mg:10, bf:8, bz:16 },
  { t:"GDS", p:13.49, se:"compute", ca:"agi", name:"GDS Holdings", desc:"China carrier-neutral data center operator serving Chinese cloud providers.", why:"China AI buildout leverage but entirely China-risk-laden watchlist speculation", roe:3.54, roic:1.35, bp:90, ev:13.12, ups:61.3, mg:11, bf:8, bz:17 },
  { t:"NVDA", p:150.49, se:"semis", ca:"agi", name:"NVIDIA", desc:"Designer of AI accelerators and CUDA ecosystem that defines AI training and inference.", why:"CUDA moat is years of developer tooling pricing power into next decade", roe:76.33, roic:62.88, bp:75.9, ev:31.43, ups:31.1, mg:15, bf:15, bz:19 },
  { t:"CRDO", p:115.57, se:"semis", ca:"agi", name:"Credo Technology", desc:"High-speed connectivity serdes and retimers for AI networking at 800G/1.6T.", why:"Networking fabric bottleneck as GPU clusters scale to hundreds of thousands of chips", roe:22.89, roic:21.02, bp:86.7, ev:62.25, ups:-13.4, mg:16, bf:16, bz:21 },
  { t:"RSG", p:253.26, se:"nonagi", ca:"nonagi", name:"Republic Services", desc:"Second-largest US waste services with 14M customers across 40+ states.", why:"Contractual price escalators + landfill permits provide inflation-protected compounding", roe:17.87, roic:8.83, bp:54.3, ev:13.07, ups:11.6, mg:22, bf:20, bz:16 },
  { t:"WM", p:246.49, se:"nonagi", ca:"nonagi", name:"Waste Management", desc:"North America's largest waste services with 300 landfills and 25000 collection vehicles.", why:"Best landfill network and route density natural monopoly economics", roe:27.11, roic:8.88, bp:57.1, ev:15.44, ups:9.1, mg:22, bf:22, bz:16 },
  { t:"WCN", p:186.24, se:"nonagi", ca:"nonagi", name:"Waste Connections", desc:"North American waste services focused on secondary and exclusive markets with multi-year contracts.", why:"Higher margins from monopolistic small-market positions", roe:13.13, roic:6.82, bp:78.8, ev:18.01, ups:19.1, mg:18, bf:20, bz:16 },
  { t:"NEE", p:84.95, se:"nonagi", ca:"nonagi", name:"NextEra Energy", desc:"Largest US renewable utility: FPL rate-base (50-60% EV) + NEER merchant renewables (40-50% EV).", why:"Bucket B per primary mix — FPL regulated rate-base > NEER merchant. ⚠ MONITOR: NEER has hyperscaler DC PPA exposure (24/7 clean energy contracts). If NEER >50% EV, reclassify to Bucket A.", roe:12.51, roic:4.23, bp:66.7, ev:16.12, ups:10.4, mg:17, bf:16, bz:15 },
  { t:"SNOW", p:276.29, se:"software", ca:"demand", name:"Snowflake", desc:"Cloud data platform for warehousing/analytics/AI across multi-cloud.", why:"Switching cost moat in enterprise data + multi-cloud architecture", bp:80.8, ups:3.4, mg:13, bf:17, bz:15 },
  { t:"ORCL", p:107.13, se:"software", ca:"demand", name:"Oracle", desc:"Enterprise software + cloud infrastructure OCI with database moat pivoting to AI.", why:"OCI multi-cloud strategy extends database moat to AI workloads", roe:40.2, roic:7.99, bp:65.1, ev:26.11, ups:109.1, mg:16, bf:17, bz:15 }
];
var TIER2 = [
  { t:"TLN", p:359.64, se:"power", ca:"agi", name:"Talen Energy", desc:"Independent power producer owning 1.2GW Susquehanna nuclear plant with 300MW Nautilus AI campus.", why:"Susquehanna site most valuable industrial real estate in PJM", roic:0.16, bp:100, ev:45.31, ups:21.3, mg:19, bf:16, bz:12 },
  { t:"GE", p:323.94, se:"power", ca:"agi", name:"General Electric", desc:"Aerospace power systems and grid equipment benefiting from AI infrastructure capex.", why:"GE Vernova spinoff parent grid equipment exposure with smaller scale than GEV/Eaton", roe:46.6, roic:8.12, bp:68.6, ev:27.92, ups:99.9, mg:18, bf:15, bz:15 },
  { t:"EQIX", p:984.87, se:"compute", ca:"agi", name:"Equinix", desc:"Global data center REIT with 260+ IBX colocation facilities across 30+ metros.", why:"Colocation scale leader but stock at premium quality but expensive", roe:9.54, roic:4.36, bp:75, ev:23.57, ups:0.7, mg:15, bf:12, bz:15 },
  { t:"DLR", p:167.16, se:"compute", ca:"agi", name:"Digital Realty Trust", desc:"Data center REIT with 300+ facilities across 50+ metros globally.", why:"Diversified DC exposure at slightly lower multiple than EQIX", roe:5.71, roic:1.3, bp:60.4, ev:20.59, ups:21.9, mg:15, bf:12, bz:15 },
  { t:"ANET", p:174.73, se:"compute", ca:"agi", name:"Arista Networks", desc:"Cloud networking platform for hyperscale data centers and AI back-end fabrics.", why:"Dominant in hyperscaler back-end networking alongside Cisco/Broadcom", roe:28.39, roic:22.64, bp:75, ev:37.68, ups:-57.9, mg:18, bf:15, bz:20 },
  { t:"AMD", p:424.54, se:"semis", ca:"agi", name:"Advanced Micro Devices", desc:"CPU and GPU maker competing with Intel and NVIDIA in AI accelerators.", why:"MI300 series traction but margin profile challenged by NVIDIA pricing", roe:6.88, roic:5.4, bp:71.4, ev:47.85, ups:126.9, mg:12, bf:9, bz:21 },
  { t:"AVGO", p:312.34, se:"semis", ca:"agi", name:"Broadcom", desc:"Custom AI silicon ASIC partner for hyperscalers + networking chips + software assets VMware.", why:"Custom ASIC + networking double exposure with VMware cost synergies", roe:28.45, roic:16.36, bp:86.4, ev:50.62, ups:-65.2, mg:18, bf:15, bz:18 },
  { t:"MRVL", p:140.54, se:"semis", ca:"agi", name:"Marvell Technology", desc:"Data center networking and custom silicon for cloud and AI infrastructure.", why:"Custom silicon partner but smaller scale than Broadcom", roe:18.66, roic:5.98, bp:82.2, ev:15.44, ups:153.3, mg:13, bf:10, bz:19 },
  { t:"ARM", p:171.55, se:"semis", ca:"agi", name:"Arm Holdings", desc:"CPU instruction set architecture licensor for mobile/edge/AI inference.", why:"Architectural moat but heavy valuation premium", roe:10.91, roic:7.29, bp:74.1, ev:112.53, ups:90.5, mg:16, bf:12, bz:20 },
  { t:"MSFT", p:492.85, se:"software", ca:"demand", name:"Microsoft", desc:"Software/cloud/AI conglomerate with Azure OpenAI partnership and GitHub Copilot.", why:"Multi-decade compounding with AI optionality through OpenAI partnership", roe:29.65, roic:21.63, bp:80.5, ev:23.6, ups:33.3, mg:18, bf:17, bz:21 },
  { t:"GOOG", p:272.44, se:"software", ca:"demand", name:"Alphabet", desc:"Search/cloud/YouTube conglomerate with internal AI deployment Gemini and TPU infrastructure.", why:"AI optionality through Gemini + TPU + YouTube data moat", roe:31.83, roic:21.82, bp:87.3, ev:21.23, ups:105.1, mg:17, bf:15, bz:22 },
  { t:"PLTR", p:172.17, se:"software", ca:"agi", name:"Palantir Technologies", desc:"Data integration and AI deployment platform for government and enterprise.", why:"Government contracts + AIP but valuation already extreme", roe:22, roic:17.95, bp:46.2, ev:249.48, ups:291.5, mg:14, bf:10, bz:20 },
  { t:"META", p:628.96, se:"software", ca:"demand", name:"Meta Platforms", desc:"Social + advertising + AI infrastructure builder with Llama + Reels + WhatsApp.", why:"AI capex cycle + Reels monetization + WhatsApp Business model", roe:27.83, roic:17.95, bp:80, ev:16.38, ups:44.4, mg:18, bf:15, bz:22 },
  { t:"AMZN", p:254.12, se:"software", ca:"demand", name:"Amazon", desc:"Retail + AWS cloud + advertising + AI infrastructure.", why:"AWS AI infrastructure leader with retail cash flow backstop", roe:18.89, roic:10.7, bp:88.3, ev:15.28, ups:42.7, mg:18, bf:15, bz:22 },
  { t:"HON", p:228.48, se:"power", ca:"agi", name:"Honeywell", desc:"Industrial conglomerate with aerospace building automation and energy transition.", why:"Automation + aerospace diversification with AI data center cooling adjacency", roe:30.63, roic:9.22, bp:64.3, ev:17.88, ups:18.7, mg:17, bf:16, bz:14 },
  { t:"UNH", p:351.41, se:"nonagi", ca:"nonagi", name:"UnitedHealth Group", desc:"Largest US health insurer with Optum healthcare services platform.", why:"Optum + Medicare Advantage scale but regulatory overhang", roe:12.81, roic:8.23, bp:82.7, ev:15.37, ups:-25, mg:16, bf:17, bz:11 },
  { t:"LLY", p:1392.38, se:"nonagi", ca:"nonagi", name:"Eli Lilly", desc:"Pharmaceutical innovator with GLP-1 leader tirzepatide Mounjaro/Zepbound.", why:"GLP-1 franchise + Alzheimer's pipeline at premium valuation", roe:77.78, roic:30.2, bp:73.3, ev:35.81, ups:51.6, mg:17, bf:15, bz:16 },
  { t:"JNJ", p:275.51, se:"nonagi", ca:"nonagi", name:"Johnson & Johnson", desc:"Healthcare conglomerate with pharma medical devices and consumer health.", why:"Dividend aristocrat + MedTech innovation + pharma pipeline", roe:32.87, roic:13.71, bp:52.5, ev:12.97, ups:45.9, mg:17, bf:18, bz:12 },
  { t:"JPM", p:322.96, se:"nonagi", ca:"nonagi", name:"JPMorgan Chase", desc:"Largest US bank with investment banking asset management and consumer banking.", why:"Scale advantage + trading revenue + capital return", roe:15.74, roic:4.23, bp:52.5, ev:18.39, ups:59.6, mg:16, bf:17, bz:12 },
  { t:"BAC", p:49.07, se:"nonagi", ca:"nonagi", name:"Bank of America", desc:"Second-largest US bank with consumer banking wealth management focus.", why:"Rate-sensitive earnings with credit risk in CRE/unsecured portfolios", roe:10.06, roic:3.39, bp:64.8, ev:13.48, ups:45.7, mg:15, bf:16, bz:11 },
  { t:"XOM", p:160.18, se:"nonagi", ca:"nonagi", name:"ExxonMobil", desc:"Largest US supermajor with upstream refining and chemicals.", why:"Permian + Guyana + LNG dividend aristocrat with E&P scale", roe:11.12, roic:6.34, ev:8.16, ups:31.1, mg:15, bf:17, bz:10 },
  { t:"CVX", p:212.45, se:"nonagi", ca:"nonagi", name:"Chevron", desc:"Second-largest US oil major with Permian and LNG export exposure.", why:"Permian + TCO + LNG capex self-funded", roe:6.6, roic:3.59, bp:62.3, ev:7.78, ups:30.1, mg:15, bf:17, bz:10 },
  { t:"WMT", p:133.13, se:"nonagi", ca:"nonagi", name:"Walmart", desc:"Largest US retailer with grocery dominant market share and Walmart+ subscription.", why:"Scale + automation + e-commerce momentum", roe:21.98, roic:11.87, bp:72.7, ev:21.68, ups:14.7, mg:17, bf:16, bz:13 },
  { t:"COST", p:1097.81, se:"nonagi", ca:"nonagi", name:"Costco", desc:"Membership warehouse club with 130M+ members globally.", why:"Membership stickiness + pricing discipline", mg:17, bf:17, bz:12 },
  { t:"HD", p:362.15, se:"nonagi", ca:"nonagi", name:"Home Depot", desc:"Largest US home improvement retailer with pro-customer focus.", why:"Housing cycle exposure but Pro and contractor segments durable", mg:15, bf:15, bz:12 },
  { t:"NKE", p:37.32, se:"nonagi", ca:"nonagi", name:"Nike", desc:"Global athletic footwear and apparel with brand moat in Jordan/Dunk", why:"Turnaround story with channel inventory normalization", mg:14, bf:12, bz:12 },
  { t:"DIS", p:127.24, se:"nonagi", ca:"nonagi", name:"Walt Disney", desc:"Disney+ streaming parks Experiences consumer products linear networks.", why:"Streaming profitability + parks capex cycle", mg:14, bf:12, bz:13 },
  { t:"NBIS", p:89.46, se:"compute", ca:"agi", name:"Nebius Group", desc:"European GPU cloud provider operating AI infrastructure across Europe and North America.", why:"Highest risk in cohort GPU oversupply + Meta cloud competition pressure", mg:10, bf:8, bz:16 },
  { t:"NET", p:296.79, se:"compute", ca:"agi", name:"Cloudflare", desc:"Edge cloud + AI inference platform with global CDN + Workers + R2 storage.", why:"Edge network moat + AI inference economics at lowest latency", mg:16, bf:13, bz:18 },
  { t:"SMCI", p:23.76, se:"semis", ca:"agi", name:"Super Micro Computer", desc:"AI server manufacturer with rack-scale liquid-cooled solutions for GPU clusters.", why:"Direct beneficiary of GPU cluster buildout but margin profile volatile", mg:12, bf:10, bz:19 },
  { t:"MRK", p:141.32, se:"nonagi", ca:"nonagi", name:"Merck", desc:"Global pharmaceutical company with Keytruda cancer blockbuster + vaccines + animal health.", why:"Patent cliff risk for Keytruda but $30B FCF + deep pipeline", mg:17, bf:18, bz:11 },
  { t:"TMO", p:683.04, se:"nonagi", ca:"nonagi", name:"Thermo Fisher Scientific", desc:"Largest life sciences tools + diagnostics company serving pharma and biotech.", why:"Research/diagnostics duopoly with Danaher — recession-resilient recurring revenue", mg:17, bf:18, bz:12 }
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
