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
    "start": "2026-11-26",
    "end": "2026-12-03"
  },
  "prices_as_of": "2026-12-03T00:01:20Z",
  "fundamentals_as_of": "2026-12-03T00:01:20Z",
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
  "computed_at": "2026-12-03T00:01:20Z",
  "schema_version": 1
};

const NEWS = [{"ticker":"VST","tier":1,"ts":"2026-12-02T00:00:50.340362Z","source":"anysearch","title":"Enphase Energy and Vistra Partner to Expand Whole-Home Battery Access in Texas","url":"https://www.globenewswire.com/news-release/2026/12/01/3412827/20176/en/enphase-energy-and-vistra-partner-to-expand-whole-home-battery-access-in-texas.html","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-02T00:00:53.798822Z","source":"anysearch","title":"Vertiv Marks 10 Years, Builds for the Next Era of AI Infrastructure","url":"https://www.prnewswire.com/news-releases/vertiv-marks-10-years-builds-for-the-next-era-of-ai-infrastructure-302954003.html","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-02T00:00:53.798857Z","source":"anysearch","title":"3 IT Services Stocks to Buy Right Now From a Challenging Industry","url":"https://www.zacks.com/commentary/3037827/3-it-services-stocks-to-buy-right-now-from-a-challenging-industry?cid=CS-STOCKNEWSAPI-FT-industry_outlook-3037827","sentiment":"neutral"},{"ticker":"ETN","tier":1,"ts":"2026-12-02T00:00:56.039477Z","source":"anysearch","title":"Real-World Data on Potential Gaps in Lambert-Eaton Myasthenic Syndrome (LEMS) Recognition, Testing, and Treatment in Patients with Small Cell Lung Cancer (SCLC) to be Presented at the NACLC 2026 from ","url":"https://www.globenewswire.com/news-release/2026/12/01/3413033/13009/en/real-world-data-on-potential-gaps-in-lambert-eaton-myasthenic-syndrome-lems-recognition-testing-and-treatment-in-patients-with-small-cell-lung-cancer-sclc-to-be-presented-at-the-na.html","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-02T00:00:58.937966Z","source":"anysearch","title":"Stock Market Today, Dec. 1: Stocks Roar Back After a Brutal November. Is Wall Street Setting Up for a December Rally?","url":"https://www.fool.com/coverage/stock-market-today/2026/12/01/stock-market-today-dec-1-stocks-roar-back-after-a-brutal-november-is-wall-street-setting-up-for-a-december-rally/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-02T00:00:58.937982Z","source":"anysearch","title":"Morgan Stanley’s Mike Wilson Says the Stock Market Correction Is Over","url":"https://247wallst.com/investing/2026/12/01/morgan-stanleys-mike-wilson-says-the-stock-market-correction-is-over/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-02T00:00:58.937984Z","source":"anysearch","title":"QUICK SPARK: Bloom Energy Stock Gets SpaceX Lift — Up 39% in Two Days","url":"https://www.benzinga.com/markets/equities/26/12/63765549/bloom-energy-stock-spacex-fuel-cells-two-day-surge","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-02T00:01:00.443671Z","source":"anysearch","title":"CoreWeave to Power Qureight's Chest Imaging Foundation Model for Lung and Heart Disease Research","url":"https://www.businesswire.com/news/home/20261201737716/en/CoreWeave-to-Power-Qureight%E2%80%99s-Chest-Imaging-Foundation-Model-for-Lung-and-Heart-Disease-Research/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-02T00:01:00.443690Z","source":"anysearch","title":"CoreWeave vs. Amazon: What a 5-Percentage-Point Borrowing Gap Means as AI Debt Comes Due in 2027–2029","url":"https://www.benzinga.com/markets/bonds/26/12/63767903/coreweave-amazon-ai-debt-gap","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-02T00:01:00.443693Z","source":"anysearch","title":"CoreWeave, Inc. (CRWV) Presents at 30th Annual UBS Global Technology and AI Conference Transcript","url":"https://seekingalpha.com/article/4973614-coreweave-inc-crwv-presents-at-30th-annual-ubs-global-technology-and-ai-conference-transcript","sentiment":"neutral"},{"ticker":"GDS","tier":1,"ts":"2026-12-02T00:01:01.943740Z","source":"anysearch","title":"GDS Announces Board and Committee Changes","url":"https://www.globenewswire.com/news-release/2026/12/01/3412708/0/en/gds-announces-board-and-committee-changes.html","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-02T00:01:03.330309Z","source":"anysearch","title":"INVESTOR ALERT: Pomerantz Law Firm Reminds Investors with Losses on their Investment in NVIDIA Corporation of Class Action Lawsuit and Upcoming Deadlines – NVDA","url":"https://www.globenewswire.com/news-release/2026/12/01/3413504/1087/en/investor-alert-pomerantz-law-firm-reminds-investors-with-losses-on-their-investment-in-nvidia-corporation-of-class-action-lawsuit-and-upcoming-deadlines-nvda.html","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-02T00:01:03.330322Z","source":"anysearch","title":"NYU Valuation Professor: Nvidia's Model Is Under Stress From Both Sides","url":"https://www.youtube.com/watch?v=UgcGqsw3CKs","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-02T00:01:03.330324Z","source":"anysearch","title":"Jensen Huang Tells Lawmakers His Affair Didn't Compromise National Security","url":"https://www.wsj.com/politics/jensen-huang-tells-lawmakers-his-affair-didnt-compromise-national-security-39444170","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-02T00:01:04.758855Z","source":"anysearch","title":"Credo Technology Group Holding Ltd Reports Second Quarter of Fiscal Year 2027 Financial Results","url":"https://www.businesswire.com/news/home/20261201113443/en/Credo-Technology-Group-Holding-Ltd-Reports-Second-Quarter-of-Fiscal-Year-2027-Financial-Results/","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-02T00:01:04.758936Z","source":"anysearch","title":"Credo Technology Group Holding Ltd. (CRDO) Tops Q2 Earnings and Revenue Estimates","url":"https://www.zacks.com/stock/news/3038252/credo-technology-group-holding-ltd-crdo-tops-q2-earnings-and-revenue-estimates?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|yseop_template_4-3038252","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-02T00:01:04.758942Z","source":"anysearch","title":"Credo Technology Posts Beat-And-Raise Report, But Stock Drops Late","url":"https://www.investors.com/news/technology/credo-stock-crdo-fiscal-q2-2027-earnings/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-02T00:01:07.519546Z","source":"anysearch","title":"Here's Why Investors Should Hold WM Stock in Their Portfolios Now","url":"https://www.zacks.com/stock/news/3038092/here-s-why-investors-should-hold-wm-stock-in-their-portfolios-now?cid=CS-STOCKNEWSAPI-FT-analyst_blog|rank_focused-3038092","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-02T00:01:10.240392Z","source":"anysearch","title":"Bloom Energy Will Reach $7B in Annual Sales First—Even as NextEra Energy Holds a ~$127B Size Edge","url":"https://247wallst.com/investing/2026/12/01/bloom-energy-will-reach-7b-in-annual-sales-first-even-as-nextera-energy-holds-a-127b-size-edge/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-02T00:01:10.240406Z","source":"anysearch","title":"PGIM Jennison Global Infrastructure Fund Q3 2026 Portfolio Update","url":"https://seekingalpha.com/article/4973401-pgim-jennison-global-infrastructure-fund-q3-2026-portfolio-update","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-02T00:01:10.240408Z","source":"anysearch","title":"NextEra Energy, Inc. $NEE Position Trimmed by BROOKFIELD Corp ON","url":"https://www.defenseworld.net/2026/12/01/nextera-energy-inc-nee-position-trimmed-by-brookfield-corp-on.html","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-02T00:01:11.644959Z","source":"anysearch","title":"Snowflake Q3 Preview: Stock Rallied After Five of Last Six Earnings Reports, ‘Setup Favors the Bulls'","url":"https://www.benzinga.com/trading-ideas/previews/26/12/63757832/snowflake-q3-preview-stock-rallied-after-five-of-last-six-earnings-reports-setup-favors-the-bulls","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-02T00:01:11.644971Z","source":"anysearch","title":"Palantir Rallies 7% as Bernstein Sets $274 Target and Stifel Starts at Buy; Snowflake and C3.ai Rise 3%","url":"https://247wallst.com/investing/2026/12/01/palantir-rallies-7-as-bernstein-sets-274-target-and-stifel-starts-at-buy-snowflake-and-c3-ai-rise-3/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-02T00:01:12.966451Z","source":"anysearch","title":"Oracle (ORCL) Stock Dips While Market Gains: Key Facts","url":"https://www.zacks.com/stock/news/3038258/oracle-orcl-stock-dips-while-market-gains-key-facts?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|yseop_template_6-3038258","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-02T00:01:12.966465Z","source":"anysearch","title":"Warren Buffett, the ‘Oracle of Omaha,' Dies at 96","url":"https://www.wsj.com/finance/investing/warren-buffett-the-oracle-of-omaha-dies-at-96-16de725d","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-02T00:01:12.966467Z","source":"anysearch","title":"Beaten-Down Nebius Packs More December Bounce Potential Than Oracle","url":"https://247wallst.com/investing/2026/12/01/beaten-down-nebius-packs-more-december-bounce-potential-than-oracle/","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-03T00:01:17.851814Z","source":"anysearch","title":"TXU Energy Expands Free EV Miles Plan to BMW, Honda, and Nissan, Offering Texas Drivers up to 15 Hours of Free EV Charging Daily","url":"https://www.prnewswire.com/news-releases/txu-energy-expands-free-ev-miles-plan-to-bmw-honda-and-nissan-offering-texas-drivers-up-to-15-hours-of-free-ev-charging-daily-302954917.html","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-03T00:01:17.851860Z","source":"anysearch","title":"Vistra, Diamondback Energy, and Helix Digital Infrastructure Announce Partnership and Multi-Technology Power Agreement for a Data Center Campus in West Texas","url":"https://www.prnewswire.com/news-releases/vistra-diamondback-energy-and-helix-digital-infrastructure-announce-partnership-and-multi-technology-power-agreement-for-a-data-center-campus-in-west-texas-302954760.html","sentiment":"neutral"},{"ticker":"VST","tier":1,"ts":"2026-12-03T00:01:17.851866Z","source":"anysearch","title":"Can Vistra's Enphase Deal Strengthen Its Texas Home Battery Business?","url":"https://www.zacks.com/stock/news/3038641/can-vistra-s-enphase-deal-strengthen-its-texas-home-battery-business?cid=CS-STOCKNEWSAPI-FT-analyst_blog|quick_take-3038641","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-03T00:01:21.314227Z","source":"anysearch","title":"Where to Invest in 2027? 3 Stocks to Buy on AI and Power Demand","url":"https://www.zacks.com/stock/news/3038928/where-to-invest-in-2027-3-stocks-to-buy-on-ai-and-power-demand?cid=CS-STOCKNEWSAPI-FT-analyst_blog|investment_ideas-3038928","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-03T00:01:21.314245Z","source":"anysearch","title":"Bloom Energy's 138% Growth Attacks the Real AI Bottleneck—While Vertiv Just Cools What Already Has Power","url":"https://247wallst.com/investing/2026/12/02/bloom-energys-138-growth-attacks-the-real-ai-bottleneck-while-vertiv-just-cools-what-already-has-power/","sentiment":"neutral"},{"ticker":"VRT","tier":1,"ts":"2026-12-03T00:01:21.314249Z","source":"anysearch","title":"Is Vertiv (VRT) a Solid Growth Stock? 3 Reasons to Think \"Yes\"","url":"https://www.zacks.com/stock/news/3038892/is-vertiv-vrt-a-solid-growth-stock-3-reasons-to-think-yes?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|yseop_template_11_growth-3038892","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-12-03T00:01:24.154791Z","source":"anysearch","title":"Congress Just Passed a Major Permitting Overhaul. These Stocks Could Win","url":"https://247wallst.com/investing/2026/12/02/congress-just-passed-a-major-permitting-overhaul-these-stocks-could-win/","sentiment":"neutral"},{"ticker":"GEV","tier":1,"ts":"2026-12-03T00:01:24.154807Z","source":"anysearch","title":"Investors Heavily Search GE Vernova Inc. (GEV): Here is What You Need to Know","url":"https://www.zacks.com/stock/news/3038452/investors-heavily-search-ge-vernova-inc-gev-here-is-what-you-need-to-know?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|most_searched_stocks_v1-3038452","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-03T00:01:25.840990Z","source":"anysearch","title":"Where to Invest in 2027? 3 Stocks to Buy on AI and Power Demand","url":"https://www.zacks.com/stock/news/3038928/where-to-invest-in-2027-3-stocks-to-buy-on-ai-and-power-demand?cid=CS-STOCKNEWSAPI-FT-analyst_blog|investment_ideas-3038928","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-03T00:01:25.841009Z","source":"anysearch","title":"If You'd Invested $1,000 in Bloom Energy 8 Years Ago, Here's What You'd Have Today","url":"https://www.fool.com/investing/2026/12/02/if-you-d-invested-usd1-000-in-bloom-energy-8-years-ago-here-s-what-you-d-have-today/","sentiment":"neutral"},{"ticker":"BE","tier":1,"ts":"2026-12-03T00:01:25.841013Z","source":"anysearch","title":"Bloom Energy's 138% Growth Attacks the Real AI Bottleneck—While Vertiv Just Cools What Already Has Power","url":"https://247wallst.com/investing/2026/12/02/bloom-energys-138-growth-attacks-the-real-ai-bottleneck-while-vertiv-just-cools-what-already-has-power/","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-03T00:01:27.271784Z","source":"anysearch","title":"Anthropic: Historic Growth & A Bullish IPO Setup","url":"https://www.zacks.com/commentary/3038940/anthropic-historic-growth-a-bullish-ipo-setup?cid=CS-STOCKNEWSAPI-FT-investment_ideas-3038940","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-03T00:01:27.271799Z","source":"anysearch","title":"CoreWeave Stock Moves Higher: What's Going On?","url":"https://www.benzinga.com/trading-ideas/movers/26/12/63810666/coreweave-stock-moves-higher-whats-going-on-2","sentiment":"neutral"},{"ticker":"CRWV","tier":1,"ts":"2026-12-03T00:01:27.271802Z","source":"anysearch","title":"Why CoreWeave and Nebius opened lower on Wednesday?","url":"https://invezz.com/news/2026/12/02/why-coreweave-and-nebius-opened-lower-on-wednesday/","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-03T00:01:30.645474Z","source":"anysearch","title":"NVDA EQUITY ACTION REMINDER: Faruqi & Faruqi, LLP Reminds NVIDIA (NVDA) Investors of Securities Class Action Lawsuit Deadline on January 8, 2027","url":"https://www.newsfilecorp.com/release/326874/NVDA-EQUITY-ACTION-REMINDER-Faruqi-Faruqi-LLP-Reminds-NVIDIA-NVDA-Investors-of-Securities-Class-Action-Lawsuit-Deadline-on-January-8-2027","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-03T00:01:30.645489Z","source":"anysearch","title":"Nvidia lawyer Tim Teter contradicted CEO Jensen Huang in testimony, Rep. Mast says","url":"https://www.cnbc.com/2026/12/02/nvidia-tim-teter-jensen-huang-china-congress.html","sentiment":"neutral"},{"ticker":"NVDA","tier":1,"ts":"2026-12-03T00:01:30.645492Z","source":"anysearch","title":"What Nvidia CEO Jensen Huang told House lawmakers behind closed doors","url":"https://www.youtube.com/watch?v=TvpgHUKcJgM","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-03T00:01:32.079348Z","source":"anysearch","title":"Credo: From Copper Cables To AI Memory Boom","url":"https://seekingalpha.com/article/4974114-credo-from-copper-cables-to-ai-memory-boom","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-03T00:01:32.079364Z","source":"anysearch","title":"Credo Got 51% of Its Quarterly Revenue From SpaceX — and That's Worrying Wall Street","url":"https://www.benzinga.com/analyst-stock-ratings/analyst-color/26/12/63801868/credo-got-51-of-its-quarterly-revenue-from-spacex-and-thats-worrying-wall-street","sentiment":"neutral"},{"ticker":"CRDO","tier":1,"ts":"2026-12-03T00:01:32.079367Z","source":"anysearch","title":"Credo Stock Sinks After Earnings: The Margin Guide That Spoiled a Blowout Quarter","url":"https://247wallst.com/investing/2026/12/02/credo-stock-sinks-after-earnings-the-margin-guide-that-spoiled-a-blowout-quarter/","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-03T00:01:33.530465Z","source":"anysearch","title":"Here's Why Investors Must Hold RSG Stock in Their Portfolios Now","url":"https://www.zacks.com/stock/news/3038653/here-s-why-investors-must-hold-rsg-stock-in-their-portfolios-now?cid=CS-STOCKNEWSAPI-FT-analyst_blog|rank_focused-3038653","sentiment":"neutral"},{"ticker":"RSG","tier":1,"ts":"2026-12-03T00:01:33.530481Z","source":"anysearch","title":"Trash Day Never Gets Cancelled: $90,000 Across These 3 Waste Haulers Pays More Than $1,000 a Year","url":"https://247wallst.com/investing/2026/12/02/trash-day-never-gets-cancelled-90000-across-these-3-waste-haulers-pays-more-than-1000-a-year/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-03T00:01:34.940427Z","source":"anysearch","title":"4 Boring Dividend Stocks That Quietly Pay Shareholders Every 90 Days","url":"https://247wallst.com/investing/2026/12/02/4-boring-dividend-stocks-that-quietly-pay-shareholders-every-90-days/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-03T00:01:34.940440Z","source":"anysearch","title":"JPMorgan Sees 3 Rate Hikes Starting in December. 4 Dividend Stocks With the Pricing Power to Handle It","url":"https://247wallst.com/investing/2026/12/02/jpmorgan-sees-3-rate-hikes-starting-in-december-4-dividend-stocks-with-the-pricing-power-to-handle-it/","sentiment":"neutral"},{"ticker":"WM","tier":1,"ts":"2026-12-03T00:01:34.940443Z","source":"anysearch","title":"Trash Day Never Gets Cancelled: $90,000 Across These 3 Waste Haulers Pays More Than $1,000 a Year","url":"https://247wallst.com/investing/2026/12/02/trash-day-never-gets-cancelled-90000-across-these-3-waste-haulers-pays-more-than-1000-a-year/","sentiment":"neutral"},{"ticker":"WCN","tier":1,"ts":"2026-12-03T00:01:36.865114Z","source":"anysearch","title":"Trash Day Never Gets Cancelled: $90,000 Across These 3 Waste Haulers Pays More Than $1,000 a Year","url":"https://247wallst.com/investing/2026/12/02/trash-day-never-gets-cancelled-90000-across-these-3-waste-haulers-pays-more-than-1000-a-year/","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-03T00:01:38.300791Z","source":"anysearch","title":"NextEra Energy (NEE) Rises As Market Takes a Dip: Key Facts","url":"https://www.zacks.com/stock/news/3038958/nextera-energy-nee-rises-as-market-takes-a-dip-key-facts?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|yseop_template_6-3038958","sentiment":"neutral"},{"ticker":"NEE","tier":1,"ts":"2026-12-03T00:01:38.300806Z","source":"anysearch","title":"Congress Just Passed a Major Permitting Overhaul. These Stocks Could Win","url":"https://247wallst.com/investing/2026/12/02/congress-just-passed-a-major-permitting-overhaul-these-stocks-could-win/","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-03T00:01:39.973673Z","source":"anysearch","title":"Snowflake Expands Microsoft Collaboration with Multi-Billion Dollar Commitment to Accelerate the Agentic Enterprise","url":"https://www.businesswire.com/news/home/20261202124245/en/Snowflake-Expands-Microsoft-Collaboration-with-Multi-Billion-Dollar-Commitment-to-Accelerate-the-Agentic-Enterprise/","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-03T00:01:39.973689Z","source":"anysearch","title":"Snowflake Inc. (SNOW) Q3 Earnings Miss Estimates","url":"https://www.zacks.com/stock/news/3038948/snowflake-inc-snow-q3-earnings-miss-estimates?cid=CS-STOCKNEWSAPI-FT-fundamental_analysis|yseop_template_4-3038948","sentiment":"neutral"},{"ticker":"SNOW","tier":1,"ts":"2026-12-03T00:01:39.973692Z","source":"anysearch","title":"Snowflake jumps after hours as Q3 product revenue grows 45% and it raises its forecast","url":"https://stockanalysis.com/news/snow-q3-fy2027-earnings-forecast-raise/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-03T00:01:42.453068Z","source":"anysearch","title":"Baylor College of Medicine Signs Up for Oracle Health Data Intelligence Aiming to Accelerate Research","url":"https://www.prnewswire.com/news-releases/baylor-college-of-medicine-signs-up-for-oracle-health-data-intelligence-aiming-to-accelerate-research-302955502.html","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-03T00:01:42.453087Z","source":"anysearch","title":"Berkshire after Buffett: can Oracle's successor deliver another 5,502,284%?","url":"https://invezz.com/news/2026/12/02/berkshire-after-buffett-can-oracles-successor-deliver-another-5502284/","sentiment":"neutral"},{"ticker":"ORCL","tier":1,"ts":"2026-12-03T00:01:42.453092Z","source":"anysearch","title":"The Oracle's Legacy: What Happens to Buffett's Berkshire Hathaway Fortune?","url":"https://www.marketbeat.com/articles/the-oracles-legacy-what-happens-to-buffetts-berkshire-hathaway-fortune/","sentiment":"neutral"}];

