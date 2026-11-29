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
    "start": "2026-11-22",
    "end": "2026-11-29"
  },
  "prices_as_of": "2026-11-29T02:01:14Z",
  "fundamentals_as_of": "2026-11-29T02:01:14Z",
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
  "computed_at": "2026-11-29T02:01:14Z",
  "schema_version": 1
};

const NEWS = [{"ticker":"VST","tier":1,"ts":"2026-11-27T00:00:39.331678Z","source":"anysearch","title":"3 AI Infrastructure Stocks That Pay You While You Wait","url":"https://247wallst.com/investing/2026/11/26/3-ai-infrastructure-stocks-that-pay-you-while-you-wait/","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-11-27T00:00:39.331769Z","source":"anysearch","title":"Vistra Underperforms Industry in the Past Year: Time to Buy or Wait?","url":"https://www.zacks.com/stock/news/3035113/vistra-underperforms-industry-in-the-past-year-time-to-buy-or-wait?cid=CS-STOCKNEWSAPI-FT-analyst_blog|most_popular_stocks-3035113","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-11-27T00:00:39.331793Z","source":"anysearch","title":"1 Compelling Reason to Buy Vistra Stock Before November Ends","url":"https://www.fool.com/investing/2026/11/21/1-compelling-reason-to-buy-vistra-stock-before-november-ends/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-11-27T00:00:41.166207Z","source":"anysearch","title":"NEE or CEG: Which Clean Energy Stock Is Better Positioned for Growth?","url":"https://www.zacks.com/stock/news/3036041/nee-or-ceg-which-clean-energy-stock-is-better-positioned-for-growth?cid=CS-STOCKNEWSAPI-FT-analyst_blog|most_popular_stocks-3036041","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-11-27T00:00:41.166221Z","source":"anysearch","title":"3 AI Infrastructure Stocks That Pay You While You Wait","url":"https://247wallst.com/investing/2026/11/26/3-ai-infrastructure-stocks-that-pay-you-while-you-wait/","sentiment":"neutral"},{"ticker":"CEG","tier":1,"ts":"2026-11-27T00:00:41.166223Z","source":"anysearch","title":"LS Power Completes Acquisition of 4.4 GW Natural Gas Generation Assets from Constellation","url":"https://www.prnewswire.com/news-releases/ls-power-completes-acquisition-of-4-4-gw-natural-gas-generation-assets-from-constellation-302950859.html","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-11-27T00:00:42.553460Z","source":"anysearch","title":"Best Growth Stocks to Buy for November 26th","url":"https://www.zacks.com/commentary/3035538/best-growth-stocks-to-buy-for-november-26th?cid=CS-STOCKNEWSAPI-FT-zacks_1_rank_additions|growth_additions-3035538","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-11-27T00:00:42.553473Z","source":"anysearch","title":"Vertiv Just Raised Its Dividend 60%, but the AI Stock Still Yields Only 0.23%","url":"https://247wallst.com/investing/2026/11/25/vertiv-just-raised-its-dividend-60-but-the-ai-stock-still-yields-only-0-23/","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-11-27T00:00:42.553475Z","source":"anysearch","title":"Baron Asset Fund: Q3 2026 Top Contributors And Detractors","url":"https://seekingalpha.com/article/4971258-baron-asset-fund-q3-2026-top-contributors-and-detractors","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-11-27T00:00:43.911568Z","source":"anysearch","title":"Here is What to Know Beyond Why Eaton Corporation, PLC (ETN) is a Trending Stock","url":"https://www.zacks.com/stock/news/3035712/here-is-what-to-know-beyond-why-eaton-corporation-plc-etn-is-a-trending-stock?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|most_searched_stocks-3035712","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-11-27T00:00:43.911583Z","source":"anysearch","title":"Intel (NASDAQ:INTC) Stock Sale Disclosed by Rep. Kevin Hern","url":"https://www.defenseworld.net/2026/11/26/intel-nasdaqintc-stock-sale-disclosed-by-rep-kevin-hern.html","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-11-27T00:00:43.911585Z","source":"anysearch","title":"AMJB Yields Over 6% With Latest Payout","url":"https://www.etftrends.com/energy-infrastructure-content-hub/amjb-yields-over-6-with-latest-payout/","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-11-27T00:00:45.715175Z","source":"anysearch","title":"Breakfast News: Talking Stocks Over Turkey","url":"https://www.fool.com/investing/breakfast-news/2026/11/26/breakfast-news/","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-11-27T00:00:45.715187Z","source":"anysearch","title":"Why Do Analysts Keep Chopping GE Vernova Stock?","url":"https://www.investors.com/news/ge-vernova-stock-price-target-baird-erste-bnp/","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-11-27T00:00:45.715189Z","source":"anysearch","title":"Can GE Vernova's Trench Deal Accelerate Its Electrification Growth?","url":"https://www.zacks.com/stock/news/3034916/can-ge-vernova-s-trench-deal-accelerate-its-electrification-growth?cid=CS-STOCKNEWSAPI-FT-analyst_blog|quick_take-3034916","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-11-27T00:00:47.078176Z","source":"anysearch","title":"This AI Investing Prodigy Lost 65% in a Single Quarter and Is Still Up 88.5% in 2026. Here’s the Lesson for Investors.","url":"https://247wallst.com/investing/2026/11/26/this-ai-investing-prodigy-lost-65-in-a-single-quarter-and-is-still-up-88-5-in-2026-heres-the-lesson-for-investors/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-11-27T00:00:47.078190Z","source":"anysearch","title":"Goldman Sachs Sees 52 More GW of Data Center Power in 2028. These 3 Stocks Look Best Positioned to Cash In.","url":"https://www.fool.com/investing/2026/11/25/goldman-sachs-sees-52-more-gw-of-data-center-power-in-2028-these-3-stocks-look-best-positioned-to-cash-in/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-11-27T00:00:47.078192Z","source":"anysearch","title":"Bloom Energy Joins Nashville Firefighters to Support Local Students and Families Ahead of Tennessee-Vanderbilt Matchup","url":"https://www.businesswire.com/news/home/20261125843802/en/Bloom-Energy-Joins-Nashville-Firefighters-to-Support-Local-Students-and-Families-Ahead-of-Tennessee-Vanderbilt-Matchup/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-11-27T00:00:48.561417Z","source":"anysearch","title":"CoreWeave lines up a $4.5B Meta-backed loan at about 7%, far below the 18% yield on its own bond","url":"https://stockanalysis.com/news/coreweave-meta-backed-loan-7-percent/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-11-27T00:00:48.561431Z","source":"anysearch","title":"CoreWeave Can Now Borrow at 7% With Meta's Name on the Loan","url":"https://247wallst.com/investing/2026/11/26/coreweave-can-now-borrow-at-7-with-metas-name-on-the-loan/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-11-27T00:00:48.561433Z","source":"anysearch","title":"CoreWeave Stock Could Soar 125%, According to One Wall Street Analyst, Even After a Price Target Cut. Is It a Buy?","url":"https://www.fool.com/investing/2026/11/25/coreweave-stock-could-soar-130-according-to-one-wall-street-analyst-even-after-a-price-target-cut-is-it-a-buy/","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-11-27T00:00:49.958760Z","source":"anysearch","title":"GDS Holdings: The Sharp Sell-Off Creates A Strong Buy Opportunity (Rating Upgrade)","url":"https://seekingalpha.com/article/4972224-gds-holdings-q3-sharp-sell-off-creates-a-strong-buy-opportunity-rating-upgrade","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-11-27T00:00:49.958773Z","source":"anysearch","title":"Why GDS Holdings Stock Topped the Market Today","url":"https://www.fool.com/investing/2026/11/25/why-gds-holdings-stock-topped-the-market-today/","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-11-27T00:00:49.958775Z","source":"anysearch","title":"GDS Q3 Earnings Call Highlights","url":"https://www.marketbeat.com/instant-alerts/transcript-gds-q3-earnings-call-highlights-2026-11-25/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-27T00:00:51.271752Z","source":"anysearch","title":"Nvidia Is the Worst-Performing \"Magnificent Seven\" Stock This Year. Is It a Buy Before 2027?","url":"https://www.fool.com/investing/2026/11/26/nvidia-is-the-worst-performing-magnificent-seven-stock-this-year-is-it-a-buy-before-2027/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-27T00:00:51.271764Z","source":"anysearch","title":"Nvidia halts server shipments to 4 countries just weeks after Jensen Huang's affair with alleged spy was exposed","url":"https://nypost.com/2026/11/26/business/nvidia-halts-server-shipments-to-4-southeast-asian-countries-report/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-11-27T00:00:51.271766Z","source":"anysearch","title":"Nvidia hits pause on chip shipments to Southeast Asia","url":"https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-11-27T00:00:52.598790Z","source":"anysearch","title":"Credo Technology Ahead of Q2 Earnings: How to Approach the Stock Now?","url":"https://www.zacks.com/stock/news/3035918/credo-technology-ahead-of-q2-earnings-how-to-approach-the-stock-now?cid=CS-STOCKNEWSAPI-FT-analyst_blog|most_popular_stocks-3035918","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-11-27T00:00:52.598802Z","source":"anysearch","title":"Credo Technology Has Had a Wild Ride to a 25% Decline Year-to-Date: Two Wall Street Teams Target 190% Returns Moving Forward","url":"https://247wallst.com/investing/2026/11/26/credo-technology-has-had-a-wild-ride-to-a-25-decline-year-to-date-two-wall-street-teams-target-190-returns-moving-forward/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-11-27T00:00:52.598804Z","source":"anysearch","title":"Credo: Buy Ahead Of Q2 Earnings (Earnings Preview)","url":"https://seekingalpha.com/article/4971394-credo-stock-buy-ahead-of-q2-earnings-preview","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-11-27T00:00:53.952309Z","source":"anysearch","title":"BRITISH COLUMBIA INVESTMENT MANAGEMENT Corp Sells 4,139 Shares of Republic Services, Inc. $RSG","url":"https://www.defenseworld.net/2026/11/25/british-columbia-investment-management-corp-sells-4139-shares-of-republic-services-inc-rsg.html","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-11-27T00:00:53.952322Z","source":"anysearch","title":"RSG Shares Jump 18.7% in Three Months: Here's What You Should Know","url":"https://www.zacks.com/stock/news/3031070/rsg-shares-jump-18-7-in-three-months-here-s-what-you-should-know?cid=CS-STOCKNEWSAPI-FT-analyst_blog|price_surge_/_plunge-3031070","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-11-27T00:00:53.952324Z","source":"anysearch","title":"3 Dividend Stocks That Don’t Need a Booming Economy to Keep Paying","url":"https://247wallst.com/investing/2026/11/16/3-dividend-stocks-that-dont-need-a-booming-economy-to-keep-paying/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-11-27T00:00:55.336052Z","source":"anysearch","title":"Why Is Waste Management (WM) Up 9.8% Since Last Earnings Report?","url":"https://www.zacks.com/stock/news/3035958/why-is-waste-management-wm-up-9-8-since-last-earnings-report?cid=CS-STOCKNEWSAPI-FT-realtime_blog-3035958","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-11-27T00:00:55.336065Z","source":"anysearch","title":"Worried That the Rally in AI Stocks Won't Last? Here Are 3 Low-Risk Stocks to Buy Right Now to Safeguard Your Wealth.","url":"https://www.fool.com/investing/2026/11/24/worried-that-the-rally-in-ai-stocks-will-not-last-here-are-3-low-risk-stocks-to-buy-right-now-to-safeguard-your-wealth/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-11-27T00:00:55.336067Z","source":"anysearch","title":"3,959 Waste Management, Inc. $WM Shares Sold by Bessemer Group Inc.","url":"https://www.defenseworld.net/2026/11/18/3959-waste-management-inc-wm-shares-sold-by-bessemer-group-inc.html","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-11-27T00:00:56.665336Z","source":"anysearch","title":"Head to Head Analysis: Quad Graphics (NYSE:QUAD) & Waste Connections (NYSE:WCN)","url":"https://www.defenseworld.net/2026/11/26/head-to-head-analysis-quad-graphics-nysequad-waste-connections-nysewcn.html","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-11-27T00:00:56.665348Z","source":"anysearch","title":"Can WCN's Cash Flow Strength Fuel Greater Shareholder Returns?","url":"https://www.zacks.com/stock/news/3034735/can-wcn-s-cash-flow-strength-fuel-greater-shareholder-returns?cid=CS-STOCKNEWSAPI-FT-analyst_blog|zer_report_update-3034735","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-11-27T00:00:56.665350Z","source":"anysearch","title":"These 4 Waste and Services Stocks Collect Recurring Revenue","url":"https://www.fool.com/investing/2026/11/15/these-4-waste-and-services-stocks-collect-recurrin/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-11-27T00:00:57.989991Z","source":"anysearch","title":"NEE or CEG: Which Clean Energy Stock Is Better Positioned for Growth?","url":"https://www.zacks.com/stock/news/3036041/nee-or-ceg-which-clean-energy-stock-is-better-positioned-for-growth?cid=CS-STOCKNEWSAPI-FT-analyst_blog|most_popular_stocks-3036041","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-11-27T00:00:57.990004Z","source":"anysearch","title":"Bloom Energy vs. NextEra Energy: Which Power Stock Is a Better Buy?","url":"https://www.fool.com/coverage/better-buy/2026/11/24/bloom-energy-vs-nextera-energy-which-power-stock-is-a-better-buy/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-11-27T00:00:57.990006Z","source":"anysearch","title":"FPL earns national recognition for reliability and customer value","url":"https://www.prnewswire.com/news-releases/fpl-earns-national-recognition-for-reliability-and-customer-value-302948476.html","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-11-27T00:00:59.373072Z","source":"anysearch","title":"Exploring Analyst Estimates for Snowflake (SNOW) Q3 Earnings, Beyond Revenue and EPS","url":"https://www.zacks.com/stock/news/3035733/exploring-analyst-estimates-for-snowflake-snow-q3-earnings-beyond-revenue-and-eps?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|nfm_preview-3035733","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-11-27T00:00:59.373087Z","source":"anysearch","title":"Snowflake's AI Momentum Is Snowballing. Don't Let the Tech Selloff Scare You.","url":"https://www.barrons.com/articles/snowflake-stock-price-buy-ai-05a52620","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-11-27T00:00:59.373089Z","source":"anysearch","title":"NVIDIA (NASDAQ:NVDA) Shares Sold Off by Rep. Harriet M. Hageman","url":"https://www.defenseworld.net/2026/11/25/nvidia-nasdaqnvda-shares-sold-off-by-rep-harriet-m-hageman.html","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-11-27T00:01:01.125970Z","source":"anysearch","title":"Fleeing Stocks at 63, She Parks $700,000 of Her 401(k) in a Corporate Bond Fund for Safety. As Banks Dump Data Center Loans, a 5% Slide in Her \"Safe\" Fund Would Cost Her $35,000","url":"https://247wallst.com/personal-finance/2026/11/26/fleeing-stocks-at-63-she-parks-700000-of-her-401k-in-a-corporate-bond-fund-for-safety-as-banks-dump-data-center-loans-a-5-slide-in-her-safe-fund-would-cost-her-35000/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-11-27T00:01:01.125983Z","source":"anysearch","title":"How Will Oracle's Heavy AI Spending Shape the Stock's Cash Flow Trend?","url":"https://www.zacks.com/stock/news/3035809/how-will-oracle-s-heavy-ai-spending-shape-the-stock-s-cash-flow-trend?cid=CS-STOCKNEWSAPI-FT-analyst_blog|quick_take-3035809","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-11-27T00:01:01.125985Z","source":"anysearch","title":"Breakfast News: Talking Stocks Over Turkey","url":"https://www.fool.com/investing/breakfast-news/2026/11/26/breakfast-news/","sentiment":"neutral"}];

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