// ============================================================
// LINUS'S OVERVIEW (added 2026-07-15) — narrative commentary by
// sector, refreshed every 3 days by `overview-refresh` cron. Shape:
//   {sector:'power'|'compute'|'semis'|'nonagi'|'sentiment',
//    ts:'2026-07-15T09:00:00Z', body:'paragraph text...'}
// Voice: 港式英文混繁中 (matches existing dashboard tone).
// Seed entries below preserve the original hardcoded content.
// ============================================================
const OVERVIEW = [{sector:'power',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>電力 Power bottleneck</strong> — gas turbine backlog, SMR timeline, nuclear PPA tailwinds. VST/CEG keep leading on ERCOT scarcity pricing. 近 3 日重點: hyperscaler power-purchase flows 持續 dominate narrative。Watch TLN nuclear pipeline 及 BE fuel-cell demand.'},{sector:'compute',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>GPU Cloud</strong> — neocloud re-rating, hyperscaler capacity, AI inference demand。CRWV 係核心 bottleneck proxy, GDS data-center REIT 配合。近 3 日焦點: cloud capex 同 GPU rental rate 既 correlation。避開 direct LLM exposure per locked framework。'},{sector:'semis',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>半導體</strong> — TSM/NVDA/CRDO CoWoS spread, fwd P/E compression, insider activity。Skip MU/Hynix per locked framework (DRAM/NAND = commodity Buffett 0/20)。Observe-only TSMC, active NVDA/CRDO。近 3 日 signal: insider sells 同 short-interest divergence。'},{sector:'software',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>Software demand-side</strong> — SNOW/ORCL capture AGI demand, not bottleneck。近 3 日 catalyst: FY26 forward-guidance dispersion, enterprise AI 部署 speed。Bucket C = demand-side beneficiary, framework 容許 direct 持貨。'},{sector:'nonagi',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>Non-AGI defensive</strong> — WM/RSG/WCN/GFL defensive compounder status。Waste sector RNG = byproduct, NOT power gen industry per locked framing rule。Ranking: WM (scale + landfill moat) > RSG (best BS, 32.1% EBITDA margin) > WCN (insider signal + Q2 7/22 catalyst)。Terminal value 不 depend on AGI。'},{sector:'sentiment',ts:'2026-12-04T01:20:00.491227Z',body:'<strong>Sentiment signals</strong> — analyst upside surprises, insider sell/buy imbalance, contrarian picks。INCLUDES: ORCL (+88% upside), GDS (+61%), NVDA (+56%), CEG (+56%)。EXCLUDES: CRDO (insider sells $8.3M), BE (insider sells $2.5M)。Filter >3d 之前 dedupe。'}];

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
  { t:"VST", p:134.18, se:"power", ca:"agi", name:"Vistra Energy", desc:"Texas-based integrated utility with the lowest-cost nuclear and gas fleet in the most load-growth-rich region of the US.", why:"Geographic moat in ERCOT/PJM scarcity-priced markets", roe:18.47, roic:3.3, bp:90.9, ev:14.17, ups:42.6, mg:22, bf:20, bz:21 },
  { t:"CEG", p:264.4, se:"power", ca:"agi", name:"Constellation Energy", desc:"Largest US nuclear power operator with 33GW of irreplaceable assets.", why:"Hyperscaler PPA tailwind + Three Mile Island restart validates nuclear pricing power", roe:15.97, roic:4, bp:70, ev:23.13, ups:52.2, mg:21, bf:17, bz:15 },
  { t:"VRT", p:206.64, se:"power", ca:"agi", name:"Vertiv", desc:"Dominant global supplier of thermal management and power distribution for data centers.", why:"Liquid cooling bottleneck as GPU density rises above 100kW per rack", roe:33.82, roic:18.55, bp:94.7, ev:29.73, ups:-15.3, mg:22, bf:18, bz:16 },
  { t:"ETN", p:357.38, se:"power", ca:"agi", name:"Eaton Corp", desc:"Diversified power management for data centers and grid upgrades transformers/switchgear.", why:"2-3 year transformer lead times lock in pricing power through decade", roe:21.05, roic:13.14, bp:64.1, ev:22.56, ups:1.2, mg:22, bf:18, bz:16 },
  { t:"GEV", p:844.85999, se:"power", ca:"agi", name:"GE Vernova", desc:"Gas turbine + wind power equipment maker benefiting from US/EU data center grid buildout.", why:"Gas turbine order backlog multi-year direct AI infrastructure beneficiary", roe:43.69, roic:6.3, bp:75, ev:45.89, ups:-16.8, mg:21, bf:17, bz:18 },
  { t:"BE", p:230.22, se:"power", ca:"agi", name:"Bloom Energy", desc:"Solid-oxide fuel cell manufacturer for onsite power without grid interconnection.", why:"Grid interconnection 4-7 year waits make fuel cells a niche but valuable option", roic:1.89, bp:51.6, ev:1068.65, ups:-30, mg:19, bf:15, bz:12 },
  { t:"CRWV", p:55.52, se:"compute", ca:"agi", name:"CoreWeave", desc:"GPU cloud provider built for AI workloads with 20+ data centers running tens of thousands of NVIDIA GPUs.", why:"No proprietary technology pricing pressure when GPU supply normalizes", bp:57.1, ev:23.11, ups:42.9, mg:10, bf:8, bz:16 },
  { t:"GDS", p:13.45, se:"compute", ca:"agi", name:"GDS Holdings", desc:"China carrier-neutral data center operator serving Chinese cloud providers.", why:"China AI buildout leverage but entirely China-risk-laden watchlist speculation", roe:3.54, roic:1.35, bp:90, ev:13.12, ups:61.3, mg:11, bf:8, bz:17 },
  { t:"NVDA", p:149.63, se:"semis", ca:"agi", name:"NVIDIA", desc:"Designer of AI accelerators and CUDA ecosystem that defines AI training and inference.", why:"CUDA moat is years of developer tooling pricing power into next decade", roe:76.33, roic:62.88, bp:75.9, ev:31.43, ups:31.1, mg:15, bf:15, bz:19 },
  { t:"CRDO", p:112.28, se:"semis", ca:"agi", name:"Credo Technology", desc:"High-speed connectivity serdes and retimers for AI networking at 800G/1.6T.", why:"Networking fabric bottleneck as GPU clusters scale to hundreds of thousands of chips", roe:22.89, roic:21.02, bp:86.7, ev:62.25, ups:-13.4, mg:16, bf:16, bz:21 },
  { t:"RSG", p:246.58, se:"nonagi", ca:"nonagi", name:"Republic Services", desc:"Second-largest US waste services with 14M customers across 40+ states.", why:"Contractual price escalators + landfill permits provide inflation-protected compounding", roe:17.87, roic:8.83, bp:54.3, ev:13.07, ups:11.6, mg:22, bf:20, bz:16 },
  { t:"WM", p:242.05, se:"nonagi", ca:"nonagi", name:"Waste Management", desc:"North America's largest waste services with 300 landfills and 25000 collection vehicles.", why:"Best landfill network and route density natural monopoly economics", roe:27.11, roic:8.88, bp:57.1, ev:15.44, ups:9.1, mg:22, bf:22, bz:16 },
  { t:"WCN", p:177, se:"nonagi", ca:"nonagi", name:"Waste Connections", desc:"North American waste services focused on secondary and exclusive markets with multi-year contracts.", why:"Higher margins from monopolistic small-market positions", roe:13.13, roic:6.82, bp:78.8, ev:18.01, ups:19.1, mg:18, bf:20, bz:16 },
  { t:"NEE", p:87.465, se:"nonagi", ca:"nonagi", name:"NextEra Energy", desc:"Largest US renewable utility: FPL rate-base (50-60% EV) + NEER merchant renewables (40-50% EV).", why:"Bucket B per primary mix — FPL regulated rate-base > NEER merchant. ⚠ MONITOR: NEER has hyperscaler DC PPA exposure (24/7 clean energy contracts). If NEER >50% EV, reclassify to Bucket A.", roe:12.51, roic:4.23, bp:66.7, ev:16.12, ups:10.4, mg:17, bf:16, bz:15 },
  { t:"SNOW", p:288.77, se:"software", ca:"demand", name:"Snowflake", desc:"Cloud data platform for warehousing/analytics/AI across multi-cloud.", why:"Switching cost moat in enterprise data + multi-cloud architecture", bp:80.8, ups:3.4, mg:13, bf:17, bz:15 },
  { t:"ORCL", p:108.34, se:"software", ca:"demand", name:"Oracle", desc:"Enterprise software + cloud infrastructure OCI with database moat pivoting to AI.", why:"OCI multi-cloud strategy extends database moat to AI workloads", roe:40.2, roic:7.99, bp:65.1, ev:26.11, ups:109.1, mg:16, bf:17, bz:15 }
];
var TIER2 = [
  { t:"TLN", p:397.9832, se:"power", ca:"agi", name:"Talen Energy", desc:"Independent power producer owning 1.2GW Susquehanna nuclear plant with 300MW Nautilus AI campus.", why:"Susquehanna site most valuable industrial real estate in PJM", roic:0.16, bp:100, ev:45.31, ups:21.3, mg:19, bf:16, bz:12 },
  { t:"GE", p:340.45, se:"power", ca:"agi", name:"General Electric", desc:"Aerospace power systems and grid equipment benefiting from AI infrastructure capex.", why:"GE Vernova spinoff parent grid equipment exposure with smaller scale than GEV/Eaton", roe:46.6, roic:8.12, bp:68.6, ev:27.92, ups:99.9, mg:18, bf:15, bz:15 },
  { t:"EQIX", p:1018.9659, se:"compute", ca:"agi", name:"Equinix", desc:"Global data center REIT with 260+ IBX colocation facilities across 30+ metros.", why:"Colocation scale leader but stock at premium quality but expensive", roe:9.54, roic:4.36, bp:75, ev:23.57, ups:0.7, mg:15, bf:12, bz:15 },
  { t:"DLR", p:171.1, se:"compute", ca:"agi", name:"Digital Realty Trust", desc:"Data center REIT with 300+ facilities across 50+ metros globally.", why:"Diversified DC exposure at slightly lower multiple than EQIX", roe:5.71, roic:1.3, bp:60.4, ev:20.59, ups:21.9, mg:15, bf:12, bz:15 },
  { t:"ANET", p:202.44, se:"compute", ca:"agi", name:"Arista Networks", desc:"Cloud networking platform for hyperscale data centers and AI back-end fabrics.", why:"Dominant in hyperscaler back-end networking alongside Cisco/Broadcom", roe:28.39, roic:22.64, bp:75, ev:37.68, ups:-57.9, mg:18, bf:15, bz:20 },
  { t:"AMD", p:490.69, se:"semis", ca:"agi", name:"Advanced Micro Devices", desc:"CPU and GPU maker competing with Intel and NVIDIA in AI accelerators.", why:"MI300 series traction but margin profile challenged by NVIDIA pricing", roe:6.88, roic:5.4, bp:71.4, ev:47.85, ups:126.9, mg:12, bf:9, bz:21 },
  { t:"AVGO", p:342.54, se:"semis", ca:"agi", name:"Broadcom", desc:"Custom AI silicon ASIC partner for hyperscalers + networking chips + software assets VMware.", why:"Custom ASIC + networking double exposure with VMware cost synergies", roe:28.45, roic:16.36, bp:86.4, ev:50.62, ups:-65.2, mg:18, bf:15, bz:18 },
  { t:"MRVL", p:161.95, se:"semis", ca:"agi", name:"Marvell Technology", desc:"Data center networking and custom silicon for cloud and AI infrastructure.", why:"Custom silicon partner but smaller scale than Broadcom", roe:18.66, roic:5.98, bp:82.2, ev:15.44, ups:153.3, mg:13, bf:10, bz:19 },
  { t:"ARM", p:179.105, se:"semis", ca:"agi", name:"Arm Holdings", desc:"CPU instruction set architecture licensor for mobile/edge/AI inference.", why:"Architectural moat but heavy valuation premium", roe:10.91, roic:7.29, bp:74.1, ev:112.53, ups:90.5, mg:16, bf:12, bz:20 },
  { t:"MSFT", p:467.57, se:"software", ca:"demand", name:"Microsoft", desc:"Software/cloud/AI conglomerate with Azure OpenAI partnership and GitHub Copilot.", why:"Multi-decade compounding with AI optionality through OpenAI partnership", roe:29.65, roic:21.63, bp:80.5, ev:23.6, ups:33.3, mg:18, bf:17, bz:21 },
  { t:"GOOG", p:287.36, se:"software", ca:"demand", name:"Alphabet", desc:"Search/cloud/YouTube conglomerate with internal AI deployment Gemini and TPU infrastructure.", why:"AI optionality through Gemini + TPU + YouTube data moat", roe:31.83, roic:21.82, bp:87.3, ev:21.23, ups:105.1, mg:17, bf:15, bz:22 },
  { t:"PLTR", p:183.045, se:"software", ca:"agi", name:"Palantir Technologies", desc:"Data integration and AI deployment platform for government and enterprise.", why:"Government contracts + AIP but valuation already extreme", roe:22, roic:17.95, bp:46.2, ev:249.48, ups:291.5, mg:14, bf:10, bz:20 },
  { t:"META", p:630.49, se:"software", ca:"demand", name:"Meta Platforms", desc:"Social + advertising + AI infrastructure builder with Llama + Reels + WhatsApp.", why:"AI capex cycle + Reels monetization + WhatsApp Business model", roe:27.83, roic:17.95, bp:80, ev:16.38, ups:44.4, mg:18, bf:15, bz:22 },
  { t:"AMZN", p:259.08, se:"software", ca:"demand", name:"Amazon", desc:"Retail + AWS cloud + advertising + AI infrastructure.", why:"AWS AI infrastructure leader with retail cash flow backstop", roe:18.89, roic:10.7, bp:88.3, ev:15.28, ups:42.7, mg:18, bf:15, bz:22 },
  { t:"HON", p:237.1676, se:"power", ca:"agi", name:"Honeywell", desc:"Industrial conglomerate with aerospace building automation and energy transition.", why:"Automation + aerospace diversification with AI data center cooling adjacency", roe:30.63, roic:9.22, bp:64.3, ev:17.88, ups:18.7, mg:17, bf:16, bz:14 },
  { t:"UNH", p:361.81, se:"nonagi", ca:"nonagi", name:"UnitedHealth Group", desc:"Largest US health insurer with Optum healthcare services platform.", why:"Optum + Medicare Advantage scale but regulatory overhang", roe:12.81, roic:8.23, bp:82.7, ev:15.37, ups:-25, mg:16, bf:17, bz:11 },
  { t:"LLY", p:1393.84, se:"nonagi", ca:"nonagi", name:"Eli Lilly", desc:"Pharmaceutical innovator with GLP-1 leader tirzepatide Mounjaro/Zepbound.", why:"GLP-1 franchise + Alzheimer's pipeline at premium valuation", roe:77.78, roic:30.2, bp:73.3, ev:35.81, ups:51.6, mg:17, bf:15, bz:16 },
  { t:"JNJ", p:264.25, se:"nonagi", ca:"nonagi", name:"Johnson & Johnson", desc:"Healthcare conglomerate with pharma medical devices and consumer health.", why:"Dividend aristocrat + MedTech innovation + pharma pipeline", roe:32.87, roic:13.71, bp:52.5, ev:12.97, ups:45.9, mg:17, bf:18, bz:12 },
  { t:"JPM", p:321.14, se:"nonagi", ca:"nonagi", name:"JPMorgan Chase", desc:"Largest US bank with investment banking asset management and consumer banking.", why:"Scale advantage + trading revenue + capital return", roe:15.74, roic:4.23, bp:52.5, ev:18.39, ups:59.6, mg:16, bf:17, bz:12 },
  { t:"BAC", p:47.6398, se:"nonagi", ca:"nonagi", name:"Bank of America", desc:"Second-largest US bank with consumer banking wealth management focus.", why:"Rate-sensitive earnings with credit risk in CRE/unsecured portfolios", roe:10.06, roic:3.39, bp:64.8, ev:13.48, ups:45.7, mg:15, bf:16, bz:11 },
  { t:"XOM", p:161.34, se:"nonagi", ca:"nonagi", name:"ExxonMobil", desc:"Largest US supermajor with upstream refining and chemicals.", why:"Permian + Guyana + LNG dividend aristocrat with E&P scale", roe:11.12, roic:6.34, ev:8.16, ups:31.1, mg:15, bf:17, bz:10 },
  { t:"CVX", p:212.64, se:"nonagi", ca:"nonagi", name:"Chevron", desc:"Second-largest US oil major with Permian and LNG export exposure.", why:"Permian + TCO + LNG capex self-funded", roe:6.6, roic:3.59, bp:62.3, ev:7.78, ups:30.1, mg:15, bf:17, bz:10 },
  { t:"WMT", p:126.04, se:"nonagi", ca:"nonagi", name:"Walmart", desc:"Largest US retailer with grocery dominant market share and Walmart+ subscription.", why:"Scale + automation + e-commerce momentum", roe:21.98, roic:11.87, bp:72.7, ev:21.68, ups:14.7, mg:17, bf:16, bz:13 },
  { t:"COST", p:1097.11, se:"nonagi", ca:"nonagi", name:"Costco", desc:"Membership warehouse club with 130M+ members globally.", why:"Membership stickiness + pricing discipline", mg:17, bf:17, bz:12 },
  { t:"HD", p:354.37, se:"nonagi", ca:"nonagi", name:"Home Depot", desc:"Largest US home improvement retailer with pro-customer focus.", why:"Housing cycle exposure but Pro and contractor segments durable", mg:15, bf:15, bz:12 },
  { t:"NKE", p:35.946, se:"nonagi", ca:"nonagi", name:"Nike", desc:"Global athletic footwear and apparel with brand moat in Jordan/Dunk", why:"Turnaround story with channel inventory normalization", mg:14, bf:12, bz:12 },
  { t:"DIS", p:129.47, se:"nonagi", ca:"nonagi", name:"Walt Disney", desc:"Disney+ streaming parks Experiences consumer products linear networks.", why:"Streaming profitability + parks capex cycle", mg:14, bf:12, bz:13 },
  { t:"NBIS", p:115.5975, se:"compute", ca:"agi", name:"Nebius Group", desc:"European GPU cloud provider operating AI infrastructure across Europe and North America.", why:"Highest risk in cohort GPU oversupply + Meta cloud competition pressure", mg:10, bf:8, bz:16 },
  { t:"NET", p:378.95999, se:"compute", ca:"agi", name:"Cloudflare", desc:"Edge cloud + AI inference platform with global CDN + Workers + R2 storage.", why:"Edge network moat + AI inference economics at lowest latency", mg:16, bf:13, bz:18 },
  { t:"SMCI", p:26.025, se:"semis", ca:"agi", name:"Super Micro Computer", desc:"AI server manufacturer with rack-scale liquid-cooled solutions for GPU clusters.", why:"Direct beneficiary of GPU cluster buildout but margin profile volatile", mg:12, bf:10, bz:19 },
  { t:"MRK", p:142.545, se:"nonagi", ca:"nonagi", name:"Merck", desc:"Global pharmaceutical company with Keytruda cancer blockbuster + vaccines + animal health.", why:"Patent cliff risk for Keytruda but $30B FCF + deep pipeline", mg:17, bf:18, bz:11 },
  { t:"TMO", p:695.15, se:"nonagi", ca:"nonagi", name:"Thermo Fisher Scientific", desc:"Largest life sciences tools + diagnostics company serving pharma and biotech.", why:"Research/diagnostics duopoly with Danaher — recession-resilient recurring revenue", mg:17, bf:18, bz:12 }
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
