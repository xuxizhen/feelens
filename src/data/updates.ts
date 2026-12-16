/**
 * Monthly news feed. Append one object (newest items at the top is easiest to
 * review; the page sorts by `date` descending, then `id`). Historical entries fall back to English where translations are missing.
 * New and reviewed entries provide all eight locales; zh-cn uses `zh`.
 *
 * {
 *   id: "unique-slug",                 // stable, never reused
 *   exchange: "backpack" | "binance" | "okx",
 *   date: "YYYY-MM-DD",                // publication date from the source
 *   category: "listing" | "fees" | "product" | "promotion" | "regulatory" | "other",
 *   title: { en: "...", zh: "..." },
 *   summary: { en: "...", zh: "..." },
 *   sourceUrl: "https://...",          // official page or official X post
 * }
 *
 * Do not invent items. Leave an exchange out until a checked source exists.
 * Ids for posts from official X use `${exchange}-${date}-${slug}`.
 */
export const updateExchanges = ["backpack", "binance", "okx"] as const;
export type UpdateExchange = (typeof updateExchanges)[number];
export const updateCategories = [
  "listing",
  "fees",
  "product",
  "promotion",
  "regulatory",
  "other",
] as const;
export type UpdateCategory = (typeof updateCategories)[number];
export type UpdateCopy = { en: string; zh: string } & Partial<Record<"fr" | "pt" | "ko" | "ja" | "ru" | "fa", string>>;
export type UpdateItem = {
  id: string;
  exchange: UpdateExchange;
  date: string;
  category: UpdateCategory;
  title: UpdateCopy;
  summary: UpdateCopy;
  sourceUrl: string;
  checkedAt?: string;
  startsAt?: string;
  endsAt?: string;
  signupEndsAt?: string;
};

export const updateItems: readonly UpdateItem[] = [
  {
    "id": "okx-2026-12-13-card-holiday-extra-cashback",
    "exchange": "okx",
    "date": "2026-12-13",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2132075564261683323",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX Card holiday campaign offers an extra 2% back in USDG",
      "zh": "OKX Card 节日活动额外返还 2% USDG",
      "fr": "La campagne de fêtes OKX Card offre 2% supplémentaires en USDG",
      "pt": "A campanha de festas do OKX Card oferece mais 2% de volta em USDG",
      "ko": "OKX Card 연말 캠페인, USDG로 추가 2% 환급",
      "ja": "OKX Cardのホリデーキャンペーン、USDGで追加2%還元",
      "ru": "Праздничная кампания OKX Card дает дополнительные 2% обратно в USDG",
      "fa": "کمپین تعطیلات OKX Card 2% اضافه به‌صورت USDG برمی‌گرداند"
    },
    "summary": {
      "en": "OKX said spending USDT, USDC or USDG with OKX Card earns an extra 2% back in USDG on top of usual cashback from the first eligible purchase, with no minimum spend, for eligible customers in indicated regions.",
      "zh": "OKX 表示，使用 OKX Card 消费 USDT、USDC 或 USDG，从首笔符合条件的消费起，可在常规返现基础上额外获得 2% 的 USDG 返还，无最低消费要求，仅限指定地区的符合条件用户。",
      "fr": "OKX a indiqué que dépenser des USDT, USDC ou USDG avec OKX Card rapporte 2% supplémentaires en USDG en plus du cashback habituel dès le premier achat éligible, sans dépense minimale, pour les clients éligibles dans les régions indiquées.",
      "pt": "A OKX disse que gastar USDT, USDC ou USDG com o OKX Card rende mais 2% de volta em USDG além do cashback habitual, a partir da primeira compra elegível, sem gasto mínimo, para clientes elegíveis nas regiões indicadas.",
      "ko": "OKX는 OKX Card로 USDT, USDC 또는 USDG를 쓰면 첫 적격 구매부터 일반 캐시백에 더해 USDG로 추가 2%를 돌려받으며, 최소 지출은 없고 안내된 지역의 적격 고객에게 적용된다고 밝혔습니다.",
      "ja": "OKXは、OKX CardでUSDT、USDCまたはUSDGを使うと、最初の対象購入から通常のキャッシュバックに加えてUSDGで追加2%が戻り、最低利用額はなく、示された地域の対象顧客向けだと述べました。",
      "ru": "OKX сообщила, что траты USDT, USDC или USDG с OKX Card приносят дополнительные 2% обратно в USDG сверх обычного кэшбэка с первой подходящей покупки, без минимальной суммы, для подходящих клиентов в указанных регионах.",
      "fa": "OKX گفت خرج کردن USDT، USDC یا USDG با OKX Card از اولین خرید واجد شرایط، علاوه بر کش‌بک معمول 2% اضافه به‌صورت USDG برمی‌گرداند، بدون حداقل خرید، برای مشتریان واجد شرایط در مناطق اعلام‌شده."
    }
  },
  {
    "id": "binance-2026-12-12-predict-earn-margin",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2131729535515423213",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance adds Predict (PREDICT) to Earn, Buy Crypto, Convert, VIP Loan and Margin",
      "zh": "币安在赚币、买币、闪兑、VIP 借币和杠杆中新增 Predict（PREDICT）",
      "fr": "Binance ajoute Predict (PREDICT) à Earn, Buy Crypto, Convert, VIP Loan et Margin",
      "pt": "A Binance adiciona Predict (PREDICT) a Earn, Buy Crypto, Convert, VIP Loan e Margin",
      "ko": "바이낸스, Earn, Buy Crypto, Convert, VIP Loan, Margin에 Predict(PREDICT) 추가",
      "ja": "Binance、Earn、Buy Crypto、Convert、VIP Loan、MarginにPredict（PREDICT）を追加",
      "ru": "Binance добавляет Predict (PREDICT) в Earn, Buy Crypto, Convert, VIP Loan и Margin",
      "fa": "بایننس Predict (PREDICT) را به Earn، Buy Crypto، Convert، VIP Loan و Margin افزود"
    },
    "summary": {
      "en": "Binance said it added Predict (PREDICT) on Earn, Buy Crypto, Convert, VIP Loan and Margin.",
      "zh": "币安表示，已在赚币（Earn）、买币（Buy Crypto）、闪兑（Convert）、VIP 借币（VIP Loan）和杠杆（Margin）中新增 Predict（PREDICT）。",
      "fr": "Binance a indiqué avoir ajouté Predict (PREDICT) sur Earn, Buy Crypto, Convert, VIP Loan et Margin.",
      "pt": "A Binance disse que adicionou Predict (PREDICT) em Earn, Buy Crypto, Convert, VIP Loan e Margin.",
      "ko": "바이낸스는 Earn, Buy Crypto, Convert, VIP Loan, Margin에 Predict(PREDICT)를 추가했다고 밝혔습니다.",
      "ja": "Binanceは、Earn、Buy Crypto、Convert、VIP Loan、MarginにPredict（PREDICT）を追加したと述べました。",
      "ru": "Binance сообщила, что добавила Predict (PREDICT) в Earn, Buy Crypto, Convert, VIP Loan и Margin.",
      "fa": "بایننس گفت Predict (PREDICT) را در Earn، Buy Crypto، Convert، VIP Loan و Margin اضافه کرده است."
    }
  },
  {
    "id": "binance-2026-12-12-bstocks-cash-dividends",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131729533296673236",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance will support cash dividends for META, CRM and several ETFs via bStocks",
      "zh": "币安将通过 bStocks 支持 META、CRM 及多只 ETF 的现金分红",
      "fr": "Binance prendra en charge les dividendes en espèces de META, CRM et de plusieurs ETF via bStocks",
      "pt": "A Binance vai suportar dividendos em dinheiro de META, CRM e de vários ETF via bStocks",
      "ko": "바이낸스, bStocks로 META, CRM 및 여러 ETF의 현금 배당을 지원",
      "ja": "Binance、bStocks経由でMETA、CRMおよび複数ETFの現金配当に対応",
      "ru": "Binance поддержит денежные дивиденды META, CRM и нескольких ETF через bStocks",
      "fa": "بایننس از طریق bStocks سود نقدی META، CRM و چند ETF را پشتیبانی می‌کند"
    },
    "summary": {
      "en": "Binance said it will support the cash dividend distribution of Meta Platforms (META), Salesforce (CRM) and ETFs including EWY, EWZ, EWZS, EWT, EWJ, IWM, SOXX, IGV, ARTY and SPY via bStocks.",
      "zh": "币安表示，将通过 bStocks 支持 Meta Platforms（META）、Salesforce（CRM）以及 EWY、EWZ、EWZS、EWT、EWJ、IWM、SOXX、IGV、ARTY、SPY 等 ETF 的现金分红派发。",
      "fr": "Binance a indiqué qu’elle prendra en charge la distribution de dividendes en espèces de Meta Platforms (META), Salesforce (CRM) et d’ETF dont EWY, EWZ, EWZS, EWT, EWJ, IWM, SOXX, IGV, ARTY et SPY via bStocks.",
      "pt": "A Binance disse que vai suportar a distribuição de dividendos em dinheiro da Meta Platforms (META), da Salesforce (CRM) e de ETF incluindo EWY, EWZ, EWZS, EWT, EWJ, IWM, SOXX, IGV, ARTY e SPY via bStocks.",
      "ko": "바이낸스는 bStocks를 통해 Meta Platforms(META), Salesforce(CRM)와 EWY, EWZ, EWZS, EWT, EWJ, IWM, SOXX, IGV, ARTY, SPY를 포함한 ETF의 현금 배당 지급을 지원한다고 밝혔습니다.",
      "ja": "Binanceは、bStocksを通じてMeta Platforms（META）、Salesforce（CRM）、およびEWY、EWZ、EWZS、EWT、EWJ、IWM、SOXX、IGV、ARTY、SPYなどのETFの現金配当分配に対応すると述べました。",
      "ru": "Binance сообщила, что поддержит выплату денежных дивидендов Meta Platforms (META), Salesforce (CRM) и ETF, включая EWY, EWZ, EWZS, EWT, EWJ, IWM, SOXX, IGV, ARTY и SPY, через bStocks.",
      "fa": "بایننس گفت از طریق bStocks توزیع سود نقدی Meta Platforms (META)، Salesforce (CRM) و ETFهایی از جمله EWY، EWZ، EWZS، EWT، EWJ، IWM، SOXX، IGV، ARTY و SPY را پشتیبانی خواهد کرد."
    }
  },
  {
    "id": "binance-2026-12-12-cyber-deposits-withdrawals-ceased",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131729529383395735",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance ceases Cyber (CYBER) deposits and withdrawals via Cyber Mainnet",
      "zh": "币安停止 Cyber 主网上的 Cyber（CYBER）充值和提现",
      "fr": "Binance cesse les dépôts et retraits de Cyber (CYBER) via Cyber Mainnet",
      "pt": "A Binance cessa depósitos e levantamentos de Cyber (CYBER) via Cyber Mainnet",
      "ko": "바이낸스, Cyber Mainnet을 통한 Cyber(CYBER) 입출금을 중단",
      "ja": "Binance、Cyber Mainnet経由のCyber（CYBER）入出金を停止",
      "ru": "Binance прекращает депозиты и выводы Cyber (CYBER) через Cyber Mainnet",
      "fa": "بایننس واریز و برداشت Cyber (CYBER) از طریق Cyber Mainnet را متوقف کرد"
    },
    "summary": {
      "en": "Binance said it ceased support for deposits and withdrawals of Cyber (CYBER) via Cyber Mainnet.",
      "zh": "币安表示，已停止支持通过 Cyber 主网进行的 Cyber（CYBER）充值和提现。",
      "fr": "Binance a indiqué avoir cessé la prise en charge des dépôts et retraits de Cyber (CYBER) via Cyber Mainnet.",
      "pt": "A Binance disse que cessou o suporte a depósitos e levantamentos de Cyber (CYBER) via Cyber Mainnet.",
      "ko": "바이낸스는 Cyber Mainnet을 통한 Cyber(CYBER) 입금과 출금 지원을 중단했다고 밝혔습니다.",
      "ja": "Binanceは、Cyber Mainnet経由のCyber（CYBER）の入金と出金のサポートを停止したと述べました。",
      "ru": "Binance сообщила, что прекратила поддержку депозитов и выводов Cyber (CYBER) через Cyber Mainnet.",
      "fa": "بایننس گفت پشتیبانی از واریز و برداشت Cyber (CYBER) از طریق Cyber Mainnet را متوقف کرده است."
    }
  },
  {
    "id": "binance-2026-12-12-us-stocks-adr-fees",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "fees",
    "sourceUrl": "https://x.com/binance/status/2131729527353307375",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance posts a notice on ADR fees for U.S. stocks",
      "zh": "币安发布美股 ADR 费用通知",
      "fr": "Binance publie un avis sur les frais d’ADR pour les actions américaines",
      "pt": "A Binance publica um aviso sobre taxas de ADR para ações dos EUA",
      "ko": "바이낸스, 미국 주식 ADR 수수료 공지를 게시",
      "ja": "Binance、米国株のADR手数料に関する告知を掲載",
      "ru": "Binance публикует уведомление о комиссиях ADR для акций США",
      "fa": "بایننس اطلاعیه‌ای درباره کارمزد ADR سهام آمریکا منتشر کرد"
    },
    "summary": {
      "en": "Binance posted a notice on ADR fees for U.S. stocks on Binance Stock Trading.",
      "zh": "币安发布了关于币安股票交易中美股 ADR 费用的通知。",
      "fr": "Binance a publié un avis sur les frais d’ADR pour les actions américaines sur Binance Stock Trading.",
      "pt": "A Binance publicou um aviso sobre taxas de ADR para ações dos EUA no Binance Stock Trading.",
      "ko": "바이낸스는 Binance Stock Trading의 미국 주식 ADR 수수료에 관한 공지를 게시했습니다.",
      "ja": "Binanceは、Binance Stock Tradingにおける米国株のADR手数料に関する告知を掲載しました。",
      "ru": "Binance опубликовала уведомление о комиссиях ADR для акций США в Binance Stock Trading.",
      "fa": "بایننس اطلاعیه‌ای درباره کارمزد ADR سهام آمریکا در Binance Stock Trading منتشر کرد."
    }
  },
  {
    "id": "binance-2026-12-12-spot-tick-size-updates",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131729525214216402",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance updates tick sizes for spot trading pairs",
      "zh": "币安更新现货交易对的最小价格变动单位",
      "fr": "Binance met à jour les tick sizes des paires de trading au comptant",
      "pt": "A Binance atualiza os tick sizes dos pares de negociação à vista",
      "ko": "바이낸스, 현물 거래쌍의 tick size를 업데이트",
      "ja": "Binance、現物取引ペアのtick sizeを更新",
      "ru": "Binance обновляет tick size спотовых торговых пар",
      "fa": "بایننس tick size جفت‌های معاملات اسپات را به‌روز کرد"
    },
    "summary": {
      "en": "Binance announced updates on tick size for spot trading pairs.",
      "zh": "币安宣布更新现货交易对的最小价格变动单位（Tick Size）。",
      "fr": "Binance a annoncé des mises à jour du tick size pour les paires de trading au comptant.",
      "pt": "A Binance anunciou atualizações do tick size para pares de negociação à vista.",
      "ko": "바이낸스는 현물 거래쌍의 tick size 업데이트를 발표했습니다.",
      "ja": "Binanceは、現物取引ペアのtick sizeの更新を発表しました。",
      "ru": "Binance объявила об обновлениях tick size для спотовых торговых пар.",
      "fa": "بایننس به‌روزرسانی tick size برای جفت‌های معاملات اسپات را اعلام کرد."
    }
  },
  {
    "id": "binance-2026-12-12-cyph-reverse-split",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131729523372966010",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance will support Cypherpunk Technologies (CYPH) 1-for-10 reverse stock split via bStocks",
      "zh": "币安将通过 bStocks 支持 Cypherpunk Technologies（CYPH）1 拆 10 反向拆股",
      "fr": "Binance prendra en charge le regroupement d’actions 1-for-10 de Cypherpunk Technologies (CYPH) via bStocks",
      "pt": "A Binance vai suportar o reverse stock split 1-for-10 da Cypherpunk Technologies (CYPH) via bStocks",
      "ko": "바이낸스, bStocks로 Cypherpunk Technologies(CYPH)의 1-for-10 주식 병합을 지원",
      "ja": "Binance、bStocks経由でCypherpunk Technologies（CYPH）の1-for-10株式併合に対応",
      "ru": "Binance поддержит обратный сплит акций Cypherpunk Technologies (CYPH) 1-for-10 через bStocks",
      "fa": "بایننس از طریق bStocks تجمیع معکوس سهام 1-for-10 شرکت Cypherpunk Technologies (CYPH) را پشتیبانی می‌کند"
    },
    "summary": {
      "en": "Binance said it will support the Cypherpunk Technologies (CYPH) 1-for-10 reverse stock split via bStocks.",
      "zh": "币安表示，将通过 bStocks 支持 Cypherpunk Technologies（CYPH）的 1 拆 10 反向拆股。",
      "fr": "Binance a indiqué qu’elle prendra en charge le regroupement d’actions 1-for-10 de Cypherpunk Technologies (CYPH) via bStocks.",
      "pt": "A Binance disse que vai suportar o reverse stock split 1-for-10 da Cypherpunk Technologies (CYPH) via bStocks.",
      "ko": "바이낸스는 bStocks를 통해 Cypherpunk Technologies(CYPH)의 1-for-10 주식 병합을 지원한다고 밝혔습니다.",
      "ja": "Binanceは、bStocksを通じてCypherpunk Technologies（CYPH）の1-for-10株式併合に対応すると述べました。",
      "ru": "Binance сообщила, что поддержит обратный сплит акций Cypherpunk Technologies (CYPH) 1-for-10 через bStocks.",
      "fa": "بایننس گفت از طریق bStocks تجمیع معکوس سهام 1-for-10 شرکت Cypherpunk Technologies (CYPH) را پشتیبانی خواهد کرد."
    }
  },
  {
    "id": "binance-2026-12-12-earn-yield-arena-weekly",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2131729521422544956",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance Earn Yield Arena offers up to 35% APR in this week's limited-time offers",
      "zh": "币安赚币 Yield Arena 本周限时活动最高 35% 年化",
      "fr": "Binance Earn Yield Arena propose jusqu’à 35% d’APR dans les offres limitées de cette semaine",
      "pt": "O Binance Earn Yield Arena oferece até 35% de APR nas ofertas por tempo limitado desta semana",
      "ko": "바이낸스 Earn Yield Arena, 이번 주 한정 혜택 최고 35% APR",
      "ja": "Binance Earn Yield Arena、今週の期間限定オファーで最大35% APR",
      "ru": "Binance Earn Yield Arena предлагает до 35% APR в ограниченных предложениях этой недели",
      "fa": "Binance Earn Yield Arena در پیشنهادهای محدود این هفته تا 35% APR ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said Binance Earn Yield Arena offers up to 35% APR with this week's new limited-time offers.",
      "zh": "币安表示，币安赚币 Yield Arena 本周新增限时活动，最高可享 35% 年化收益。",
      "fr": "Binance a indiqué que Binance Earn Yield Arena propose jusqu’à 35% d’APR avec les nouvelles offres à durée limitée de cette semaine.",
      "pt": "A Binance disse que o Binance Earn Yield Arena oferece até 35% de APR com as novas ofertas por tempo limitado desta semana.",
      "ko": "바이낸스는 바이낸스 Earn Yield Arena가 이번 주 새 한정 혜택으로 최고 35% APR을 제공한다고 밝혔습니다.",
      "ja": "Binanceは、Binance Earn Yield Arenaが今週の新しい期間限定オファーで最大35% APRを提供すると述べました。",
      "ru": "Binance сообщила, что Binance Earn Yield Arena предлагает до 35% APR в новых ограниченных по времени предложениях этой недели.",
      "fa": "بایننس گفت Binance Earn Yield Arena با پیشنهادهای محدود زمانی جدید این هفته تا 35% APR ارائه می‌کند."
    }
  },
  {
    "id": "binance-2026-12-12-margin-maintenance-postponed",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131729519346368787",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance postpones Margin system maintenance; certain order types will be canceled",
      "zh": "币安推迟杠杆系统维护，部分订单类型将被取消",
      "fr": "Binance reporte la maintenance du système Margin ; certains types d’ordres seront annulés",
      "pt": "A Binance adia a manutenção do sistema Margin; certos tipos de ordens serão cancelados",
      "ko": "바이낸스, Margin 시스템 점검을 연기하고 일부 주문 유형은 취소",
      "ja": "Binance、Marginシステムのメンテナンスを延期し、一部の注文タイプはキャンセル",
      "ru": "Binance откладывает обслуживание системы Margin; некоторые типы ордеров будут отменены",
      "fa": "بایننس نگهداری سیستم Margin را به تعویق انداخت؛ برخی انواع سفارش لغو می‌شوند"
    },
    "summary": {
      "en": "Binance said Margin system maintenance is postponed and certain order types will be canceled.",
      "zh": "币安表示，杠杆（Margin）系统维护已推迟，部分订单类型将被取消。",
      "fr": "Binance a indiqué que la maintenance du système Margin est reportée et que certains types d’ordres seront annulés.",
      "pt": "A Binance disse que a manutenção do sistema Margin foi adiada e que certos tipos de ordens serão cancelados.",
      "ko": "바이낸스는 Margin 시스템 점검이 연기되었고 일부 주문 유형이 취소된다고 밝혔습니다.",
      "ja": "Binanceは、Marginシステムのメンテナンスが延期され、一部の注文タイプがキャンセルされると述べました。",
      "ru": "Binance сообщила, что обслуживание системы Margin отложено и некоторые типы ордеров будут отменены.",
      "fa": "بایننس گفت نگهداری سیستم Margin به تعویق افتاده و برخی انواع سفارش لغو خواهند شد."
    }
  },
  {
    "id": "binance-2026-12-12-rwusd-zero-fee-update",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "fees",
    "sourceUrl": "https://x.com/binance/status/2131729517253451812",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance updates the RWUSD Zero Trading Fee Promotion",
      "zh": "币安更新 RWUSD 零交易手续费活动",
      "fr": "Binance met à jour la RWUSD Zero Trading Fee Promotion",
      "pt": "A Binance atualiza a RWUSD Zero Trading Fee Promotion",
      "ko": "바이낸스, RWUSD Zero Trading Fee Promotion을 업데이트",
      "ja": "Binance、RWUSD Zero Trading Fee Promotionを更新",
      "ru": "Binance обновляет акцию RWUSD Zero Trading Fee Promotion",
      "fa": "بایننس RWUSD Zero Trading Fee Promotion را به‌روز کرد"
    },
    "summary": {
      "en": "Binance said it updates the RWUSD Zero Trading Fee Promotion for all users.",
      "zh": "币安表示，已面向所有用户更新 RWUSD 零交易手续费活动。",
      "fr": "Binance a indiqué qu’elle met à jour la RWUSD Zero Trading Fee Promotion pour tous les utilisateurs.",
      "pt": "A Binance disse que atualiza a RWUSD Zero Trading Fee Promotion para todos os utilizadores.",
      "ko": "바이낸스는 모든 사용자를 대상으로 RWUSD Zero Trading Fee Promotion을 업데이트한다고 밝혔습니다.",
      "ja": "Binanceは、すべての利用者向けにRWUSD Zero Trading Fee Promotionを更新すると述べました。",
      "ru": "Binance сообщила, что обновляет RWUSD Zero Trading Fee Promotion для всех пользователей.",
      "fa": "بایننس گفت RWUSD Zero Trading Fee Promotion را برای همه کاربران به‌روز می‌کند."
    }
  },
  {
    "id": "binance-2026-12-12-margin-loans-delist-glmr-porto",
    "exchange": "binance",
    "date": "2026-12-12",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2131729514912985223",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance Margin and Loans delist GLMR and PORTO",
      "zh": "币安杠杆和借币下架 GLMR 和 PORTO",
      "fr": "Binance Margin et Loans retirent GLMR et PORTO",
      "pt": "Binance Margin e Loans removem GLMR e PORTO",
      "ko": "바이낸스 Margin과 Loans, GLMR과 PORTO를 상장 폐지",
      "ja": "Binance MarginとLoansがGLMRとPORTOを上場廃止",
      "ru": "Binance Margin и Loans исключают GLMR и PORTO",
      "fa": "Binance Margin و Loans، GLMR و PORTO را از فهرست خارج کردند"
    },
    "summary": {
      "en": "Binance said Binance Margin and Loans delisted GLMR and PORTO.",
      "zh": "币安表示，币安杠杆和借币已下架 GLMR 和 PORTO。",
      "fr": "Binance a indiqué que Binance Margin et Loans ont retiré GLMR et PORTO.",
      "pt": "A Binance disse que o Binance Margin e o Loans removeram GLMR e PORTO.",
      "ko": "바이낸스는 바이낸스 Margin과 Loans가 GLMR과 PORTO를 상장 폐지했다고 밝혔습니다.",
      "ja": "Binanceは、Binance MarginとLoansがGLMRとPORTOを上場廃止したと述べました。",
      "ru": "Binance сообщила, что Binance Margin и Loans исключили GLMR и PORTO.",
      "fa": "بایننس گفت Binance Margin و Loans، GLMR و PORTO را از فهرست خارج کردند."
    }
  },
  {
    "id": "okx-2026-12-12-x-layer-post-quantum-testnet",
    "exchange": "okx",
    "date": "2026-12-12",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2131581366504702280",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX enables native post-quantum signature verification on X Layer testnet",
      "zh": "OKX 在 X Layer 测试网上启用原生后量子签名验证",
      "fr": "OKX active la vérification native de signatures post-quantiques sur le testnet X Layer",
      "pt": "A OKX ativa a verificação nativa de assinaturas pós-quânticas na testnet X Layer",
      "ko": "OKX, X Layer 테스트넷에서 네이티브 양자내성 서명 검증을 활성화",
      "ja": "OKX、X Layerテストネットでネイティブな耐量子署名検証を有効化",
      "ru": "OKX включает нативную проверку постквантовых подписей в тестнете X Layer",
      "fa": "OKX تأیید امضای پساکوانتومی بومی را در تست‌نت X Layer فعال کرد"
    },
    "summary": {
      "en": "OKX said that, with support from ecosystem partners, it has enabled native post-quantum signature verification on X Layer testnet.",
      "zh": "OKX 表示，在生态合作伙伴的支持下，已在 X Layer 测试网上启用原生后量子签名验证。",
      "fr": "OKX a indiqué que, avec le soutien de partenaires de l’écosystème, elle a activé la vérification native de signatures post-quantiques sur le testnet X Layer.",
      "pt": "A OKX disse que, com o apoio de parceiros do ecossistema, ativou a verificação nativa de assinaturas pós-quânticas na testnet X Layer.",
      "ko": "OKX는 생태계 파트너의 지원으로 X Layer 테스트넷에서 네이티브 양자내성 서명 검증을 활성화했다고 밝혔습니다.",
      "ja": "OKXは、エコシステムパートナーの支援を得て、X Layerテストネットでネイティブな耐量子署名検証を有効にしたと述べました。",
      "ru": "OKX сообщила, что при поддержке партнёров экосистемы включила нативную проверку постквантовых подписей в тестнете X Layer.",
      "fa": "OKX گفت با پشتیبانی شرکای اکوسیستم، تأیید امضای پساکوانتومی بومی را در تست‌نت X Layer فعال کرده است."
    }
  },
  {
    "id": "okx-2026-12-12-card-europe-extra-cashback",
    "exchange": "okx",
    "date": "2026-12-12",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2131743386977657296",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX Card in Europe offers an extra 2% cashback, capped at €20",
      "zh": "OKX Card 欧洲用户额外享 2% 返现，上限 20 欧元",
      "fr": "OKX Card en Europe offre 2% de cashback supplémentaire, plafonné à €20",
      "pt": "O OKX Card na Europa oferece mais 2% de cashback, com limite de €20",
      "ko": "유럽 OKX Card, 추가 2% 캐시백, 상한 €20",
      "ja": "欧州のOKX Card、追加2%キャッシュバック、上限€20",
      "ru": "OKX Card в Европе дает дополнительные 2% кэшбэка, с лимитом €20",
      "fa": "OKX Card در اروپا 2% کش‌بک اضافه می‌دهد، با سقف €20"
    },
    "summary": {
      "en": "OKX said OKX Card users in Europe can get an extra 2% cashback on top of regular cashback, capped at €20, spending anywhere Mastercard is accepted with no FX fees abroad.",
      "zh": "OKX 表示，欧洲的 OKX Card 用户可在常规返现基础上额外获得 2% 返现，上限 20 欧元；可在接受 Mastercard 的地方消费，境外消费无外汇手续费。",
      "fr": "OKX a indiqué que les utilisateurs d’OKX Card en Europe peuvent obtenir 2% de cashback supplémentaire en plus du cashback habituel, plafonné à €20, en dépensant partout où Mastercard est acceptée, sans frais de change à l’étranger.",
      "pt": "A OKX disse que os utilizadores do OKX Card na Europa podem obter mais 2% de cashback além do cashback habitual, com limite de €20, gastando em qualquer lugar onde a Mastercard seja aceite, sem taxas de câmbio no estrangeiro.",
      "ko": "OKX는 유럽의 OKX Card 사용자가 일반 캐시백에 더해 추가 2% 캐시백을 받을 수 있으며 상한은 €20이고, Mastercard를 받는 곳이라면 어디서나 쓸 수 있으며 해외 사용 시 환전 수수료가 없다고 밝혔습니다.",
      "ja": "OKXは、欧州のOKX Card利用者が通常のキャッシュバックに加えて追加2%のキャッシュバックを受け取れ、上限は€20で、Mastercardが使える場所ならどこでも使え、海外利用に為替手数料はないと述べました。",
      "ru": "OKX сообщила, что пользователи OKX Card в Европе могут получить дополнительные 2% кэшбэка сверх обычного, с лимитом €20, тратя везде, где принимают Mastercard, без комиссий за обмен валюты за рубежом.",
      "fa": "OKX گفت کاربران OKX Card در اروپا می‌توانند علاوه بر کش‌بک معمول 2% کش‌بک اضافه بگیرند، با سقف €20، و هر جا Mastercard پذیرفته می‌شود خرج کنند، بدون کارمزد تبدیل ارز در خارج."
    }
  },
  {
    "id": "binance-2026-12-11-new-btc-destination-addresses",
    "exchange": "binance",
    "date": "2026-12-11",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2131241689809658141",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance shares two new BTC destination addresses",
      "zh": "币安公布两个新的 BTC 目标地址",
      "fr": "Binance partage deux nouvelles adresses de destination BTC",
      "pt": "A Binance partilha dois novos endereços de destino BTC",
      "ko": "바이낸스, 새 BTC 목적지 주소 2개를 공개",
      "ja": "Binance、新しいBTC送金先アドレスを2つ公開",
      "ru": "Binance публикует два новых адреса назначения BTC",
      "fa": "بایننس دو نشانی مقصد جدید BTC را اعلام کرد"
    },
    "summary": {
      "en": "Binance said the two new BTC destination addresses are bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd and bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r.",
      "zh": "币安表示，两个新的 BTC 目标地址为 bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd 和 bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r。",
      "fr": "Binance a indiqué que les deux nouvelles adresses de destination BTC sont bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd et bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r.",
      "pt": "A Binance disse que os dois novos endereços de destino BTC são bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd e bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r.",
      "ko": "바이낸스는 새 BTC 목적지 주소 2개가 bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd와 bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r라고 밝혔습니다.",
      "ja": "Binanceは、新しいBTC送金先アドレス2つがbc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wdとbc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926rだと述べました。",
      "ru": "Binance сообщила, что два новых адреса назначения BTC — bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd и bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r.",
      "fa": "بایننس گفت دو نشانی مقصد جدید BTC عبارت‌اند از bc1q5kvqgze3ryd78xw0txfluk8qpk4yklfrzag2wd و bc1qa3zz79vvex6qztn3euqldw5xnwgyfjnut4926r."
    }
  },
  {
    "id": "binance-2026-12-11-ai-pro-backtesting",
    "exchange": "binance",
    "date": "2026-12-11",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2131328543929798831",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance AI Pro shows 30-day backtest results for strategies",
      "zh": "币安 AI Pro 可查看策略 30 天回测结果",
      "fr": "Binance AI Pro affiche les résultats de backtest sur 30 jours des stratégies",
      "pt": "O Binance AI Pro mostra resultados de backtest de 30 dias das estratégias",
      "ko": "바이낸스 AI Pro, 전략의 30일 백테스트 결과를 표시",
      "ja": "Binance AI Pro、戦略の30日バックテスト結果を表示",
      "ru": "Binance AI Pro показывает результаты 30-дневного бэктеста стратегий",
      "fa": "Binance AI Pro نتایج بک‌تست 30 روزه استراتژی‌ها را نشان می‌دهد"
    },
    "summary": {
      "en": "Binance said users can view 30-day historical backtest results for all strategies before choosing one with Binance AI Pro.",
      "zh": "币安表示，用户在选择策略前，可通过币安 AI Pro 查看所有策略 30 天的历史回测结果。",
      "fr": "Binance a indiqué que les utilisateurs peuvent consulter les résultats de backtest historique sur 30 jours de toutes les stratégies avant d’en choisir une avec Binance AI Pro.",
      "pt": "A Binance disse que os utilizadores podem ver os resultados de backtest histórico de 30 dias de todas as estratégias antes de escolher uma com o Binance AI Pro.",
      "ko": "바이낸스는 사용자가 바이낸스 AI Pro로 전략을 고르기 전에 모든 전략의 30일 과거 백테스트 결과를 볼 수 있다고 밝혔습니다.",
      "ja": "Binanceは、利用者がBinance AI Proで戦略を選ぶ前に、すべての戦略の30日の過去バックテスト結果を確認できると述べました。",
      "ru": "Binance сообщила, что пользователи могут посмотреть 30-дневные исторические результаты бэктеста всех стратегий, прежде чем выбрать одну в Binance AI Pro.",
      "fa": "بایننس گفت کاربران پیش از انتخاب یک استراتژی با Binance AI Pro می‌توانند نتایج بک‌تست تاریخی 30 روزه همه استراتژی‌ها را ببینند."
    }
  },
  {
    "id": "binance-2026-12-11-post-quantum-security-hub",
    "exchange": "binance",
    "date": "2026-12-11",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2131365549728817482",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance launches its Post-Quantum Security Hub",
      "zh": "币安推出后量子安全中心（Post-Quantum Security Hub）",
      "fr": "Binance lance son Post-Quantum Security Hub",
      "pt": "A Binance lança o Post-Quantum Security Hub",
      "ko": "바이낸스, Post-Quantum Security Hub를 출시",
      "ja": "Binance、Post-Quantum Security Hubを開始",
      "ru": "Binance запускает Post-Quantum Security Hub",
      "fa": "بایننس Post-Quantum Security Hub را راه‌اندازی کرد"
    },
    "summary": {
      "en": "Binance said it has launched its Post-Quantum Security Hub, noting there is no public evidence that today's quantum computers can break the cryptographic signatures used in crypto, but it is preparing for the future.",
      "zh": "币安表示已推出后量子安全中心（Post-Quantum Security Hub），并指出目前没有公开证据表明现有量子计算机能破解加密领域使用的密码学签名，但币安正在为未来做准备。",
      "fr": "Binance a indiqué avoir lancé son Post-Quantum Security Hub, en notant qu’il n’existe aucune preuve publique que les ordinateurs quantiques actuels puissent casser les signatures cryptographiques utilisées dans la crypto, mais qu’elle se prépare pour l’avenir.",
      "pt": "A Binance disse que lançou o Post-Quantum Security Hub, observando que não há evidência pública de que os computadores quânticos de hoje consigam quebrar as assinaturas criptográficas usadas em cripto, mas que se está a preparar para o futuro.",
      "ko": "바이낸스는 Post-Quantum Security Hub를 출시했으며, 오늘날의 양자 컴퓨터가 암호화 분야에서 쓰이는 암호 서명을 깰 수 있다는 공개 증거는 없지만 미래에 대비하고 있다고 밝혔습니다.",
      "ja": "BinanceはPost-Quantum Security Hubを開始したと述べ、今日の量子コンピュータが暗号分野で使われる暗号署名を破れるという公開証拠はないが、将来に備えているとしました。",
      "ru": "Binance сообщила, что запустила Post-Quantum Security Hub, отметив, что нет публичных свидетельств того, что сегодняшние квантовые компьютеры могут взломать криптографические подписи, используемые в крипто, но она готовится к будущему.",
      "fa": "بایننس گفت Post-Quantum Security Hub را راه‌اندازی کرده و اشاره کرد هیچ شواهد عمومی وجود ندارد که رایانه‌های کوانتومی امروز بتوانند امضاهای رمزنگاری مورد استفاده در رمزارز را بشکنند، اما برای آینده آماده می‌شود."
    }
  },
  {
    "id": "binance-2026-12-11-binance-treats-futures",
    "exchange": "binance",
    "date": "2026-12-11",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2131389284296937539",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance Treats offers 100,000 USDC in rewards for Futures tasks",
      "zh": "币安 Treats 活动上线，完成合约任务可瓜分 100,000 USDC",
      "fr": "Binance Treats offre 100,000 USDC de récompenses pour des tâches Futures",
      "pt": "O Binance Treats oferece 100,000 USDC em recompensas por tarefas de Futures",
      "ko": "바이낸스 Treats, 선물 과제로 100,000 USDC 보상",
      "ja": "Binance Treats、先物タスクで100,000 USDCの報酬",
      "ru": "Binance Treats предлагает 100,000 USDC наград за задания Futures",
      "fa": "Binance Treats برای وظایف Futures 100,000 USDC پاداش می‌دهد"
    },
    "summary": {
      "en": "Binance said Binance Treats is live with 100,000 USDC in rewards: users complete Futures tasks to earn a fixed USDC reward for each task, open to returning, new and active futures users, with limited quotas, ending 23 December.",
      "zh": "币安表示，Binance Treats 活动已上线，奖励总额 100,000 USDC：用户完成合约任务即可获得每项任务固定的 USDC 奖励，面向回归、新用户和活跃合约用户，名额有限，12 月 23 日结束。",
      "fr": "Binance a indiqué que Binance Treats est en ligne avec 100,000 USDC de récompenses : les utilisateurs accomplissent des tâches Futures pour gagner une récompense USDC fixe par tâche. L’offre est ouverte aux utilisateurs de futures de retour, nouveaux et actifs, avec des quotas limités, et se termine le 23 décembre.",
      "pt": "A Binance disse que o Binance Treats está no ar com 100,000 USDC em recompensas: os utilizadores completam tarefas de Futures para ganhar uma recompensa fixa em USDC por tarefa. Está aberto a utilizadores de futuros que regressam, novos e ativos, com quotas limitadas, e termina a 23 de dezembro.",
      "ko": "바이낸스는 Binance Treats가 100,000 USDC 보상으로 시작됐다고 밝혔습니다. 사용자는 선물(Futures) 과제를 완료해 과제마다 고정 USDC 보상을 받으며, 복귀·신규·활성 선물 이용자에게 열려 있고 정원은 제한되며 12월 23일에 끝납니다.",
      "ja": "Binanceは、Binance Treatsが100,000 USDCの報酬で開始したと述べました。利用者は先物（Futures）タスクを完了してタスクごとに固定のUSDC報酬を得られ、復帰・新規・アクティブな先物利用者を対象とし、枠は限られ、12月23日に終了します。",
      "ru": "Binance сообщила, что Binance Treats запущена с наградами на 100,000 USDC: пользователи выполняют задания Futures и получают фиксированную награду в USDC за каждое задание. Акция открыта возвращающимся, новым и активным пользователям фьючерсов, квоты ограничены, окончание 23 декабря.",
      "fa": "بایننس گفت Binance Treats با 100,000 USDC پاداش زنده است: کاربران وظایف Futures را کامل می‌کنند تا برای هر وظیفه پاداش ثابت USDC بگیرند. برای کاربران بازگشتی، جدید و فعال فیوچرز باز است، سهمیه محدود دارد و 23 دسامبر پایان می‌یابد."
    }
  },
  {
    "id": "okx-2026-12-11-bitcoin-post-quantum-infrastructure",
    "exchange": "okx",
    "date": "2026-12-11",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2131252642064286045",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX prepares custody, wallet, deposit and withdrawal infrastructure for Bitcoin's post-quantum upgrade",
      "zh": "OKX 为比特币后量子升级准备托管、钱包、充值和提现基础设施",
      "fr": "OKX prépare l’infrastructure de conservation, de wallet, de dépôt et de retrait pour la mise à niveau post-quantique de Bitcoin",
      "pt": "A OKX prepara a infraestrutura de custódia, carteira, depósito e levantamento para a atualização pós-quântica do Bitcoin",
      "ko": "OKX, Bitcoin의 양자내성 업그레이드를 위해 수탁·월렛·입출금 인프라를 준비",
      "ja": "OKX、Bitcoinの耐量子アップグレードに向けカストディ、ウォレット、入出金インフラを準備",
      "ru": "OKX готовит инфраструктуру хранения, кошельков, депозитов и выводов к постквантовому обновлению Bitcoin",
      "fa": "OKX زیرساخت حضانت، کیف پول، واریز و برداشت را برای ارتقای پساکوانتومی Bitcoin آماده می‌کند"
    },
    "summary": {
      "en": "OKX said it is actively preparing its custody, wallet, deposit and withdrawal infrastructure for Bitcoin's post-quantum upgrade, collaborating with industry leaders on engineering support, and that no action is required from customers right now.",
      "zh": "OKX 表示，正在积极为比特币的后量子升级准备托管、钱包、充值和提现基础设施，并与行业领先者合作提供工程支持；目前用户无需采取任何操作。",
      "fr": "OKX a indiqué qu’elle prépare activement son infrastructure de conservation, de wallet, de dépôt et de retrait pour la mise à niveau post-quantique de Bitcoin, en collaborant avec des leaders du secteur sur le soutien technique, et qu’aucune action n’est requise des clients pour le moment.",
      "pt": "A OKX disse que está a preparar ativamente a sua infraestrutura de custódia, carteira, depósito e levantamento para a atualização pós-quântica do Bitcoin, colaborando com líderes do setor no apoio de engenharia, e que neste momento não é necessária qualquer ação dos clientes.",
      "ko": "OKX는 Bitcoin의 양자내성 업그레이드를 위해 수탁, 월렛, 입금, 출금 인프라를 적극 준비하고 있으며, 엔지니어링 지원을 위해 업계 선도 주체와 협력하고, 현재 고객이 취할 조치는 없다고 밝혔습니다.",
      "ja": "OKXは、Bitcoinの耐量子アップグレードに向けてカストディ、ウォレット、入金、出金のインフラを積極的に準備し、エンジニアリング支援について業界のリーダーと協力しており、現時点で顧客の対応は不要だと述べました。",
      "ru": "OKX сообщила, что активно готовит инфраструктуру хранения, кошельков, депозитов и выводов к постквантовому обновлению Bitcoin, сотрудничает с лидерами отрасли по инженерной поддержке и что от клиентов сейчас не требуется никаких действий.",
      "fa": "OKX گفت فعالانه زیرساخت حضانت، کیف پول، واریز و برداشت خود را برای ارتقای پساکوانتومی Bitcoin آماده می‌کند، در پشتیبانی مهندسی با رهبران صنعت همکاری دارد و در حال حاضر اقدامی از مشتریان لازم نیست."
    }
  },
  {
    "id": "okx-2026-12-11-simple-earn-tokenized-equities",
    "exchange": "okx",
    "date": "2026-12-11",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2131316825929797897",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX Simple Earn supports hourly rewards on 8 tokenized stocks and ETFs",
      "zh": "OKX 简单赚币支持 8 种代币化股票和 ETF，按小时发放收益",
      "fr": "OKX Simple Earn prend en charge des récompenses horaires sur 8 actions et ETF tokenisés",
      "pt": "O OKX Simple Earn suporta recompensas horárias em 8 ações e ETF tokenizados",
      "ko": "OKX Simple Earn, 토큰화 주식과 ETF 8종에 시간당 보상",
      "ja": "OKX Simple Earn、トークン化株式とETF 8種で時間ごとの報酬に対応",
      "ru": "OKX Simple Earn поддерживает почасовые награды по 8 токенизированным акциям и ETF",
      "fa": "OKX Simple Earn پاداش ساعتی روی 8 سهام و ETF توکنیزه‌شده را پشتیبانی می‌کند"
    },
    "summary": {
      "en": "OKX said holders of tokenized stocks or ETFs on OKX can earn hourly rewards on them, with Simple Earn supporting 8 tokenized equities and ETFs.",
      "zh": "OKX 表示，在 OKX 持有代币化股票或 ETF 的用户可获得按小时发放的收益，简单赚币支持 8 种代币化股票和 ETF。",
      "fr": "OKX a indiqué que les détenteurs d’actions ou d’ETF tokenisés sur OKX peuvent percevoir des récompenses horaires sur ces actifs, Simple Earn prenant en charge 8 actions et ETF tokenisés.",
      "pt": "A OKX disse que quem detém ações ou ETF tokenizados na OKX pode receber recompensas horárias sobre eles, e o Simple Earn suporta 8 ações e ETF tokenizados.",
      "ko": "OKX는 OKX에서 토큰화 주식이나 ETF를 보유한 사용자가 시간당 보상을 받을 수 있으며, Simple Earn이 토큰화 주식과 ETF 8종을 지원한다고 밝혔습니다.",
      "ja": "OKXは、OKXでトークン化株式またはETFを保有する人がそれらで時間ごとの報酬を得られ、Simple Earnがトークン化株式とETF 8種に対応すると述べました。",
      "ru": "OKX сообщила, что держатели токенизированных акций или ETF на OKX могут получать по ним почасовые награды, а Simple Earn поддерживает 8 токенизированных акций и ETF.",
      "fa": "OKX گفت دارندگان سهام یا ETF توکنیزه‌شده در OKX می‌توانند روی آن‌ها پاداش ساعتی بگیرند و Simple Earn از 8 سهام و ETF توکنیزه‌شده پشتیبانی می‌کند."
    }
  },
  {
    "id": "binance-2026-12-10-3era-rwa-mou",
    "exchange": "binance",
    "date": "2026-12-10",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2130712328752492830",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance and 3ERA sign MoU to explore tokenising real-world assets",
      "zh": "币安与 3ERA 签署谅解备忘录，探索现实世界资产代币化",
      "fr": "Binance et 3ERA signent un MoU pour explorer la tokenisation d’actifs du monde réel",
      "pt": "A Binance e a 3ERA assinam um MoU para explorar a tokenização de ativos do mundo real",
      "ko": "바이낸스와 3ERA, 실물자산 토큰화 탐색을 위한 MoU 체결",
      "ja": "Binanceと3ERA、実世界資産のトークン化を探るMoUに署名",
      "ru": "Binance и 3ERA подписали MoU об изучении токенизации реальных активов",
      "fa": "بایننس و 3ERA برای بررسی توکنیزه کردن دارایی‌های دنیای واقعی MoU امضا کردند"
    },
    "summary": {
      "en": "Binance said it and 3ERA signed a non-binding MoU at Abu Dhabi Finance Week to explore tokenising real-world assets, starting in ADGM and selected Central Asian markets.",
      "zh": "币安表示，在阿布扎比金融周期间与 3ERA 签署了不具约束力的谅解备忘录，探索现实世界资产代币化，首先从 ADGM 和部分中亚市场开始。",
      "fr": "Binance a indiqué qu’elle et 3ERA ont signé un MoU non contraignant lors de l’Abu Dhabi Finance Week afin d’explorer la tokenisation d’actifs du monde réel, en commençant par l’ADGM et certains marchés d’Asie centrale.",
      "pt": "A Binance disse que ela e a 3ERA assinaram um MoU não vinculativo na Abu Dhabi Finance Week para explorar a tokenização de ativos do mundo real, começando no ADGM e em mercados selecionados da Ásia Central.",
      "ko": "바이낸스는 Abu Dhabi Finance Week에서 3ERA와 구속력 없는 MoU를 체결해 실물자산 토큰화를 탐색하며, ADGM과 일부 중앙아시아 시장에서 시작한다고 밝혔습니다.",
      "ja": "Binanceは、Abu Dhabi Finance Weekで3ERAと拘束力のないMoUを結び、実世界資産のトークン化を探ると述べ、ADGMと一部の中央アジア市場から始めるとしています。",
      "ru": "Binance сообщила, что она и 3ERA подписали необязывающий MoU на Abu Dhabi Finance Week, чтобы изучать токенизацию реальных активов, начиная с ADGM и отдельных рынков Центральной Азии.",
      "fa": "بایننس گفت در Abu Dhabi Finance Week با 3ERA یک MoU غیرالزام‌آور امضا کرده تا توکنیزه کردن دارایی‌های دنیای واقعی را بررسی کند، و کار را از ADGM و بازارهای منتخب آسیای مرکزی آغاز می‌کند."
    }
  },
  {
    "id": "binance-2026-12-10-resume-predict-listing",
    "exchange": "binance",
    "date": "2026-12-10",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2130950681452519553",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance will resume the listing of Predict (PREDICT)",
      "zh": "币安将恢复 Predict（PREDICT）上线",
      "fr": "Binance reprendra la cotation de Predict (PREDICT)",
      "pt": "A Binance vai retomar a listagem de Predict (PREDICT)",
      "ko": "바이낸스, Predict(PREDICT) 상장을 재개",
      "ja": "Binance、Predict（PREDICT）の上場を再開",
      "ru": "Binance возобновит листинг Predict (PREDICT)",
      "fa": "بایننس فهرست Predict (PREDICT) را از سر می‌گیرد"
    },
    "summary": {
      "en": "Binance announced it will resume the listing of Predict (PREDICT).",
      "zh": "币安宣布将恢复 Predict（PREDICT）的上线。",
      "fr": "Binance a annoncé qu’elle reprendra la cotation de Predict (PREDICT).",
      "pt": "A Binance anunciou que vai retomar a listagem de Predict (PREDICT).",
      "ko": "바이낸스는 Predict(PREDICT) 상장을 재개한다고 발표했습니다.",
      "ja": "Binanceは、Predict（PREDICT）の上場を再開すると発表しました。",
      "ru": "Binance объявила, что возобновит листинг Predict (PREDICT).",
      "fa": "بایننس اعلام کرد فهرست Predict (PREDICT) را از سر می‌گیرد."
    }
  },
  {
    "id": "binance-2026-12-10-spot-tournament-season-16",
    "exchange": "binance",
    "date": "2026-12-10",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2130976456784466081",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance Spot Trading Tournament Season 16 offers up to 400 BNB in prizes",
      "zh": "币安现货交易大赛第 16 季开启，奖池最高 400 BNB",
      "fr": "La saison 16 du Spot Trading Tournament de Binance offre jusqu’à 400 BNB de prix",
      "pt": "A temporada 16 do Spot Trading Tournament da Binance oferece até 400 BNB em prémios",
      "ko": "바이낸스 현물 거래 토너먼트 시즌 16, 최고 400 BNB 상금",
      "ja": "Binance現物トレーディングトーナメントシーズン16、賞金は最大400 BNB",
      "ru": "Сезон 16 турнира Binance Spot Trading Tournament предлагает до 400 BNB призов",
      "fa": "فصل 16 تورنمنت معاملات اسپات بایننس تا 400 BNB جایزه دارد"
    },
    "summary": {
      "en": "Binance said Spot Trading Tournament Season 16 is live, with traders sharing a total prize pool of up to 400 BNB in token vouchers.",
      "zh": "币安表示，现货交易大赛第 16 季已开启，参赛者可瓜分最高 400 BNB 代币券的总奖池。",
      "fr": "Binance a indiqué que la saison 16 du Spot Trading Tournament est en ligne, les traders se partageant une cagnotte totale pouvant atteindre 400 BNB en bons de tokens.",
      "pt": "A Binance disse que a temporada 16 do Spot Trading Tournament está no ar, e os traders partilham um prémio total de até 400 BNB em vales de tokens.",
      "ko": "바이낸스는 현물 거래 토너먼트 시즌 16이 시작됐으며, 참가자가 토큰 바우처로 총 최고 400 BNB의 상금을 나눈다고 밝혔습니다.",
      "ja": "Binanceは、Spot Trading Tournamentシーズン16が開始し、参加者がトークンバウチャーで総額最大400 BNBの賞金を分け合うと述べました。",
      "ru": "Binance сообщила, что сезон 16 Spot Trading Tournament стартовал, и трейдеры делят общий призовой фонд до 400 BNB в токен-ваучерах.",
      "fa": "بایننس گفت فصل 16 Spot Trading Tournament زنده است و معامله‌گران مجموع جایزه‌ای تا 400 BNB در ووچر توکن را تقسیم می‌کنند."
    }
  },
  {
    "id": "binance-2026-12-10-hot-wallet-fund-transfer",
    "exchange": "binance",
    "date": "2026-12-10",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2130991668203598177",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance moves funds from a previously impacted hot wallet to new wallets",
      "zh": "币安将此前受影响热钱包中的资金转移至新钱包",
      "fr": "Binance transfère des fonds d’un hot wallet précédemment affecté vers de nouveaux wallets",
      "pt": "A Binance transfere fundos de uma hot wallet anteriormente afetada para novas wallets",
      "ko": "바이낸스, 이전에 영향을 받은 핫월렛의 자금을 새 월렛으로 이전",
      "ja": "Binance、以前影響を受けたホットウォレットから新ウォレットへ資金を移動",
      "ru": "Binance переводит средства с ранее затронутого горячего кошелька на новые кошельки",
      "fa": "بایننس وجوه را از یک کیف پول داغِ پیش‌تر آسیب‌دیده به کیف‌های جدید منتقل می‌کند"
    },
    "summary": {
      "en": "Binance said that, as part of its post-incident operational management and restoration, it is transferring funds from a previously impacted hot wallet to its new wallets, and that these transfers were intentionally not carried out earlier to maintain a full shutdown of the relevant hot wallet.",
      "zh": "币安表示，作为事件后运营管理和恢复工作的一部分，正在将此前受影响的热钱包中的资金转移至新钱包；此前有意推迟这些转移，是为了保持相关热钱包的完全关闭状态。",
      "fr": "Binance a indiqué que, dans le cadre de la gestion opérationnelle et de la remise en état après l’incident, elle transfère des fonds d’un hot wallet précédemment affecté vers ses nouveaux wallets, et que ces transferts n’avaient volontairement pas été effectués plus tôt afin de maintenir un arrêt complet du hot wallet concerné.",
      "pt": "A Binance disse que, no âmbito da gestão operacional e da recuperação após o incidente, está a transferir fundos de uma hot wallet anteriormente afetada para as suas novas wallets, e que estas transferências não foram feitas antes de propósito, para manter um encerramento total da hot wallet em causa.",
      "ko": "바이낸스는 사고 이후 운영 관리와 복구의 일환으로, 이전에 영향을 받은 핫월렛의 자금을 새 월렛으로 옮기고 있다고 밝혔습니다. 해당 핫월렛의 완전한 종료 상태를 유지하기 위해 이 이전을 의도적으로 더 일찍 하지 않았다고 했습니다.",
      "ja": "Binanceは、事後の運用管理と復旧の一環として、以前影響を受けたホットウォレットから新しいウォレットへ資金を移していると述べました。関係するホットウォレットの完全な停止を保つため、これらの移転は意図的にそれ以前には行わなかったとしています。",
      "ru": "Binance сообщила, что в рамках операционного управления и восстановления после инцидента переводит средства с ранее затронутого горячего кошелька на новые кошельки, и что эти переводы намеренно не проводились раньше, чтобы сохранить полное отключение соответствующего горячего кошелька.",
      "fa": "بایننس گفت به‌عنوان بخشی از مدیریت عملیاتی و بازیابی پس از حادثه، وجوه را از یک کیف پول داغِ پیش‌تر آسیب‌دیده به کیف‌های جدید خود منتقل می‌کند، و این انتقال‌ها عمداً زودتر انجام نشد تا خاموشی کامل کیف پول داغ مربوط حفظ شود."
    }
  },
  {
    "id": "okx-2026-12-10-blockchain-association-post-quantum",
    "exchange": "okx",
    "date": "2026-12-10",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2130754433818501618",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX joins Blockchain Association and 80+ peers on post-quantum security",
      "zh": "OKX 与区块链协会及 80 多家同行共同推进后量子安全",
      "fr": "OKX rejoint la Blockchain Association et 80+ pairs sur la sécurité post-quantique",
      "pt": "A OKX junta-se à Blockchain Association e a 80+ pares na segurança pós-quântica",
      "ko": "OKX, Blockchain Association 및 80+ 업계 동료와 양자내성 보안에 참여",
      "ja": "OKX、Blockchain Associationと80+の同業者とともに耐量子セキュリティへ",
      "ru": "OKX присоединяется к Blockchain Association и 80+ коллегам по отрасли в постквантовой безопасности",
      "fa": "OKX به Blockchain Association و 80+ همتای صنعت در امنیت پساکوانتومی می‌پیوندد"
    },
    "summary": {
      "en": "OKX said it signed on with the Blockchain Association and 80+ industry peers to build post-quantum security into the products and infrastructure it operates.",
      "zh": "OKX 表示，已与区块链协会（Blockchain Association）及 80 多家行业同行共同签署，将后量子安全融入其运营的产品和基础设施。",
      "fr": "OKX a indiqué s’être engagée avec la Blockchain Association et 80+ pairs du secteur pour intégrer la sécurité post-quantique aux produits et à l’infrastructure qu’elle exploite.",
      "pt": "A OKX disse que se associou à Blockchain Association e a 80+ pares do setor para incorporar segurança pós-quântica nos produtos e na infraestrutura que opera.",
      "ko": "OKX는 Blockchain Association 및 80+ 업계 동료와 함께, 운영하는 제품과 인프라에 양자내성 보안을 구축하기로 서명했다고 밝혔습니다.",
      "ja": "OKXは、Blockchain Associationおよび80+の業界の同業者とともに署名し、自らが運営する製品とインフラに耐量子セキュリティを組み込むと述べました。",
      "ru": "OKX сообщила, что подписалась вместе с Blockchain Association и 80+ коллегами по отрасли, чтобы встроить постквантовую безопасность в продукты и инфраструктуру, которыми она управляет.",
      "fa": "OKX گفت همراه با Blockchain Association و 80+ همتای صنعت امضا کرده تا امنیت پساکوانتومی را در محصولات و زیرساختی که اداره می‌کند بسازد."
    }
  },
  {
    "id": "okx-2026-12-10-solana-post-quantum-working-group",
    "exchange": "okx",
    "date": "2026-12-10",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2130899544632332527",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX joins Solana's Post-Quantum Working Group",
      "zh": "OKX 加入 Solana 后量子工作组",
      "fr": "OKX rejoint le Post-Quantum Working Group de Solana",
      "pt": "A OKX junta-se ao Post-Quantum Working Group da Solana",
      "ko": "OKX, Solana의 Post-Quantum Working Group에 합류",
      "ja": "OKX、SolanaのPost-Quantum Working Groupに参加",
      "ru": "OKX присоединяется к Post-Quantum Working Group Solana",
      "fa": "OKX به Post-Quantum Working Group متعلق به Solana پیوست"
    },
    "summary": {
      "en": "OKX said it has joined Solana's Post-Quantum Working Group and will work with blockchain communities to accelerate the transition to post-quantum security.",
      "zh": "OKX 表示已加入 Solana 的后量子工作组，将与各区块链社区合作，加快向后量子安全过渡。",
      "fr": "OKX a indiqué avoir rejoint le Post-Quantum Working Group de Solana et travailler avec les communautés blockchain pour accélérer la transition vers la sécurité post-quantique.",
      "pt": "A OKX disse que se juntou ao Post-Quantum Working Group da Solana e vai trabalhar com as comunidades de blockchain para acelerar a transição para a segurança pós-quântica.",
      "ko": "OKX는 Solana의 Post-Quantum Working Group에 합류했으며, 블록체인 커뮤니티와 협력해 양자내성 보안으로의 전환을 앞당기겠다고 밝혔습니다.",
      "ja": "OKXは、SolanaのPost-Quantum Working Groupに参加し、ブロックチェーンコミュニティと協力して耐量子セキュリティへの移行を加速すると述べました。",
      "ru": "OKX сообщила, что присоединилась к Post-Quantum Working Group Solana и будет работать с блокчейн-сообществами, чтобы ускорить переход к постквантовой безопасности.",
      "fa": "OKX گفت به Post-Quantum Working Group متعلق به Solana پیوسته و با جوامع بلاکچین همکاری خواهد کرد تا گذار به امنیت پساکوانتومی را شتاب دهد."
    }
  },
  {
    "id": "okx-2026-12-10-onchain-perps-spot-app",
    "exchange": "okx",
    "date": "2026-12-10",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2130996038596989154",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX launches Onchain Perps and Spot in the OKX app",
      "zh": "OKX App 上线链上永续合约和链上现货交易",
      "fr": "OKX lance Onchain Perps et Spot dans l’application OKX",
      "pt": "A OKX lança Onchain Perps e Spot na aplicação OKX",
      "ko": "OKX, OKX 앱에서 Onchain Perps와 Spot을 출시",
      "ja": "OKX、OKXアプリでOnchain PerpsとSpotを開始",
      "ru": "OKX запускает Onchain Perps и Spot в приложении OKX",
      "fa": "OKX در اپ OKX، Onchain Perps و Spot را راه‌اندازی کرد"
    },
    "summary": {
      "en": "OKX said users can trade Onchain Perps and Spot in the OKX app: fund an Onchain Account, explore available markets and manage orders in one trading flow, subject to eligibility.",
      "zh": "OKX 表示，用户可在 OKX App 中进行链上永续合约和链上现货交易：为链上账户充值、浏览可用市场，并在同一交易流程中管理订单，具体以资格要求为准。",
      "fr": "OKX a indiqué que les utilisateurs peuvent négocier Onchain Perps et Spot dans l’application OKX : approvisionner un Onchain Account, explorer les marchés disponibles et gérer les ordres dans un seul flux de trading, sous réserve d’éligibilité.",
      "pt": "A OKX disse que os utilizadores podem negociar Onchain Perps e Spot na aplicação OKX: financiar uma Onchain Account, explorar os mercados disponíveis e gerir ordens num único fluxo de negociação, sujeito a elegibilidade.",
      "ko": "OKX는 사용자가 OKX 앱에서 Onchain Perps와 Spot을 거래할 수 있다고 밝혔습니다. Onchain Account에 자금을 넣고, 이용 가능한 시장을 살펴보고, 하나의 거래 흐름에서 주문을 관리하며, 자격 요건이 적용됩니다.",
      "ja": "OKXは、利用者がOKXアプリでOnchain PerpsとSpotを取引できると述べました。Onchain Accountに入金し、利用可能な市場を探し、一つの取引フローで注文を管理でき、資格要件の対象です。",
      "ru": "OKX сообщила, что пользователи могут торговать Onchain Perps и Spot в приложении OKX: пополнить Onchain Account, изучить доступные рынки и управлять ордерами в одном торговом потоке, при наличии права участия.",
      "fa": "OKX گفت کاربران می‌توانند در اپ OKX، Onchain Perps و Spot معامله کنند: یک Onchain Account را شارژ کنند، بازارهای موجود را ببینند و سفارش‌ها را در یک جریان معامله مدیریت کنند، مشروط به واجد شرایط بودن."
    }
  },
  {
    "id": "backpack-2026-12-09-blockchain-architecture-cftc",
    "exchange": "backpack",
    "date": "2026-12-09",
    "category": "regulatory",
    "sourceUrl": "https://x.com/Backpack/status/2130665079175786679",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Backpack highlights its blockchain architecture and CFTC approvals",
      "zh": "Backpack 介绍其自研区块链架构及 CFTC 批准的意义",
      "fr": "Backpack présente son architecture blockchain et les agréments de la CFTC",
      "pt": "A Backpack destaca a sua arquitetura de blockchain e as aprovações da CFTC",
      "ko": "Backpack, 자체 블록체인 구조와 CFTC 승인을 소개",
      "ja": "Backpack、独自ブロックチェーン設計とCFTCの承認を紹介",
      "ru": "Backpack рассказывает о своей блокчейн-архитектуре и одобрениях CFTC",
      "fa": "Backpack معماری بلاکچین و تأییدهای CFTC خود را برجسته کرد"
    },
    "summary": {
      "en": "Backpack said it is pioneering the shift to blockchain-based financial markets, with its proprietary blockchain architecture underpinning exchange, custody, clearing and settlement, and shared CFTC Chairman Michael Selig's comments on Backpack alongside a closer look at its CFTC approvals.",
      "zh": "Backpack 表示正在推动金融市场向基于区块链的市场转变，其自研区块链架构支撑交易、托管、清算和结算，并分享了 CFTC 主席 Michael Selig 对 Backpack 的评价，以及对其 CFTC 批准意义的进一步解读。",
      "fr": "Backpack a indiqué qu’elle ouvre la voie au passage vers des marchés financiers fondés sur la blockchain, son architecture blockchain propriétaire soutenant la négociation, la conservation, la compensation et le règlement, et a partagé les commentaires du président de la CFTC, Michael Selig, sur Backpack, ainsi qu’un examen plus approfondi de ses agréments CFTC.",
      "pt": "A Backpack informou que está a abrir caminho para a transição para mercados financeiros baseados em blockchain, com a sua arquitetura de blockchain própria a sustentar negociação, custódia, compensação e liquidação, e partilhou os comentários do presidente da CFTC, Michael Selig, sobre a Backpack, juntamente com um olhar mais atento às suas aprovações da CFTC.",
      "ko": "Backpack은 블록체인 기반 금융 시장으로의 전환을 이끌고 있으며, 자체 블록체인 구조가 거래, 수탁, 청산, 결제를 뒷받침한다고 밝혔습니다. 또한 CFTC 의장 Michael Selig의 Backpack에 대한 언급과 CFTC 승인의 의미를 더 자세히 전했습니다.",
      "ja": "Backpackは、ブロックチェーンを基盤とする金融市場への移行を先導しており、独自のブロックチェーン設計が取引、カストディ、清算、決済を支えていると述べました。また、CFTC委員長Michael SeligのBackpackに関するコメントと、CFTC承認の意味をより詳しく共有しました。",
      "ru": "Backpack сообщила, что прокладывает переход к финансовым рынкам на блокчейне: её собственная блокчейн-архитектура обеспечивает торговлю, хранение, клиринг и расчёты. Она также поделилась комментариями председателя CFTC Michael Selig о Backpack и подробнее рассказала о значении своих одобрений CFTC.",
      "fa": "Backpack اعلام کرد پیشگام گذار به بازارهای مالی مبتنی بر بلاکچین است و معماری بلاکچین اختصاصی‌اش معامله، حضانت، پایاپای و تسویه را پشتیبانی می‌کند، و نظرات رئیس CFTC، Michael Selig، درباره Backpack را همراه با نگاهی دقیق‌تر به تأییدهای CFTC خود به اشتراک گذاشت."
    }
  },
  {
    "id": "binance-2026-12-09-list-xiaomib-zhongjib",
    "exchange": "binance",
    "date": "2026-12-09",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2130531693031489769",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance lists Xiaomi and Zhongji bStocks (XIAOMIB/USDT, ZHONGJIB/USDT)",
      "zh": "币安上线小米和中际 bStocks（XIAOMIB/USDT、ZHONGJIB/USDT）",
      "fr": "Binance liste les bStocks Xiaomi et Zhongji (XIAOMIB/USDT, ZHONGJIB/USDT)",
      "pt": "A Binance lista os bStocks Xiaomi e Zhongji (XIAOMIB/USDT, ZHONGJIB/USDT)",
      "ko": "바이낸스, Xiaomi와 Zhongji bStocks 상장 (XIAOMIB/USDT, ZHONGJIB/USDT)",
      "ja": "Binance、XiaomiとZhongjiのbStocksを上場（XIAOMIB/USDT、ZHONGJIB/USDT）",
      "ru": "Binance добавляет bStocks Xiaomi и Zhongji (XIAOMIB/USDT, ZHONGJIB/USDT)",
      "fa": "بایننس bStockهای Xiaomi و Zhongji را فهرست کرد (XIAOMIB/USDT، ZHONGJIB/USDT)"
    },
    "summary": {
      "en": "Binance announced new bStocks listings XIAOMIB/USDT and ZHONGJIB/USDT, with 24/7 access and 1:1 free, instant exchange for actual stocks.",
      "zh": "币安宣布上线新的 bStocks 交易对 XIAOMIB/USDT 和 ZHONGJIB/USDT，支持 7×24 小时交易，并可 1:1 免费即时兑换为实际股票。",
      "fr": "Binance a annoncé les nouvelles cotations bStocks XIAOMIB/USDT et ZHONGJIB/USDT, avec un accès 24/7 et un échange 1:1 gratuit et instantané contre les actions réelles.",
      "pt": "A Binance anunciou as novas listagens bStocks XIAOMIB/USDT e ZHONGJIB/USDT, com acesso 24/7 e troca 1:1 gratuita e instantânea pelas ações reais.",
      "ko": "바이낸스는 새 bStocks 상장 XIAOMIB/USDT와 ZHONGJIB/USDT를 발표했으며, 24/7 접근과 실제 주식으로의 1:1 무료 즉시 교환이 가능하다고 밝혔습니다.",
      "ja": "Binanceは、新しいbStocks上場XIAOMIB/USDTとZHONGJIB/USDTを発表し、24/7のアクセスと実株への1:1無料即時交換に対応すると述べました。",
      "ru": "Binance объявила о новых листингах bStocks XIAOMIB/USDT и ZHONGJIB/USDT с доступом 24/7 и бесплатным мгновенным обменом 1:1 на реальные акции.",
      "fa": "بایننس فهرست‌های جدید bStocks یعنی XIAOMIB/USDT و ZHONGJIB/USDT را اعلام کرد، با دسترسی 24/7 و تبدیل رایگان و فوری 1:1 به سهام واقعی."
    }
  },
  {
    "id": "binance-2026-12-09-list-costb",
    "exchange": "binance",
    "date": "2026-12-09",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2130664287886594539",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance lists Costco bStock (COSTB/USDT)",
      "zh": "币安上线 Costco bStock（COSTB/USDT）",
      "fr": "Binance liste le bStock Costco (COSTB/USDT)",
      "pt": "A Binance lista o bStock da Costco (COSTB/USDT)",
      "ko": "바이낸스, Costco bStock 상장 (COSTB/USDT)",
      "ja": "Binance、CostcoのbStockを上場（COSTB/USDT）",
      "ru": "Binance добавляет bStock Costco (COSTB/USDT)",
      "fa": "بایننس bStock Costco را فهرست کرد (COSTB/USDT)"
    },
    "summary": {
      "en": "Binance announced the new bStocks listing COSTB/USDT, with 24/7 access and 1:1 free, instant exchange for actual stocks.",
      "zh": "币安宣布上线新的 bStocks 交易对 COSTB/USDT，支持 7×24 小时交易，并可 1:1 免费即时兑换为实际股票。",
      "fr": "Binance a annoncé la nouvelle cotation bStocks COSTB/USDT, avec un accès 24/7 et un échange 1:1 gratuit et instantané contre les actions réelles.",
      "pt": "A Binance anunciou a nova listagem bStocks COSTB/USDT, com acesso 24/7 e troca 1:1 gratuita e instantânea pelas ações reais.",
      "ko": "바이낸스는 새 bStocks 상장 COSTB/USDT를 발표했으며, 24/7 접근과 실제 주식으로의 1:1 무료 즉시 교환이 가능하다고 밝혔습니다.",
      "ja": "Binanceは、新しいbStocks上場COSTB/USDTを発表し、24/7のアクセスと実株への1:1無料即時交換に対応すると述べました。",
      "ru": "Binance объявила о новом листинге bStocks COSTB/USDT с доступом 24/7 и бесплатным мгновенным обменом 1:1 на реальные акции.",
      "fa": "بایننس فهرست جدید bStocks یعنی COSTB/USDT را اعلام کرد، با دسترسی 24/7 و تبدیل رایگان و فوری 1:1 به سهام واقعی."
    }
  },
  {
    "id": "okx-2026-12-09-list-strn",
    "exchange": "okx",
    "date": "2026-12-09",
    "category": "listing",
    "sourceUrl": "https://x.com/okx/status/2130634062247473178",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX lists STRN in its global spot markets",
      "zh": "OKX 全球现货市场正式上线 STRN",
      "fr": "OKX cote STRN sur ses marchés spot mondiaux",
      "pt": "A OKX lista STRN nos seus mercados spot globais",
      "ko": "OKX, 글로벌 현물 시장에 STRN 상장",
      "ja": "OKX、グローバル現物市場にSTRNを上場",
      "ru": "OKX добавляет STRN на глобальные спотовые рынки",
      "fa": "OKX در بازارهای اسپات جهانی خود STRN را فهرست کرد"
    },
    "summary": {
      "en": "OKX said $STRN is live in its global spot markets; Saturn turns Strategy's STRC preferred stock into a dollar stablecoin, yield vault and fixed-rate derivatives. OKX also pointed to a 1.8M STRN Trade & Earn event.",
      "zh": "OKX 表示，$STRN 已在其全球现货市场上线；Saturn 将 Strategy 的 STRC 优先股转化为美元稳定币、收益金库和固定利率衍生品。OKX 同时提到 180 万 STRN 的 Trade & Earn 活动。",
      "fr": "OKX a indiqué que $STRN est disponible sur ses marchés spot mondiaux ; Saturn transforme l’action préférentielle STRC de Strategy en stablecoin en dollars, coffre de rendement et dérivés à taux fixe. OKX a aussi indiqué un événement Trade & Earn de 1.8M STRN.",
      "pt": "A OKX disse que $STRN está no ar nos seus mercados spot globais; a Saturn transforma a ação preferencial STRC da Strategy numa stablecoin em dólares, num cofre de rendimento e em derivados de taxa fixa. A OKX também apontou um evento Trade & Earn de 1.8M STRN.",
      "ko": "OKX는 $STRN이 글로벌 현물 시장에 상장됐다고 밝혔습니다. Saturn은 Strategy의 STRC 우선주를 달러 스테이블코인, 수익 금고, 고정금리 파생상품으로 바꿉니다. OKX는 1.8M STRN Trade & Earn 이벤트도 안내했습니다.",
      "ja": "OKXは、$STRNがグローバル現物市場で取引開始になったと述べました。SaturnはStrategyのSTRC優先株をドル建てステーブルコイン、利回りボールト、固定金利デリバティブに変えます。OKXは1.8M STRNのTrade & Earnイベントにも言及しました。",
      "ru": "OKX сообщила, что $STRN доступен на её глобальных спотовых рынках; Saturn превращает привилегированные акции STRC компании Strategy в долларовый стейблкоин, доходное хранилище и деривативы с фиксированной ставкой. OKX также указала на событие Trade & Earn на 1.8M STRN.",
      "fa": "OKX گفت $STRN در بازارهای اسپات جهانی‌اش فعال است؛ Saturn سهام ممتاز STRC متعلق به Strategy را به استیبل‌کوین دلاری، صندوق بازده و مشتقات با نرخ ثابت تبدیل می‌کند. OKX همچنین به رویداد Trade & Earn با 1.8M STRN اشاره کرد."
    }
  },
  {
    "id": "okx-2026-12-09-x-drops-saturn-europe",
    "exchange": "okx",
    "date": "2026-12-09",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2130685411898851664",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "OKX Europe X Drops Club offers a share of 2M STRN through 14 December",
      "zh": "OKX 欧洲 X Drops Club 上线，交易可瓜分 200 万 STRN，截止 12 月 14 日",
      "fr": "Le X Drops Club d’OKX Europe offre une part de 2M STRN jusqu’au 14 décembre",
      "pt": "O X Drops Club da OKX Europa oferece uma parte de 2M STRN até 14 de dezembro",
      "ko": "OKX 유럽 X Drops Club, 12월 14일까지 2M STRN 분배",
      "ja": "OKXヨーロッパのX Drops Club、12月14日まで2M STRNを分配",
      "ru": "X Drops Club OKX в Европе предлагает долю из 2M STRN до 14 декабря",
      "fa": "X Drops Club اروپای OKX تا 14 دسامبر سهمی از 2M STRN ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said a new X Drops Club with Saturn landed in Europe: trade DOGE, LINK, HBAR, PEPE, TAO, SUI, ZRO, OKB, STRK or $STRN for a share of 2M $STRN, with STRN trades counting 3×, before 14 December.",
      "zh": "OKX 表示，与 Saturn 合作的新一期 X Drops Club 登陆欧洲：交易 DOGE、LINK、HBAR、PEPE、TAO、SUI、ZRO、OKB、STRK 或 $STRN 可瓜分 200 万 $STRN，STRN 交易按 3 倍计算，截止 12 月 14 日。",
      "fr": "OKX a indiqué qu’un nouveau X Drops Club avec Saturn est arrivé en Europe : négociez DOGE, LINK, HBAR, PEPE, TAO, SUI, ZRO, OKB, STRK ou $STRN pour une part de 2M $STRN, les transactions STRN comptant 3×, avant le 14 décembre.",
      "pt": "A OKX disse que um novo X Drops Club com a Saturn chegou à Europa: negociar DOGE, LINK, HBAR, PEPE, TAO, SUI, ZRO, OKB, STRK ou $STRN por uma parte de 2M $STRN, com as operações STRN a contar 3×, antes de 14 de dezembro.",
      "ko": "OKX는 Saturn과 함께하는 새 X Drops Club이 유럽에 도착했다고 밝혔습니다. DOGE, LINK, HBAR, PEPE, TAO, SUI, ZRO, OKB, STRK 또는 $STRN을 거래하면 2M $STRN의 몫을 얻을 수 있고, STRN 거래는 3×로 계산되며, 기한은 12월 14일 전입니다.",
      "ja": "OKXは、Saturnとの新しいX Drops Clubがヨーロッパに来たと述べました。DOGE、LINK、HBAR、PEPE、TAO、SUI、ZRO、OKB、STRKまたは$STRNを取引すると2M $STRNの分け前が得られ、STRNの取引は3×で計算され、期限は12月14日より前です。",
      "ru": "OKX сообщила, что новый X Drops Club вместе с Saturn появился в Европе: торгуйте DOGE, LINK, HBAR, PEPE, TAO, SUI, ZRO, OKB, STRK или $STRN ради доли из 2M $STRN, сделки STRN считаются с множителем 3×, ранее 14 декабря.",
      "fa": "OKX گفت یک X Drops Club جدید با Saturn به اروپا رسیده است: معامله DOGE، LINK، HBAR، PEPE، TAO، SUI، ZRO، OKB، STRK یا $STRN برای سهمی از 2M $STRN، معاملات STRN با ضریب 3× حساب می‌شود، پیش از 14 دسامبر."
    }
  },
  {
    "id": "backpack-2026-12-08-tradingview-market-data",
    "exchange": "backpack",
    "date": "2026-12-08",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2130291550743908663",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Backpack market data is now live on TradingView",
      "zh": "Backpack 行情数据现已接入 TradingView",
      "fr": "Les données de marché Backpack sont désormais en ligne sur TradingView",
      "pt": "Os dados de mercado da Backpack já estão no ar no TradingView",
      "ko": "Backpack 시세 데이터가 TradingView에 연동됨",
      "ja": "Backpackの相場データがTradingViewで利用可能に",
      "ru": "Рыночные данные Backpack теперь доступны на TradingView",
      "fa": "داده‌های بازار Backpack اکنون در TradingView فعال است"
    },
    "summary": {
      "en": "Backpack said its market data is now live on TradingView, covering spot and perpetual markets across crypto, stocks and ETFs.",
      "zh": "Backpack 表示，其行情数据现已接入 TradingView，覆盖加密资产、股票和 ETF 的现货与永续合约市场。",
      "fr": "Backpack a indiqué que ses données de marché sont désormais en ligne sur TradingView, couvrant les marchés au comptant et perpétuels de crypto-actifs, d’actions et d’ETF.",
      "pt": "A Backpack informou que os seus dados de mercado já estão no ar no TradingView, abrangendo mercados à vista e perpétuos de cripto, ações e ETF.",
      "ko": "Backpack은 시세 데이터가 TradingView에 연동되어 암호화 자산, 주식, ETF의 현물과 무기한 시장을 다룬다고 밝혔습니다.",
      "ja": "Backpackは、相場データがTradingViewで利用可能になり、暗号資産、株式、ETFの現物と無期限市場をカバーすると述べました。",
      "ru": "Backpack сообщила, что её рыночные данные теперь доступны на TradingView и охватывают спотовые и бессрочные рынки криптоактивов, акций и ETF.",
      "fa": "Backpack اعلام کرد داده‌های بازارش اکنون در TradingView فعال است و بازارهای اسپات و پرپچوال رمزارز، سهام و ETF را پوشش می‌دهد."
    }
  },
  {
    "id": "binance-2026-12-08-delist-glmr-gns-hei-movr",
    "exchange": "binance",
    "date": "2026-12-08",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2130136155991736698",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance will delist GLMR, GNS, HEI and MOVR on 22 December 2026",
      "zh": "币安将于 2026 年 12 月 22 日下架 GLMR、GNS、HEI 和 MOVR",
      "fr": "Binance retirera GLMR, GNS, HEI et MOVR le 22 décembre 2026",
      "pt": "A Binance vai remover GLMR, GNS, HEI e MOVR a 22 de dezembro de 2026",
      "ko": "바이낸스, 2026년 12월 22일 GLMR, GNS, HEI, MOVR 상장 폐지",
      "ja": "Binance、2026年12月22日にGLMR、GNS、HEI、MOVRを上場廃止",
      "ru": "Binance исключит GLMR, GNS, HEI и MOVR 22 декабря 2026 года",
      "fa": "بایننس در 22 دسامبر 2026 GLMR، GNS، HEI و MOVR را از فهرست خارج می‌کند"
    },
    "summary": {
      "en": "Binance announced it will delist GLMR, GNS, HEI and MOVR on 2026-12-22.",
      "zh": "币安宣布将于 2026 年 12 月 22 日下架 GLMR、GNS、HEI 和 MOVR。",
      "fr": "Binance a annoncé qu’elle retirera GLMR, GNS, HEI et MOVR le 2026-12-22.",
      "pt": "A Binance anunciou que vai remover GLMR, GNS, HEI e MOVR em 2026-12-22.",
      "ko": "바이낸스는 2026-12-22에 GLMR, GNS, HEI, MOVR을 상장 폐지한다고 발표했습니다.",
      "ja": "Binanceは、2026-12-22にGLMR、GNS、HEI、MOVRを上場廃止すると発表しました。",
      "ru": "Binance объявила, что исключит GLMR, GNS, HEI и MOVR 2026-12-22.",
      "fa": "بایننس اعلام کرد در 2026-12-22 GLMR، GNS، HEI و MOVR را از فهرست خارج می‌کند."
    }
  },
  {
    "id": "binance-2026-12-08-featured-etf-43",
    "exchange": "binance",
    "date": "2026-12-08",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2130181141743185951",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance Featured ETF now includes 43 U.S. ETFs",
      "zh": "币安 Featured ETF 现已涵盖 43 只美国 ETF",
      "fr": "Featured ETF de Binance comprend désormais 43 ETF américains",
      "pt": "O Featured ETF da Binance inclui agora 43 ETF dos EUA",
      "ko": "바이낸스 Featured ETF, 미국 ETF 43종을 포함",
      "ja": "BinanceのFeatured ETFが米国ETF 43本を含むように",
      "ru": "Featured ETF Binance теперь включает 43 ETF США",
      "fa": "Featured ETF بایننس اکنون 43 ETF آمریکایی را شامل می‌شود"
    },
    "summary": {
      "en": "Binance said Featured ETF now has 43 U.S. ETFs, covering Treasuries, global equities, semiconductors, AI, precious metals and more.",
      "zh": "币安表示，Featured ETF 现已包含 43 只美国 ETF，覆盖美国国债、全球股票、半导体、AI、贵金属等。",
      "fr": "Binance a indiqué que Featured ETF compte désormais 43 ETF américains, couvrant les bons du Trésor américain, les actions mondiales, les semi-conducteurs, l’IA, les métaux précieux et davantage.",
      "pt": "A Binance disse que o Featured ETF tem agora 43 ETF dos EUA, abrangendo títulos do Tesouro dos EUA, ações globais, semicondutores, IA, metais preciosos e mais.",
      "ko": "바이낸스는 Featured ETF에 미국 ETF 43종이 들어 있으며, 미국 국채, 글로벌 주식, 반도체, AI, 귀금속 등을 다룬다고 밝혔습니다.",
      "ja": "Binanceは、Featured ETFが米国ETF 43本を含み、米国債、世界の株式、半導体、AI、貴金属などをカバーすると述べました。",
      "ru": "Binance сообщила, что в Featured ETF теперь 43 ETF США, включая казначейские облигации США, глобальные акции, полупроводники, AI, драгоценные металлы и другое.",
      "fa": "بایننس گفت Featured ETF اکنون 43 ETF آمریکایی دارد و اوراق خزانه آمریکا، سهام جهانی، نیمه‌رساناها، AI، فلزات گران‌بها و موارد دیگر را پوشش می‌دهد."
    }
  },
  {
    "id": "binance-2026-12-08-u-holdings-apr",
    "exchange": "binance",
    "date": "2026-12-08",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2130220029811777838",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance offers up to 11.6% APR on U holdings",
      "zh": "币安持有 U 最高可享 11.6% 年化收益",
      "fr": "Binance propose jusqu’à 11.6% d’APR sur les avoirs en U",
      "pt": "A Binance oferece até 11.6% de APR sobre a detenção de U",
      "ko": "바이낸스, U 보유 시 최고 11.6% APR",
      "ja": "Binance、Uの保有で最大11.6% APR",
      "ru": "Binance предлагает до 11.6% APR за хранение U",
      "fa": "بایننس برای نگهداری U تا 11.6% APR ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said users can earn up to 11.6% APR with U holdings: a 6.46% base APR for holding U, with multipliers for growing U holdings and trading U pairs.",
      "zh": "币安表示，持有 U 最高可获 11.6% 年化收益：持有 U 可获 6.46% 基础年化，增加 U 持仓或交易 U 交易对可获得额外倍数。",
      "fr": "Binance a indiqué que les utilisateurs peuvent gagner jusqu’à 11.6% d’APR avec des avoirs en U : un APR de base de 6.46% pour détenir de l’U, avec des multiplicateurs pour augmenter les avoirs en U et négocier des paires U.",
      "pt": "A Binance disse que os utilizadores podem obter até 11.6% de APR com a detenção de U: um APR base de 6.46% por deter U, com multiplicadores por aumentar a detenção de U e negociar pares de U.",
      "ko": "바이낸스는 U 보유로 최고 11.6% APR을 얻을 수 있다고 밝혔습니다. U를 보유하면 기본 6.46% APR이고, U 보유량을 늘리거나 U 거래쌍을 거래하면 추가 배수가 적용됩니다.",
      "ja": "Binanceは、Uの保有で最大11.6% APRを得られると述べました。Uを保有すると基本6.46% APRで、Uの保有を増やすかUペアを取引すると追加の倍率が付きます。",
      "ru": "Binance сообщила, что пользователи могут получать до 11.6% APR за хранение U: базовая ставка 6.46% APR за хранение U и множители за увеличение запасов U и торговлю парами U.",
      "fa": "بایننس گفت کاربران با نگهداری U می‌توانند تا 11.6% APR بگیرند: APR پایه 6.46% برای نگهداری U، و ضریب اضافه برای افزایش موجودی U و معامله جفت‌های U."
    }
  },
  {
    "id": "binance-2026-12-08-strategy-hub",
    "exchange": "binance",
    "date": "2026-12-08",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2130271641024225625",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance introduces Strategy Hub",
      "zh": "币安推出 Strategy Hub 策略中心",
      "fr": "Binance présente Strategy Hub",
      "pt": "A Binance apresenta o Strategy Hub",
      "ko": "바이낸스, Strategy Hub를 선보임",
      "ja": "BinanceがStrategy Hubを導入",
      "ru": "Binance представляет Strategy Hub",
      "fa": "بایننس Strategy Hub را معرفی کرد"
    },
    "summary": {
      "en": "Binance introduced Strategy Hub, a way to explore ready-made trading strategies, from trend-following setups to signal alerts and research-based plays.",
      "zh": "币安推出 Strategy Hub，用户可浏览现成的交易策略，包括趋势跟踪策略、信号提醒和基于研究的策略。",
      "fr": "Binance a présenté Strategy Hub, un moyen d’explorer des stratégies de trading prêtes à l’emploi, des configurations de suivi de tendance aux alertes de signaux et aux approches fondées sur la recherche.",
      "pt": "A Binance apresentou o Strategy Hub, uma forma de explorar estratégias de negociação prontas, desde configurações de seguimento de tendência a alertas de sinais e abordagens baseadas em pesquisa.",
      "ko": "바이낸스는 추세 추종 설정부터 신호 알림, 리서치 기반 전략까지 준비된 거래 전략을 둘러볼 수 있는 Strategy Hub를 선보였습니다.",
      "ja": "Binanceは、トレンドフォローの設定からシグナル通知、リサーチに基づく手法まで、用意された取引戦略を探せるStrategy Hubを導入したと述べました。",
      "ru": "Binance представила Strategy Hub — способ изучать готовые торговые стратегии, от сетапов следования за трендом до сигнальных оповещений и подходов на основе исследований.",
      "fa": "بایننس Strategy Hub را معرفی کرد؛ راهی برای مرور استراتژی‌های معاملاتی آماده، از چیدمان‌های دنبال‌کننده روند تا هشدار سیگنال و رویکردهای مبتنی بر پژوهش."
    }
  },
  {
    "id": "binance-2026-12-07-recurring-bstocks-rewards",
    "exchange": "binance",
    "date": "2026-12-07",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2129795330388725887",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance offers a share of 50 SPCXB for recurring bStocks buys",
      "zh": "币安定投 bStocks 可分享 50 枚 SPCXB 奖励",
      "fr": "Binance propose une part de 50 SPCXB pour les achats récurrents de bStocks",
      "pt": "A Binance oferece uma parte de 50 SPCXB por compras recorrentes de bStocks",
      "ko": "바이낸스, bStocks 정기 매수로 50 SPCXB 보상 분배",
      "ja": "Binance、bStocksの積立買付で50 SPCXBの報酬を分配",
      "ru": "Binance предлагает долю из 50 SPCXB за регулярные покупки bStocks",
      "fa": "بایننس برای خریدهای دوره‌ای bStocks سهمی از 50 SPCXB ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said users can set up recurring bStock buys and get a share of 50 SPCXB in rewards.",
      "zh": "币安表示，用户可设置 bStocks 定投，并分享 50 枚 SPCXB 奖励。",
      "fr": "Binance a indiqué que les utilisateurs peuvent configurer des achats récurrents de bStock et recevoir une part de 50 SPCXB en récompenses.",
      "pt": "A Binance disse que os utilizadores podem configurar compras recorrentes de bStock e receber uma parte de 50 SPCXB em recompensas.",
      "ko": "바이낸스는 사용자가 bStock 정기 매수를 설정하고 보상으로 50 SPCXB를 나눠 받을 수 있다고 밝혔습니다.",
      "ja": "Binanceは、利用者がbStockの積立買付を設定し、報酬として50 SPCXBの分け前を受け取れると述べました。",
      "ru": "Binance сообщила, что пользователи могут настроить регулярные покупки bStock и получить долю из 50 SPCXB в наградах.",
      "fa": "بایننس گفت کاربران می‌توانند خرید دوره‌ای bStock را تنظیم کنند و سهمی از 50 SPCXB به‌عنوان پاداش بگیرند."
    }
  },
  {
    "id": "binance-2026-12-07-december-proof-of-reserves",
    "exchange": "binance",
    "date": "2026-12-07",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2129828912071102922",
    "checkedAt": "2026-12-14",
    "title": {
      "en": "Binance publishes its December Proof of Reserves update",
      "zh": "币安发布 12 月储备金证明（PoR）更新",
      "fr": "Binance publie sa mise à jour Proof of Reserves de décembre",
      "pt": "A Binance publica a atualização de dezembro da Proof of Reserves",
      "ko": "바이낸스, 12월 Proof of Reserves 업데이트를 공개",
      "ja": "Binance、12月のProof of Reserves更新を公開",
      "ru": "Binance публикует декабрьское обновление Proof of Reserves",
      "fa": "بایننس به‌روزرسانی دسامبر Proof of Reserves را منتشر کرد"
    },
    "summary": {
      "en": "Binance said its Proof of Reserves lets anyone confirm that user assets are backed 1:1, and pointed to December's latest PoR update.",
      "zh": "币安表示，其储备金证明（PoR）让任何人都能确认用户资产获得 1:1 支持，并发布了 12 月最新的 PoR 更新。",
      "fr": "Binance a indiqué que sa Proof of Reserves permet à chacun de confirmer que les actifs des utilisateurs sont couverts 1:1, et a indiqué la dernière mise à jour PoR de décembre.",
      "pt": "A Binance disse que a Proof of Reserves permite a qualquer pessoa confirmar que os ativos dos utilizadores têm cobertura 1:1, e apontou a mais recente atualização PoR de dezembro.",
      "ko": "바이낸스는 Proof of Reserves로 누구나 사용자 자산이 1:1로 담보되는지 확인할 수 있다고 밝혔고, 12월 최신 PoR 업데이트를 안내했습니다.",
      "ja": "Binanceは、Proof of Reservesにより誰でもユーザー資産が1:1で裏付けられていることを確認でき、12月の最新PoR更新を示したと述べました。",
      "ru": "Binance сообщила, что Proof of Reserves позволяет любому подтвердить, что активы пользователей обеспечены 1:1, и указала на последнее декабрьское обновление PoR.",
      "fa": "بایننس گفت Proof of Reserves به هر کسی امکان می‌دهد تأیید کند دارایی‌های کاربران 1:1 پشتیبانی می‌شوند، و به آخرین به‌روزرسانی PoR دسامبر اشاره کرد."
    }
  },
  {
    "id": "binance-2026-12-07-smart-alert-voice",
    "exchange": "binance",
    "date": "2026-12-07",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2129727595814035594",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance Smart Alert can now notify users with AI voice calls",
      "zh": "币安 Smart Alert 现已支持用 AI 语音电话提醒行情变动",
      "fr": "Binance Smart Alert peut désormais prévenir les utilisateurs par des appels vocaux IA",
      "pt": "O Binance Smart Alert já pode notificar os utilizadores com chamadas de voz de IA",
      "ko": "바이낸스 Smart Alert, AI 음성 통화로 알림 제공 시작",
      "ja": "Binance Smart Alert、AI音声通話での通知に対応",
      "ru": "Binance Smart Alert теперь может уведомлять пользователей голосовыми звонками ИИ",
      "fa": "اسمارت الرت بایننس اکنون می‌تواند با تماس صوتی هوش مصنوعی به کاربران اطلاع دهد"
    },
    "summary": {
      "en": "Binance said Smart Alert now uses AI voice calls to notify users the moment assets move, so they do not have to keep watching the charts.",
      "zh": "币安表示，Smart Alert 现已可通过 AI 语音电话在资产价格变动时立即通知用户，无需一直盯盘。",
      "fr": "Binance a indiqué que Smart Alert utilise désormais des appels vocaux IA pour prévenir les utilisateurs dès qu’un actif bouge, afin qu’ils n’aient plus à surveiller les graphiques en permanence.",
      "pt": "A Binance informou que o Smart Alert passou a usar chamadas de voz de IA para avisar os utilizadores no momento em que os ativos se movem, para que não precisem ficar a olhar para os gráficos.",
      "ko": "바이낸스는 Smart Alert가 이제 AI 음성 통화로 자산 변동 즉시 알림을 보내, 차트를 계속 지켜보지 않아도 된다고 밝혔습니다.",
      "ja": "Binanceは、Smart Alertが資産の動きがあった瞬間にAI音声通話で通知するようになり、チャートを見続ける必要がなくなると述べました。",
      "ru": "Binance сообщила, что Smart Alert теперь использует голосовые звонки ИИ, чтобы уведомлять пользователей в момент движения активов, так что не нужно постоянно следить за графиками.",
      "fa": "بایننس گفت Smart Alert اکنون با تماس صوتی هوش مصنوعی به‌محض حرکت دارایی‌ها به کاربران اطلاع می‌دهد، تا لازم نباشد مدام نمودارها را نگاه کنند."
    }
  },
  {
    "id": "binance-2026-12-06-ai-pro-mobile",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2129486002959905184",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance AI Pro workflows can now be built and approved on mobile",
      "zh": "币安 AI Pro 现可在手机上创建并批准工作流",
      "fr": "Les workflows Binance AI Pro peuvent désormais être créés et validés sur mobile",
      "pt": "Os fluxos do Binance AI Pro já podem ser criados e aprovados no telemóvel",
      "ko": "바이낸스 AI Pro, 모바일에서 워크플로 생성·승인 지원",
      "ja": "Binance AI Pro、モバイルでワークフローの作成と承認が可能に",
      "ru": "Рабочие процессы Binance AI Pro теперь можно создавать и утверждать на телефоне",
      "fa": "گردش‌کارهای Binance AI Pro را اکنون می‌توان در موبایل ساخت و تأیید کرد"
    },
    "summary": {
      "en": "Binance said AI Pro is now available on the go: users can build workflows from a prompt, preview them, and approve them from a phone. The product is cloud-based, so workflows keep running after the app is closed.",
      "zh": "币安表示，AI Pro 现已支持移动端：用户可通过提示词创建工作流，在手机上预览并批准。该功能基于云端运行，关闭应用后工作流仍会继续执行。",
      "fr": "Binance a indiqué qu’AI Pro est désormais disponible en déplacement : les utilisateurs peuvent créer des workflows à partir d’une invite, les prévisualiser et les valider depuis un téléphone. Le service est dans le cloud, donc les workflows continuent de tourner après la fermeture de l’application.",
      "pt": "A Binance disse que o AI Pro já está disponível em qualquer lugar: os utilizadores podem criar fluxos a partir de um prompt, pré-visualizá-los e aprová-los no telemóvel. O produto é baseado na nuvem, por isso os fluxos continuam a correr depois de a aplicação ser fechada.",
      "ko": "바이낸스는 AI Pro를 이동 중에도 쓸 수 있게 되었다고 밝혔습니다. 프롬프트로 워크플로를 만들고 미리 본 뒤 휴대폰에서 승인할 수 있으며, 클라우드 기반이라 앱을 닫아도 계속 실행됩니다.",
      "ja": "Binanceは、AI Proが外出先でも使えるようになったと述べました。プロンプトからワークフローを作成し、プレビューしたうえで携帯電話から承認できます。クラウドベースのため、アプリを閉じた後もワークフローは動き続けます。",
      "ru": "Binance сообщила, что AI Pro теперь доступен в пути: пользователи могут создавать рабочие процессы по запросу, просматривать их и утверждать с телефона. Сервис работает в облаке, поэтому процессы продолжают выполняться после закрытия приложения.",
      "fa": "بایننس گفت AI Pro اکنون در حال حرکت هم در دسترس است: کاربران می‌توانند گردش‌کار را از یک فرمان بسازند، پیش‌نمایش کنند و از گوشی تأیید کنند. محصول ابری است، بنابراین پس از بستن برنامه هم گردش‌کارها اجرا می‌شوند."
    }
  },
  {
    "id": "binance-2026-12-06-hk-stock-trading-upgrade",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2129574186473672979",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance supported a scheduled upgrade for Hong Kong stock trading",
      "zh": "币安宣布已支持港股交易服务的计划内升级",
      "fr": "Binance a pris en charge une mise à niveau planifiée des services d’actions de Hong Kong",
      "pt": "A Binance suportou uma atualização agendada dos serviços de ações de Hong Kong",
      "ko": "바이낸스, 홍콩 주식 거래 서비스의 예정된 업그레이드를 지원했다고 밝혀",
      "ja": "Binance、香港株取引サービスの予定アップグレードに対応",
      "ru": "Binance поддержала запланированное обновление сервиса торговли гонконгскими акциями",
      "fa": "بایننس از یک ارتقای زمان‌بندی‌شده برای خدمات معاملات سهام هنگ‌کنگ پشتیبانی کرد"
    },
    "summary": {
      "en": "Binance said it supported a scheduled upgrade for its Hong Kong stock trading services.",
      "zh": "币安表示，已支持港股交易服务的一次计划内升级。",
      "fr": "Binance a indiqué qu’elle avait pris en charge une mise à niveau planifiée de ses services de trading d’actions de Hong Kong.",
      "pt": "A Binance informou que suportou uma atualização agendada dos seus serviços de negociação de ações de Hong Kong.",
      "ko": "바이낸스는 홍콩 주식 거래 서비스의 예정된 업그레이드를 지원했다고 밝혔습니다.",
      "ja": "Binanceは、香港株取引サービスの予定されたアップグレードに対応したと述べました。",
      "ru": "Binance сообщила, что поддержала запланированное обновление своих сервисов торговли гонконгскими акциями.",
      "fa": "بایننس گفت از یک ارتقای زمان‌بندی‌شده برای خدمات معاملات سهام هنگ‌کنگ پشتیبانی کرده است."
    }
  },
  {
    "id": "binance-2026-12-06-stock-trading-recurring-buy",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2129574183952859342",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance posts a notice on new stocks for Stock Trading and Recurring Buy",
      "zh": "币安发布股票交易与定投新增股票的公告",
      "fr": "Binance publie un avis sur de nouvelles actions pour le trading d’actions et les achats récurrents",
      "pt": "A Binance publica um aviso sobre novas ações na negociação de ações e na compra recorrente",
      "ko": "바이낸스, 주식 거래 및 정기매수에 새 종목 추가 공지",
      "ja": "Binance、株式取引と積立買付に新たな銘柄を追加すると発表",
      "ru": "Binance опубликовала уведомление о новых акциях в Stock Trading и Recurring Buy",
      "fa": "بایننس اطلاعیه‌ای درباره سهام جدید در معاملات سهام و خرید دوره‌ای منتشر کرد"
    },
    "summary": {
      "en": "Binance posted a notice on new stocks on Binance Stock Trading and Recurring Buy.",
      "zh": "币安发布了关于股票交易与定投（Recurring Buy）新增股票的公告。",
      "fr": "Binance a publié un avis concernant de nouvelles actions sur Binance Stock Trading et Recurring Buy.",
      "pt": "A Binance publicou um aviso sobre novas ações no Binance Stock Trading e no Recurring Buy.",
      "ko": "바이낸스는 주식 거래와 정기매수(Recurring Buy)에 새 종목이 추가된다는 공지를 올렸습니다.",
      "ja": "Binanceは、株式取引と積立買付（Recurring Buy）に新たな銘柄が追加されるとの告知を投稿しました。",
      "ru": "Binance опубликовала уведомление о новых акциях в Binance Stock Trading и Recurring Buy.",
      "fa": "بایننس اطلاعیه‌ای درباره سهام جدید در Stock Trading و Recurring Buy منتشر کرد."
    }
  },
  {
    "id": "binance-2026-12-06-earn-yield-arena-35apr",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2129574181465715143",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance Earn Yield Arena offers up to 35% APR in limited-time deals",
      "zh": "币安理财 Yield Arena 推出限时活动，年化最高 35%",
      "fr": "Binance Earn Yield Arena propose jusqu’à 35 % d’APR dans des offres limitées dans le temps",
      "pt": "O Binance Earn Yield Arena oferece até 35% de APR em ofertas por tempo limitado",
      "ko": "바이낸스 Earn Yield Arena, 한정 혜택으로 최고 연 35% 제공",
      "ja": "Binance Earn Yield Arena、期間限定オファーで最大年率35%",
      "ru": "Binance Earn Yield Arena предлагает до 35% годовых в ограниченных по времени предложениях",
      "fa": "بایننس Earn Yield Arena در پیشنهادهای محدود زمانی تا ۳۵٪ نرخ سالانه ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said this week’s new limited-time offers on Earn Yield Arena let users earn up to 35% APR.",
      "zh": "币安表示，本周 Yield Arena 的新限时活动可让用户获得最高 35% 的年化收益。",
      "fr": "Binance a indiqué que les nouvelles offres à durée limitée de Yield Arena cette semaine permettent de gagner jusqu’à 35 % d’APR.",
      "pt": "A Binance disse que as novas ofertas por tempo limitado do Yield Arena desta semana permitem ganhar até 35% de APR.",
      "ko": "바이낸스는 이번 주 Yield Arena의 새로운 한정 혜택으로 최고 연 35%를 받을 수 있다고 밝혔습니다.",
      "ja": "Binanceは、今週のYield Arenaの新しい期間限定オファーで、最大年率35%を得られると述べました。",
      "ru": "Binance сообщила, что новые ограниченные по времени предложения Yield Arena на этой неделе позволяют получать до 35% годовых.",
      "fa": "بایننس گفت پیشنهادهای محدود زمانی جدید Yield Arena در این هفته به کاربران امکان می‌دهد تا ۳۵٪ نرخ سالانه کسب کنند."
    }
  },
  {
    "id": "binance-2026-12-06-three-bstocks-collateral",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2129574178680656372",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance adds 3 bStocks as collateral assets",
      "zh": "币安新增 3 个 bStocks 作为抵押资产",
      "fr": "Binance ajoute 3 bStocks comme actifs de collatéral",
      "pt": "A Binance adiciona 3 bStocks como ativos de colateral",
      "ko": "바이낸스, bStocks 3종을 담보 자산으로 추가",
      "ja": "Binance、3つのbStocksを担保資産に追加",
      "ru": "Binance добавляет 3 bStocks в качестве залоговых активов",
      "fa": "بایننس ۳ bStock را به‌عنوان دارایی وثیقه اضافه کرد"
    },
    "summary": {
      "en": "Binance added 3 bStocks tokenized securities as collateral assets.",
      "zh": "币安新增 3 个 bStocks 代币化证券作为抵押资产。",
      "fr": "Binance a ajouté 3 titres tokenisés bStocks comme actifs de collatéral.",
      "pt": "A Binance adicionou 3 valores mobiliários tokenizados bStocks como ativos de colateral.",
      "ko": "바이낸스는 bStocks 토큰화 증권 3종을 담보 자산으로 추가했습니다.",
      "ja": "Binanceは、bStocksのトークン化証券3銘柄を担保資産に追加しました。",
      "ru": "Binance добавила 3 токенизированные ценные бумаги bStocks в качестве залоговых активов.",
      "fa": "بایننس ۳ اوراق بهادار توکنیزه‌شده bStocks را به‌عنوان دارایی وثیقه اضافه کرد."
    }
  },
  {
    "id": "binance-2026-12-06-cold-wallet-btc-moves",
    "exchange": "binance",
    "date": "2026-12-06",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2129417642910142687",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance to move BTC to new cold wallet addresses in batches",
      "zh": "币安将分批把比特币转入新的冷钱包地址",
      "fr": "Binance va transférer le BTC par lots vers de nouvelles adresses de cold wallet",
      "pt": "A Binance vai transferir BTC em lotes para novos endereços de cold wallet",
      "ko": "바이낸스, BTC를 새 콜드월렛 주소로 나눠 이전할 예정",
      "ja": "Binance、BTCを新しいコールドウォレットアドレスへ分割して移動へ",
      "ru": "Binance будет партиями переводить BTC на новые адреса холодных кошельков",
      "fa": "بایننس بیت‌کوین را به‌صورت دسته‌ای به آدرس‌های جدید کیف پول سرد منتقل می‌کند"
    },
    "summary": {
      "en": "As part of the cold wallet security enhancements announced on December 5, Binance said it plans to move BTC to new cold wallet addresses in batches over the coming days. These are planned internal transfers; users do not need to take any action. Binance published verified destination addresses and said it will update its Proof of Reserves once the adjustments are complete.",
      "zh": "作为 12 月 5 日公布的冷钱包安全增强措施的一部分，币安表示将在未来数日分批把比特币转入新的冷钱包地址。这些是计划内的内部转账，用户无需采取任何操作。币安公布了经核实的目标地址，并表示调整完成后将更新储备金证明。",
      "fr": "Dans le cadre des renforcements de sécurité des cold wallets annoncés le 5 décembre, Binance a indiqué qu’elle prévoyait de transférer le BTC par lots vers de nouvelles adresses de cold wallet dans les prochains jours. Il s’agit de transferts internes planifiés ; les utilisateurs n’ont aucune action à entreprendre. Binance a publié des adresses de destination vérifiées et a indiqué qu’elle mettrait à jour sa Proof of Reserves une fois les ajustements terminés.",
      "pt": "Como parte dos reforços de segurança das cold wallets anunciados a 5 de dezembro, a Binance disse que planeia transferir BTC em lotes para novos endereços de cold wallet nos próximos dias. São transferências internas planeadas; os utilizadores não precisam de fazer nada. A Binance publicou endereços de destino verificados e disse que atualizará a Proof of Reserves quando os ajustes estiverem concluídos.",
      "ko": "바이낸스는 12월 5일 발표한 콜드월렛 보안 강화의 일환으로, 앞으로 며칠 동안 BTC를 새 콜드월렛 주소로 나눠 이전할 계획이라고 밝혔습니다. 이는 예정된 내부 이체이며 사용자는 조치를 취할 필요가 없습니다. 바이낸스는 검증된 목적지 주소를 공개했고, 조정이 끝나면 준비금 증명을 업데이트하겠다고 했습니다.",
      "ja": "12月5日に発表したコールドウォレットのセキュリティ強化の一環として、Binanceは今後数日かけてBTCを新しいコールドウォレットアドレスへ分割して移動する予定だと述べました。これらは計画された内部送金であり、利用者側の対応は不要です。Binanceは確認済みの送金先アドレスを公表し、調整完了後に準備金証明を更新するとしています。",
      "ru": "В рамках усиления безопасности холодных кошельков, объявленного 5 декабря, Binance сообщила, что планирует в ближайшие дни партиями переводить BTC на новые адреса холодных кошельков. Это запланированные внутренние переводы; пользователям ничего делать не нужно. Binance опубликовала проверенные адреса назначения и заявила, что обновит Proof of Reserves после завершения корректировок.",
      "fa": "به‌عنوان بخشی از تقویت امنیت کیف پول سرد که در ۵ دسامبر اعلام شد، بایننس گفت قصد دارد در روزهای آینده بیت‌کوین را به‌صورت دسته‌ای به آدرس‌های جدید کیف پول سرد منتقل کند. این‌ها انتقال‌های داخلی برنامه‌ریزی‌شده هستند و کاربران نیازی به اقدامی ندارند. بایننس آدرس‌های مقصد تأییدشده را منتشر کرد و گفت پس از تکمیل تنظیمات، اثبات ذخایر را به‌روزرسانی خواهد کرد."
    }
  },
  {
    "id": "okx-2026-12-06-post-quantum-custody",
    "exchange": "okx",
    "date": "2026-12-06",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2129509222828359832",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX says it will strengthen custody safeguards as part of post-quantum preparation",
      "zh": "OKX 表示为应对后量子风险，将在未来数周加强托管防护",
      "fr": "OKX indique qu’elle renforcera les mesures de conservation dans le cadre de sa préparation post-quantique",
      "pt": "A OKX diz que reforçará as salvaguardas de custódia no âmbito da preparação pós-quântica",
      "ko": "OKX, 양자내성 대비의 일환으로 수탁 보호를 강화하겠다고 밝혀",
      "ja": "OKX、耐量子準備の一環としてカストディ防護を強化すると表明",
      "ru": "OKX заявила, что усилит меры защиты кастодиального хранения в рамках подготовки к постквантовой эпохе",
      "fa": "OKX می‌گوید در چارچوب آمادگی پساکوانتومی، حفاظت‌های حضانت را تقویت خواهد کرد"
    },
    "summary": {
      "en": "OKX said there is no need for panic, but a clear need to prepare for post-quantum cryptography. It called for migration plans to start now, adoption of PQC such as ML-DSA and ML-KEM (or P-384 / RSA-4096 as an interim step), phasing out P-256, stronger custody safeguards — which OKX said it is implementing in the coming weeks — and pooled funding and cryptographers to support Bitcoin Core, the Ethereum Foundation and others.",
      "zh": "OKX 表示不必恐慌，但明确需要为后量子密码学做好准备。它呼吁立即启动迁移计划，采用 ML-DSA、ML-KEM 等后量子算法（或先以 P-384 / RSA-4096 作为过渡），逐步停用 P-256，并加强托管防护——OKX 称自身将在未来数周落实这些措施——同时汇集资金和顶尖密码学家，以支持 Bitcoin Core、以太坊基金会等推进后量子升级。",
      "fr": "OKX a indiqué qu’il n’y avait pas lieu de paniquer, mais une nécessité claire de se préparer à la cryptographie post-quantique. Elle a appelé à lancer dès maintenant des plans de migration, à adopter des algorithmes PQC tels que ML-DSA et ML-KEM (ou P-384 / RSA-4096 comme étape intermédiaire), à abandonner progressivement P-256, à renforcer les mesures de conservation — qu’OKX a dit mettre en œuvre dans les semaines à venir — et à mutualiser financements et cryptographes pour soutenir Bitcoin Core, la Ethereum Foundation et d’autres.",
      "pt": "A OKX disse que não é preciso entrar em pânico, mas há uma necessidade clara de se preparar para a criptografia pós-quântica. Apelou a que os planos de migração comecem já, à adoção de PQC como ML-DSA e ML-KEM (ou P-384 / RSA-4096 como passo intermédio), ao abandono progressivo de P-256, a salvaguardas de custódia mais fortes — que a OKX disse estar a implementar nas próximas semanas — e a juntar financiamento e criptógrafos para apoiar o Bitcoin Core, a Ethereum Foundation e outros.",
      "ko": "OKX는 공황할 필요는 없지만, 양자내성 암호에 대비해야 할 분명한 필요가 있다고 밝혔습니다. 지금 마이그레이션 계획을 시작하고, ML-DSA와 ML-KEM 같은 PQC를 채택하거나(중간 단계로 P-384 / RSA-4096), P-256을 단계적으로 중단하며, 수탁 보호를 강화할 것을 요청했습니다. OKX는 이 수탁 보호를 앞으로 몇 주 안에 시행한다고 했고, Bitcoin Core와 이더리움 재단 등을 지원하기 위해 자금과 암호학자를 모으자고 했습니다.",
      "ja": "OKXは、パニックになる必要はないが、耐量子暗号への備えは明らかに必要だと述べました。今すぐ移行計画を始めること、ML-DSAやML-KEMなどのPQC（暫定措置としてP-384 / RSA-4096）の採用、P-256の段階的廃止、より強いカストディ防護——OKX自身は今後数週間でこれを実施すると述べた——、そしてBitcoin CoreやEthereum Foundationなどを支援するための資金と暗号学者の結集を呼びかけました。",
      "ru": "OKX заявила, что паниковать не нужно, но готовиться к постквантовой криптографии необходимо. Она призвала уже сейчас запускать планы миграции, внедрять PQC, такие как ML-DSA и ML-KEM (или P-384 / RSA-4096 как промежуточный шаг), постепенно отказываться от P-256, усиливать меры кастодиальной защиты — которые, по словам OKX, она внедряет в ближайшие недели — и объединять финансирование и криптографов для поддержки Bitcoin Core, Ethereum Foundation и других.",
      "fa": "OKX گفت نیازی به وحشت نیست، اما نیاز روشنی به آمادگی برای رمزنگاری پساکوانتومی وجود دارد. خواستار شروع فوری برنامه‌های مهاجرت، پذیرش PQC مانند ML-DSA و ML-KEM (یا P-384 / RSA-4096 به‌عنوان گام موقت)، کنار گذاشتن تدریجی P-256، حفاظت قوی‌تر حضانت — که OKX گفت در هفته‌های آینده اجرا می‌کند — و تجمیع بودجه و رمزنگاران برای پشتیبانی از Bitcoin Core، بنیاد اتریوم و دیگران شد."
    }
  },
  {
    "id": "binance-2026-12-05-post-quantum-plan",
    "exchange": "binance",
    "date": "2026-12-05",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2129125792139366437",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance outlines a post-quantum security plan and a $10 million support program",
      "zh": "币安公布后量子安全计划，并设立不少于 1,000 万美元的支持项目",
      "fr": "Binance présente un plan de sécurité post-quantique et un programme de soutien de 10 millions de dollars",
      "pt": "A Binance apresenta um plano de segurança pós-quântica e um programa de apoio de 10 milhões de dólares",
      "ko": "바이낸스, 양자내성 보안 계획과 1,000만 달러 지원 프로그램을 밝혀",
      "ja": "Binance、耐量子セキュリティ計画と1,000万ドル以上の支援プログラムを発表",
      "ru": "Binance представила постквантовый план безопасности и программу поддержки на $10 млн",
      "fa": "بایننس برنامه امنیت پساکوانتومی و یک برنامه حمایتی ۱۰ میلیون دلاری را تشریح کرد"
    },
    "summary": {
      "en": "Binance said there is no public evidence that the cryptographic algorithms securing major blockchains have been broken, that funds on Binance and on-chain remain safe, and that users need not take action. It said it will make precautionary cold-wallet adjustments by consolidating assets into new addresses whose public keys have never appeared on-chain, offer upgrade support to industry projects, and establish a Post-Quantum Support Program with an initial commitment of no less than US$10 million. It also said it will never ask users to send funds, share a recovery phrase, or provide a private key.",
      "zh": "币安表示，目前没有公开证据表明保护主要区块链的密码算法已被破解，平台及链上资金仍然安全，用户无需采取行动。币安称将以防范为目的调整冷钱包，把资产分批归集到公钥从未在链上出现过的新地址，并向行业项目提供升级支持，同时设立后量子支持项目，初始投入不少于 1,000 万美元。币安还表示，绝不会要求用户转出资金、分享助记词或提供私钥。",
      "fr": "Binance a indiqué qu’il n’existe aucune preuve publique que les algorithmes cryptographiques protégeant les principales blockchains aient été cassés, que les fonds sur Binance et on-chain restent sûrs, et que les utilisateurs n’ont aucune action à entreprendre. Elle a déclaré qu’elle procéderait à des ajustements préventifs des cold wallets en regroupant les actifs vers de nouvelles adresses dont les clés publiques n’ont jamais apparu on-chain, qu’elle apporterait un soutien à la mise à niveau des projets de l’écosystème, et qu’elle créerait un Post-Quantum Support Program avec un engagement initial d’au moins 10 millions de dollars. Elle a aussi indiqué qu’elle ne demandera jamais aux utilisateurs d’envoyer des fonds, de partager une phrase de récupération ou de fournir une clé privée.",
      "pt": "A Binance disse que não há evidência pública de que os algoritmos criptográficos que protegem as principais blockchains tenham sido quebrados, que os fundos na Binance e on-chain continuam seguros, e que os utilizadores não precisam de agir. Afirmou que fará ajustes preventivos nas cold wallets, consolidando ativos em novos endereços cujas chaves públicas nunca apareceram on-chain, que dará apoio de atualização a projetos do setor, e que criará um Post-Quantum Support Program com um compromisso inicial de pelo menos 10 milhões de dólares. Também disse que nunca pedirá aos utilizadores que enviem fundos, partilhem uma frase de recuperação ou forneçam uma chave privada.",
      "ko": "바이낸스는 주요 블록체인을 지키는 암호 알고리즘이 깨졌다는 공개 증거가 없고, 바이낸스와 온체인 자금은 안전하며, 사용자가 조치를 취할 필요는 없다고 밝혔습니다. 온체인에 한 번도 나온 적 없는 공개키의 새 주소로 자산을 모으는 예방적 콜드월렛 조정을 하고, 업계 프로젝트의 업그레이드를 지원하며, 초기 약정 1,000만 달러 이상의 Post-Quantum Support Program을 마련하겠다고 했습니다. 또한 자금 전송, 복구 구문 공유, 개인키 제공을 사용자에게 요구하는 일은 없다고 했습니다.",
      "ja": "Binanceは、主要ブロックチェーンを守る暗号アルゴリズムが破られたという公開証拠はなく、Binance上およびオンチェーンの資金は安全であり、利用者が対応する必要はないと述べました。オンチェーンに一度も現れていない公開鍵の新しいアドレスへ資産を集約する予防的なコールドウォレット調整を行い、業界プロジェクトのアップグレードを支援し、当初コミットメント1,000万ドル以上のPost-Quantum Support Programを設立するとしています。また、資金の送付、リカバリーフレーズの共有、秘密鍵の提供を利用者に求めることは決してないと述べました。",
      "ru": "Binance заявила, что нет публичных свидетельств взлома криптографических алгоритмов, защищающих основные блокчейны, что средства на Binance и в сети остаются в безопасности и что пользователям не нужно ничего делать. Она сообщила, что проведет профилактическую корректировку холодных кошельков, собрав активы на новые адреса, чьи публичные ключи никогда не появлялись в сети, окажет поддержку проектам отрасли в обновлении и создаст Post-Quantum Support Program с начальным обязательством не менее 10 млн долларов США. Также она заявила, что никогда не будет просить пользователей отправлять средства, сообщать seed-фразу или предоставлять закрытый ключ.",
      "fa": "بایننس گفت هیچ شواهد عمومی مبنی بر شکسته شدن الگوریتم‌های رمزنگاری حافظ بلاکچین‌های بزرگ وجود ندارد، وجوه در بایننس و روی زنجیره ایمن است و کاربران نیازی به اقدام ندارند. گفت تنظیمات احتیاطی کیف پول سرد را با تجمیع دارایی‌ها در آدرس‌های جدیدی که کلید عمومی‌شان هرگز روی زنجیره ظاهر نشده انجام می‌دهد، از پروژه‌های صنعت برای ارتقا پشتیبانی می‌کند و برنامه حمایت پساکوانتومی با تعهد اولیه دست‌کم ۱۰ میلیون دلار آمریکا ایجاد می‌کند. همچنین گفت هرگز از کاربران نمی‌خواهد وجوه بفرستند، عبارت بازیابی را به اشتراک بگذارند یا کلید خصوصی ارائه دهند."
    }
  },
  {
    "id": "binance-2026-12-05-android-chrome-advisory",
    "exchange": "binance",
    "date": "2026-12-05",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2128904089475965111",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance warns Android users to update Chrome after a credential-theft vulnerability",
      "zh": "币安提醒安卓用户更新 Chrome，以防登录凭证被窃",
      "fr": "Binance invite les utilisateurs Android à mettre à jour Chrome après une faille pouvant voler des identifiants",
      "pt": "A Binance alerta utilizadores Android para atualizarem o Chrome após uma vulnerabilidade de roubo de credenciais",
      "ko": "바이낸스, 자격 증명 유출 취약점과 관련해 안드로이드 사용자에게 크롬 업데이트를 권고",
      "ja": "Binance、認証情報窃取の脆弱性を受けてAndroidユーザーにChromeの更新を呼びかけ",
      "ru": "Binance предупредила пользователей Android обновить Chrome из-за уязвимости, позволяющей красть учетные данные",
      "fa": "بایننس به کاربران اندروید هشدار داد پس از آسیب‌پذیری سرقت اعتبارنامه، کروم را به‌روز کنند"
    },
    "summary": {
      "en": "Binance issued a security advisory that a vulnerability affecting outdated Chrome versions on Android could expose saved logins and passwords, and can be triggered just by opening a web page. It said this is a Chrome issue, not connected to Binance’s systems. Users may be affected if Chrome is below version 146 or the phone’s security patch is older than 5 August 2025, and Binance recommended updating Chrome, Android System WebView, and the phone’s system, and changing passwords saved in Chrome.",
      "zh": "币安发布安全提示称，安卓上过时版本的 Chrome 存在漏洞，可能暴露已保存的登录信息和密码，只需打开网页即可触发。币安表示这是 Chrome 的问题，与币安系统无关。若 Chrome 主版本低于 146，或手机安全补丁早于 2025 年 8 月 5 日，则可能受影响。币安建议更新 Chrome、Android System WebView 和手机系统，并更改保存在 Chrome 中的密码。",
      "fr": "Binance a publié un avis de sécurité indiquant qu’une vulnérabilité touchant les versions obsolètes de Chrome sur Android pourrait exposer les identifiants et mots de passe enregistrés, et qu’elle peut être déclenchée simplement en ouvrant une page web. Elle a précisé qu’il s’agit d’un problème Chrome, non lié aux systèmes de Binance. Les utilisateurs peuvent être concernés si leur version de Chrome est inférieure à 146 ou si le correctif de sécurité du téléphone est antérieur au 5 août 2025. Binance a recommandé de mettre à jour Chrome, Android System WebView et le système du téléphone, et de changer les mots de passe enregistrés dans Chrome.",
      "pt": "A Binance emitiu um aviso de segurança de que uma vulnerabilidade em versões desatualizadas do Chrome no Android pode expor logins e palavras-passe guardados, e pode ser acionada apenas ao abrir uma página web. Disse que se trata de um problema do Chrome, não ligado aos sistemas da Binance. Os utilizadores podem ser afetados se a versão do Chrome for inferior a 146 ou se a correção de segurança do telemóvel for anterior a 5 de agosto de 2025. A Binance recomendou atualizar o Chrome, o Android System WebView e o sistema do telemóvel, e alterar as palavras-passe guardadas no Chrome.",
      "ko": "바이낸스는 안드로이드의 오래된 크롬 버전에 영향을 미치는 취약점이 저장된 로그인과 비밀번호를 노출할 수 있으며, 웹페이지만 열어도 촉발될 수 있다는 보안 권고를 냈습니다. 이는 크롬 문제이며 바이낸스 시스템과는 무관하다고 했습니다. 크롬 버전이 146 미만이거나 휴대폰 보안 패치가 2025년 8월 5일보다 오래되면 영향을 받을 수 있으며, 크롬과 Android System WebView, 휴대폰 시스템을 업데이트하고 크롬에 저장된 비밀번호를 바꾸라고 권고했습니다.",
      "ja": "Binanceは、Android上の古いChromeに影響する脆弱性が、保存されたログイン情報とパスワードを露出させる可能性があり、ウェブページを開くだけで発動し得るとセキュリティ勧告を出しました。これはChromeの問題であり、Binanceのシステムとは無関係だと述べています。Chromeのバージョンが146未満、または端末のセキュリティパッチが2025年8月5日より古い場合に影響を受ける可能性があり、Chrome、Android System WebView、端末システムを更新し、Chromeに保存したパスワードを変更するよう推奨しました。",
      "ru": "Binance выпустила предупреждение о безопасности: уязвимость в устаревших версиях Chrome на Android может раскрыть сохраненные логины и пароли и срабатывает просто при открытии веб-страницы. Компания заявила, что это проблема Chrome, не связанная с системами Binance. Пользователи могут быть затронуты, если версия Chrome ниже 146 или патч безопасности телефона старше 5 августа 2025 года. Binance рекомендовала обновить Chrome, Android System WebView и систему телефона, а также сменить пароли, сохраненные в Chrome.",
      "fa": "بایننس یک هشدار امنیتی منتشر کرد که آسیب‌پذیری در نسخه‌های قدیمی کروم روی اندروید می‌تواند ورودها و گذرواژه‌های ذخیره‌شده را افشا کند و فقط با باز کردن یک صفحه وب فعال شود. گفت این مشکل کروم است و به سیستم‌های بایننس مربوط نیست. اگر نسخه کروم کمتر از ۱۴۶ باشد یا وصله امنیتی گوشی قدیمی‌تر از ۵ اوت ۲۰۲۵ باشد ممکن است تأثیر بپذیرد، و بایننس توصیه کرد کروم، Android System WebView و سیستم گوشی را به‌روز کنید و گذرواژه‌های ذخیره‌شده در کروم را تغییر دهید."
    }
  },
  {
    "id": "binance-2026-12-05-usd1-rewards-renewed",
    "exchange": "binance",
    "date": "2026-12-05",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2128912224542486914",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance renews USD1 rewards with a weekly airdrop and up to 8% estimated APR",
      "zh": "币安重启 USD1 持仓奖励，含每周空投，预估年化最高 8%",
      "fr": "Binance renouvelle les récompenses USD1 avec un airdrop hebdomadaire et jusqu’à 8 % d’APR estimé",
      "pt": "A Binance renova as recompensas USD1 com um airdrop semanal e até 8% de APR estimada",
      "ko": "바이낸스, USD1 보상을 재개해 주간 에어드롭과 최고 연 8% 추정 수익을 제공",
      "ja": "Binance、USD1報酬を再開し週次エアドロップと推定年率最大8%を提供",
      "ru": "Binance возобновляет вознаграждения за USD1: еженедельный аирдроп и до 8% расчетной доходности",
      "fa": "بایننس پاداش USD1 را با ایردراپ هفتگی و نرخ سالانه برآوردی تا ۸٪ تمدید کرد"
    },
    "summary": {
      "en": "Binance said its USD1 rewards campaign has been renewed, with a weekly airdrop and an estimated APR of up to 8% (variable) for users who hold USD1 in any account.",
      "zh": "币安表示已重启 USD1 奖励活动，用户在任意账户持有 USD1 即可获得每周空投，预估年化最高 8%（浮动）。",
      "fr": "Binance a indiqué que sa campagne de récompenses USD1 a été renouvelée, avec un airdrop hebdomadaire et un APR estimé jusqu’à 8 % (variable) pour les utilisateurs qui détiennent de l’USD1 sur n’importe quel compte.",
      "pt": "A Binance disse que a campanha de recompensas USD1 foi renovada, com um airdrop semanal e uma APR estimada de até 8% (variável) para quem detém USD1 em qualquer conta.",
      "ko": "바이낸스는 USD1 보상 캠페인을 재개했으며, 어떤 계정이든 USD1을 보유하면 주간 에어드롭과 최고 연 8%(변동)의 추정 수익률을 받을 수 있다고 밝혔습니다.",
      "ja": "Binanceは、USD1報酬キャンペーンを再開したと述べ、どの口座でもUSD1を保有すれば週次エアドロップを受けられ、推定年率は最大8%（変動）だとしています。",
      "ru": "Binance сообщила, что кампания вознаграждений за USD1 возобновлена: еженедельный аирдроп и расчетная доходность до 8% (переменная) для пользователей, которые держат USD1 на любом счете.",
      "fa": "بایننس گفت کارزار پاداش USD1 تمدید شده است؛ با ایردراپ هفتگی و نرخ سالانه برآوردی تا ۸٪ (متغیر) برای کاربرانی که USD1 را در هر حسابی نگه می‌دارند."
    }
  },
  {
    "id": "binance-2026-12-04-spot-tournament-400-bnb",
    "exchange": "binance",
    "date": "2026-12-04",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2128851827974197632",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance Spot Trading Tournament returns with a 400 BNB prize pool",
      "zh": "币安现货交易赛回归，奖池为 400 BNB",
      "fr": "Le tournoi de trading spot Binance revient avec une cagnotte de 400 BNB",
      "pt": "O torneio de negociação spot da Binance regressa com um prémio de 400 BNB",
      "ko": "바이낸스 현물 거래 토너먼트 재개, 상금 풀 400 BNB",
      "ja": "Binance現物トレーディングトーナメントが再開、賞金総額400 BNB",
      "ru": "Турнир Binance по спотовой торговле возвращается с призовым фондом 400 BNB",
      "fa": "تورنمنت معاملات اسپات بایننس با جایزه ۴۰۰ BNB بازمی‌گردد"
    },
    "summary": {
      "en": "Binance said the Spot Trading Tournament is back, with a total prize pool of 400 BNB in token vouchers for eligible users.",
      "zh": "币安表示，现货交易赛已回归，合资格用户可瓜分总额 400 BNB 的代币券奖池。",
      "fr": "Binance a indiqué que le Spot Trading Tournament est de retour, avec une cagnotte totale de 400 BNB en bons de tokens pour les utilisateurs éligibles.",
      "pt": "A Binance disse que o Spot Trading Tournament está de volta, com um prémio total de 400 BNB em vales de tokens para utilizadores elegíveis.",
      "ko": "바이낸스는 현물 거래 토너먼트가 다시 열렸으며, 자격 있는 사용자가 400 BNB 상당의 토큰 바우처를 나누어 받을 수 있다고 밝혔습니다.",
      "ja": "Binanceは、現物トレーディングトーナメントが再開し、対象ユーザー向けにトークンバウチャーで総額400 BNBの賞金があると述べました。",
      "ru": "Binance сообщила, что турнир по спотовой торговле вернулся, а общий призовой фонд составляет 400 BNB в токен-ваучерах для подходящих пользователей.",
      "fa": "بایننس گفت تورنمنت معاملات اسپات بازگشته است و مجموع جایزه برای کاربران واجد شرایط ۴۰۰ BNB در قالب ووچر توکن است."
    }
  },
  {
    "id": "okx-2026-12-04-outcomes-season-4",
    "exchange": "okx",
    "date": "2026-12-04",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2128874470907711635",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX Outcomes Season 4 is live with more markets and 200,000 USDT in rewards",
      "zh": "OKX Outcomes 第 4 季上线，市场增多，奖池 20 万 USDT",
      "fr": "OKX Outcomes saison 4 est en ligne, avec plus de marchés et 200 000 USDT de récompenses",
      "pt": "A 4.ª temporada do OKX Outcomes está no ar, com mais mercados e 200 000 USDT em recompensas",
      "ko": "OKX Outcomes 시즌 4 오픈, 시장 확대와 20만 USDT 보상",
      "ja": "OKX Outcomesシーズン4が開始、市場が拡大し報酬は20万USDT",
      "ru": "OKX Outcomes, 4-й сезон: больше рынков и 200 000 USDT в наградах",
      "fa": "فصل ۴ اوت‌کامز OKX با بازارهای بیشتر و ۲۰۰ هزار USDT پاداش زنده شد"
    },
    "summary": {
      "en": "OKX said Season 4 of Outcomes is live with more markets and 200,000 in rewards. Users can make calls on US stocks, commodities, macro events, sports and esports, and use free XP to climb weekly and seasonal leaderboards for a share of 200,000 USDT, in eligible regions only.",
      "zh": "OKX 表示，Outcomes 第 4 季已上线，市场范围扩大，奖池为 20 万。用户可对美股、大宗商品、宏观事件、体育和电竞赛事做出判断，并用免费 XP 冲击每周和赛季排行榜，以瓜分 20 万 USDT，仅限合资格地区。",
      "fr": "OKX a indiqué que la saison 4 d’Outcomes est en ligne, avec davantage de marchés et 200 000 de récompenses. Les utilisateurs peuvent prendre position sur des actions américaines, des matières premières, des événements macroéconomiques, le sport et l’esport, et utiliser des XP gratuits pour monter dans les classements hebdomadaires et de saison afin de partager 200 000 USDT, uniquement dans les régions éligibles.",
      "pt": "A OKX disse que a 4.ª temporada do Outcomes está no ar, com mais mercados e 200 000 em recompensas. Os utilizadores podem fazer previsões sobre ações dos EUA, commodities, eventos macro, desporto e esports, e usar XP grátis para subir nos leaderboards semanais e sazonais e partilhar 200 000 USDT, apenas em regiões elegíveis.",
      "ko": "OKX는 Outcomes 시즌 4가 더 많은 시장과 20만 보상과 함께 열렸다고 밝혔습니다. 사용자는 미국 주식, 원자재, 거시 이벤트, 스포츠와 이스포츠에 대해 예측하고, 무료 XP로 주간·시즌 리더보드에 올라 20만 USDT를 나눌 수 있습니다. 자격 있는 지역에 한합니다.",
      "ja": "OKXは、Outcomesのシーズン4がより多くの市場と20万の報酬とともに開始したと述べました。ユーザーは米国株、商品、マクロイベント、スポーツやeスポーツについて予想し、無料XPで週間・シーズンのリーダーボードを上げて20万USDTを分配できます。対象地域のみです。",
      "ru": "OKX сообщила, что 4-й сезон Outcomes запущен: больше рынков и 200 000 в наградах. Пользователи могут делать ставки на акции США, сырье, макрособытия, спорт и киберспорт и использовать бесплатный XP, чтобы подниматься в недельных и сезонных таблицах лидеров и получить долю в 200 000 USDT, только в подходящих регионах.",
      "fa": "OKX گفت فصل ۴ اوت‌کامز با بازارهای بیشتر و ۲۰۰ هزار پاداش زنده است. کاربران می‌توانند روی سهام آمریکا، کالاها، رویدادهای کلان، ورزش و ورزش‌های الکترونیک پیش‌بینی کنند و با XP رایگان در جدول‌های هفتگی و فصلی بالا بروند تا سهمی از ۲۰۰ هزار USDT بگیرند؛ فقط در مناطق واجد شرایط."
    }
  },
  {
    "id": "okx-2026-12-04-usdt-usdc-europe-bonus",
    "exchange": "okx",
    "date": "2026-12-04",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2128829200719057340",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX offers a free USDT-to-USDC conversion and an 8% bonus up to €3,500",
      "zh": "OKX 提供 USDT 免费兑换 USDC，并可获最高 3,500 欧元的 8% 奖励",
      "fr": "OKX propose une conversion USDT vers USDC gratuite et un bonus de 8 % jusqu’à 3 500 €",
      "pt": "A OKX oferece conversão gratuita de USDT para USDC e um bónus de 8% até 3 500 €",
      "ko": "OKX, USDT를 USDC로 무료 전환하고 최대 3,500유로의 8% 보너스를 제공",
      "ja": "OKX、USDTからUSDCへの無料兌換と最大3,500ユーロの8%ボーナスを提供",
      "ru": "OKX предлагает бесплатную конвертацию USDT в USDC и бонус 8% до €3500",
      "fa": "OKX تبدیل رایگان USDT به USDC و پاداش ۸٪ تا ۳٬۵۰۰ یورو ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said users can bring USDT to OKX and convert it to USDC for free to unlock an 8% bonus of up to €3,500. The offer ends on December 10.",
      "zh": "OKX 表示，用户可将 USDT 转入 OKX 并免费兑换为 USDC，以解锁最高 3,500 欧元的 8% 奖励。活动截止日期为 12 月 10 日。",
      "fr": "OKX a indiqué que les utilisateurs peuvent apporter de l’USDT sur OKX et le convertir gratuitement en USDC pour débloquer un bonus de 8 % jusqu’à 3 500 €. L’offre se termine le 10 décembre.",
      "pt": "A OKX disse que os utilizadores podem trazer USDT para a OKX e convertê-lo gratuitamente em USDC para desbloquear um bónus de 8% até 3 500 €. A oferta termina a 10 de dezembro.",
      "ko": "OKX는 USDT를 OKX로 가져와 USDC로 무료 전환하면 최대 3,500유로의 8% 보너스를 받을 수 있다고 밝혔습니다. 혜택은 12월 10일에 종료됩니다.",
      "ja": "OKXは、USDTをOKXに入れ、無料でUSDCに換えれば、最大3,500ユーロの8%ボーナスを解除できると述べました。オファーは12月10日までです。",
      "ru": "OKX сообщила, что пользователи могут перевести USDT на OKX и бесплатно конвертировать его в USDC, чтобы получить бонус 8% до €3500. Предложение действует до 10 декабря.",
      "fa": "OKX گفت کاربران می‌توانند USDT را به OKX بیاورند و رایگان به USDC تبدیل کنند تا پاداش ۸٪ تا ۳٬۵۰۰ یورو آزاد شود. این پیشنهاد در ۱۰ دسامبر به پایان می‌رسد."
    },
    "endsAt": "2026-12-10"
  },
  {
    "id": "okx-2026-12-04-vip-hold-to-earn-usdc",
    "exchange": "okx",
    "date": "2026-12-04",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2128795195290574937",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX launches a 438,000 USDC Hold-to-Earn pool for VIP users",
      "zh": "OKX 为 VIP 用户推出 43.8 万枚 USDC 的 Hold-to-Earn 奖池",
      "fr": "OKX lance une cagnotte Hold-to-Earn de 438 000 USDC pour les utilisateurs VIP",
      "pt": "A OKX lança um fundo Hold-to-Earn de 438 000 USDC para utilizadores VIP",
      "ko": "OKX, VIP 전용 43만 8천 USDC Hold-to-Earn 풀을 출시",
      "ja": "OKX、VIP向けに43万8000 USDCのHold-to-Earnプールを開始",
      "ru": "OKX запускает пул Hold-to-Earn на 438 000 USDC для VIP-пользователей",
      "fa": "OKX یک استخر Hold-to-Earn به ارزش ۴۳۸ هزار USDC برای کاربران VIP راه‌اندازی کرد"
    },
    "summary": {
      "en": "OKX said it has launched a 438,000 USDC Hold-to-Earn pool for VIP users. To take part, users hold at least 10,000 USDC in a trading or Simple Earn account and trade at least $1,000 on eligible USDC pairs. There is no lock-up or subscription, and daily USDC balances determine each user’s share.",
      "zh": "OKX 表示为 VIP 用户推出了 43.8 万枚 USDC 的 Hold-to-Earn 奖池。参与需在交易账户或简单赚币账户中持有至少 1 万枚 USDC，并在合资格的 USDC 交易对上交易至少 1,000 美元。无需锁仓或额外报名，每日 USDC 余额决定各自份额。",
      "fr": "OKX a indiqué avoir lancé une cagnotte Hold-to-Earn de 438 000 USDC réservée aux VIP. Pour participer, il faut détenir au moins 10 000 USDC sur un compte de trading ou Simple Earn et négocier au moins 1 000 $ sur des paires USDC éligibles. Il n’y a ni lock-up ni souscription, et les soldes USDC quotidiens déterminent la part de chacun.",
      "pt": "A OKX disse ter lançado um fundo Hold-to-Earn de 438 000 USDC para VIPs. Para participar, é preciso deter pelo menos 10 000 USDC numa conta de negociação ou Simple Earn e negociar pelo menos 1 000 $ em pares USDC elegíveis. Não há bloqueio nem subscrição, e os saldos diários de USDC determinam a parte de cada um.",
      "ko": "OKX는 VIP 사용자를 위한 43만 8천 USDC Hold-to-Earn 풀을 시작했다고 밝혔습니다. 참여하려면 거래 또는 심플 언 계좌에 1만 USDC 이상을 보유하고, 대상 USDC 페어에서 최소 1,000달러를 거래해야 합니다. 락업이나 별도 신청은 없고, 일별 USDC 잔액이 몫을 결정합니다.",
      "ja": "OKXは、VIPユーザー向けに43万8000 USDCのHold-to-Earnプールを開始したと述べました。参加には、取引口座またはSimple Earn口座で1万USDC以上を保有し、対象のUSDCペアで少なくとも1,000ドルを取引する必要があります。ロックアップや申し込みはなく、日々のUSDC残高が各自の取り分を決めます。",
      "ru": "OKX сообщила, что запустила пул Hold-to-Earn на 438 000 USDC для VIP. Чтобы участвовать, нужно держать не менее 10 000 USDC на торговом счете или в Simple Earn и провести сделки не менее чем на $1000 по подходящим парам USDC. Блокировки и подписки нет, а долю определяет дневной остаток USDC.",
      "fa": "OKX گفت یک استخر Hold-to-Earn به ارزش ۴۳۸ هزار USDC برای کاربران VIP راه‌اندازی کرده است. برای شرکت باید دست‌کم ۱۰ هزار USDC در حساب معاملاتی یا Simple Earn نگه داشت و دست‌کم ۱٬۰۰۰ دلار در جفت‌های واجد شرایط USDC معامله کرد. قفل یا اشتراک نیست و مانده روزانه USDC سهم هر کاربر را تعیین می‌کند."
    }
  },
  {
    "id": "okx-2026-12-04-card-us-subscription-cashback",
    "exchange": "okx",
    "date": "2026-12-04",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2128572496110575690",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX Card in the US offers 50% cashback on Netflix, OpenAI and Claude, up to $20 a month",
      "zh": "美国 OKX 卡对 Netflix、OpenAI 与 Claude 消费返现 50%，每月最高 20 美元",
      "fr": "La carte OKX aux États-Unis offre 50 % de cashback sur Netflix, OpenAI et Claude, jusqu’à 20 $ par mois",
      "pt": "O cartão OKX nos EUA oferece 50% de cashback em Netflix, OpenAI e Claude, até 20 $ por mês",
      "ko": "미국 OKX 카드, Netflix·OpenAI·Claude 결제에 50% 캐시백, 월 최대 20달러",
      "ja": "米国のOKXカード、Netflix・OpenAI・Claude利用で50%キャッシュバック、月最大20ドル",
      "ru": "OKX Card в США дает 50% кэшбэка на Netflix, OpenAI и Claude, до $20 в месяц",
      "fa": "کارت OKX در آمریکا برای نت‌فلیکس، OpenAI و Claude پنجاه درصد کش‌بک می‌دهد، تا ۲۰ دلار در ماه"
    },
    "summary": {
      "en": "OKX said OKX Card now pays 50% back, up to $20 a month, on Netflix, OpenAI and Claude, and that the offer is now live in the US.",
      "zh": "OKX 表示，OKX 卡现已对 Netflix、OpenAI 和 Claude 的消费返还 50%，每月最高 20 美元，该优惠已在美国上线。",
      "fr": "OKX a indiqué que la carte OKX rembourse désormais 50 %, jusqu’à 20 $ par mois, sur Netflix, OpenAI et Claude, et que l’offre est désormais disponible aux États-Unis.",
      "pt": "A OKX disse que o cartão OKX agora devolve 50%, até 20 $ por mês, em Netflix, OpenAI e Claude, e que a oferta já está ativa nos EUA.",
      "ko": "OKX는 OKX 카드가 이제 Netflix, OpenAI, Claude 결제에 대해 월 최대 20달러까지 50%를 돌려주며, 이 혜택이 미국에서 시작됐다고 밝혔습니다.",
      "ja": "OKXは、OKXカードがNetflix、OpenAI、Claudeの利用に対して月最大20ドルまで50%を還元するようになり、この特典は米国で提供開始されたと述べました。",
      "ru": "OKX сообщила, что OKX Card теперь возвращает 50%, до $20 в месяц, по тратам на Netflix, OpenAI и Claude, и что предложение уже доступно в США.",
      "fa": "OKX گفت کارت OKX اکنون برای نت‌فلیکس، OpenAI و Claude ۵۰٪ بازمی‌گرداند، تا ۲۰ دلار در ماه، و این پیشنهاد اکنون در آمریکا فعال است."
    }
  },
  {
    "id": "binance-2026-12-03-margin-usdc-6apr",
    "exchange": "binance",
    "date": "2026-12-03",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2128459251483803668",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance offers up to 6% APR on new incremental USDC margin deposits",
      "zh": "币安为新增 USDC 保证金存款提供最高 6% 年化奖励",
      "fr": "Binance propose jusqu’à 6 % d’APR sur les nouveaux dépôts USDC incrémentaux en marge",
      "pt": "A Binance oferece até 6% de APR em novos depósitos incrementais de USDC em margem",
      "ko": "바이낸스, 신규 증액 USDC 마진 예치에 최고 연 6% 제공",
      "ja": "Binance、証拠金への新規増加分USDC預金に最大年率6%",
      "ru": "Binance предлагает до 6% годовых на новые дополнительные депозиты USDC в марже",
      "fa": "بایننس برای سپرده‌های افزایشی جدید USDC در حساب مارجین تا ۶٪ نرخ سالانه می‌دهد"
    },
    "summary": {
      "en": "Binance said users can earn up to 6% APR on new incremental USDC deposits in Futures and Portfolio Margin accounts, with up to $117,000 in rewards per user.",
      "zh": "币安表示，用户在合约及投资组合保证金账户中新增的 USDC 存款可获得最高 6% 年化奖励，每位用户奖励上限为 11.7 万美元。",
      "fr": "Binance a indiqué que les utilisateurs peuvent gagner jusqu’à 6 % d’APR sur les nouveaux dépôts USDC incrémentaux des comptes Futures et Portfolio Margin, avec jusqu’à 117 000 $ de récompenses par utilisateur.",
      "pt": "A Binance disse que os utilizadores podem ganhar até 6% de APR em novos depósitos incrementais de USDC nas contas de Futures e Portfolio Margin, com até 117 000 $ em recompensas por utilizador.",
      "ko": "바이낸스는 선물 및 포트폴리오 마진 계정의 신규 증액 USDC 예치에 대해 최고 연 6%를 받을 수 있으며, 사용자당 보상은 최대 11만 7천 달러라고 밝혔습니다.",
      "ja": "Binanceは、先物およびポートフォリオ証拠金口座への新規増加分USDC預金で最大年率6%を得られ、ユーザーあたりの報酬上限は11万7000ドルだと述べました。",
      "ru": "Binance сообщила, что пользователи могут получать до 6% годовых на новые дополнительные депозиты USDC на счетах Futures и Portfolio Margin, с вознаграждением до $117 000 на пользователя.",
      "fa": "بایننس گفت کاربران می‌توانند روی سپرده‌های افزایشی جدید USDC در حساب‌های فیوچرز و Portfolio Margin تا ۶٪ نرخ سالانه بگیرند، با پاداشی تا ۱۱۷ هزار دلار برای هر کاربر."
    }
  },
  {
    "id": "okx-2026-12-03-smart-portfolio-bot",
    "exchange": "okx",
    "date": "2026-12-03",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2128406423402914189",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX upgrades its Smart Portfolio bot to include stocks, gold, ETFs and stablecoins",
      "zh": "OKX 升级智能投资组合机器人，纳入代币化股票、黄金、ETF 与稳定币",
      "fr": "OKX met à niveau son bot Smart Portfolio pour inclure actions, or, ETF et stablecoins",
      "pt": "A OKX atualiza o bot Smart Portfolio para incluir ações, ouro, ETFs e stablecoins",
      "ko": "OKX, 스마트 포트폴리오 봇을 업그레이드해 주식·금·ETF·스테이블코인을 포함",
      "ja": "OKX、Smart Portfolioボットをアップグレードし株式・金・ETF・ステーブルコインに対応",
      "ru": "OKX обновила бота Smart Portfolio: теперь в него входят акции, золото, ETF и стейблкоины",
      "fa": "OKX ربات Smart Portfolio را ارتقا داد تا سهام، طلا، ETF و استیبل‌کوین را شامل شود"
    },
    "summary": {
      "en": "OKX said its upgraded Smart Portfolio bot brings crypto, tokenized stocks, gold, ETFs and stablecoins into one automated portfolio. Users set the allocation and the bot puts it to work.",
      "zh": "OKX 表示，升级后的智能投资组合机器人可将加密货币、代币化股票、黄金、ETF 和稳定币纳入同一个自动投资组合。用户设定配置比例，由机器人执行。",
      "fr": "OKX a indiqué que son bot Smart Portfolio mis à niveau rassemble crypto, actions tokenisées, or, ETF et stablecoins dans un portefeuille automatisé. L’utilisateur définit l’allocation, le bot la met en œuvre.",
      "pt": "A OKX disse que o bot Smart Portfolio atualizado reúne cripto, ações tokenizadas, ouro, ETFs e stablecoins num portfólio automatizado. O utilizador define a alocação e o bot põe-na a trabalhar.",
      "ko": "OKX는 업그레이드된 스마트 포트폴리오 봇이 암호화폐, 토큰화 주식, 금, ETF, 스테이블코인을 하나의 자동 포트폴리오에 담는다고 밝혔습니다. 사용자가 배분을 정하면 봇이 실행합니다.",
      "ja": "OKXは、アップグレードしたSmart Portfolioボットが、暗号資産、トークン化株式、金、ETF、ステーブルコインを一つの自動ポートフォリオにまとめると述べました。配分は利用者が決め、ボットが実行します。",
      "ru": "OKX сообщила, что обновленный бот Smart Portfolio объединяет криптовалюту, токенизированные акции, золото, ETF и стейблкоины в одном автоматизированном портфеле. Пользователь задает распределение, бот приводит его в действие.",
      "fa": "OKX گفت ربات ارتقایافته Smart Portfolio رمزارز، سهام توکنیزه، طلا، ETF و استیبل‌کوین را در یک پرتفوی خودکار گرد می‌آورد. کاربر تخصیص را تعیین می‌کند و ربات آن را اجرا می‌کند."
    }
  },
  {
    "id": "binance-2026-12-02-bitgo-hack-recovery",
    "exchange": "binance",
    "date": "2026-12-02",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2128121537773576601",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance says it has received funds from BitGo in the hack recovery",
      "zh": "币安称已从 BitGo 收到资金，开始追回黑客事件中被冻结的资产",
      "fr": "Binance indique avoir reçu des fonds de BitGo dans le cadre de la récupération après le piratage",
      "pt": "A Binance diz ter recebido fundos da BitGo no âmbito da recuperação do ataque",
      "ko": "바이낸스, 해킹으로 동결된 자산 회수를 시작하며 BitGo로부터 자금을 받았다고 밝혀",
      "ja": "Binance、ハッキングで凍結された資産の回収を開始しBitGoから資金を受領したと発表",
      "ru": "Binance сообщила, что получила средства от BitGo в ходе возврата активов после взлома",
      "fa": "بایننس گفت در جریان بازیابی هک، وجوهی از BitGo دریافت کرده است"
    },
    "summary": {
      "en": "Binance said it has received funds from BitGo as it begins recovering assets frozen in the hack, and that it is working with its partners to see the process through.",
      "zh": "币安表示，已从 BitGo 收到资金，开始追回黑客事件中被冻结的资产，并将与合作方继续推进相关流程。",
      "fr": "Binance a indiqué avoir reçu des fonds de BitGo alors qu’elle commence à récupérer des actifs gelés lors du piratage, et qu’elle travaille avec ses partenaires pour mener le processus à terme.",
      "pt": "A Binance disse ter recebido fundos da BitGo ao começar a recuperar ativos congelados no ataque, e que está a trabalhar com os parceiros para concluir o processo.",
      "ko": "바이낸스는 해킹으로 동결된 자산 회수를 시작하면서 BitGo로부터 자금을 받았으며, 파트너와 함께 이 과정을 끝까지 진행하고 있다고 밝혔습니다.",
      "ja": "Binanceは、ハッキングで凍結された資産の回収を開始するにあたりBitGoから資金を受領したと述べ、パートナーと協力して手続きを進めるとしています。",
      "ru": "Binance сообщила, что получила средства от BitGo, приступая к возврату активов, замороженных в ходе взлома, и работает с партнерами, чтобы довести процесс до конца.",
      "fa": "بایننس گفت هم‌زمان با آغاز بازیابی دارایی‌های منجمدشده در هک، وجوهی از BitGo دریافت کرده و با شرکای خود برای تکمیل این فرایند همکاری می‌کند."
    }
  },
  {
    "id": "binance-2026-12-02-spot-tournament-s13-mmt",
    "exchange": "binance",
    "date": "2026-12-02",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2128104978371805297",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance Spot Trading Tournament Season 13 offers up to 1,000,000 MMT",
      "zh": "币安现货交易赛第 13 季奖池最高 100 万枚 MMT",
      "fr": "Le tournoi de trading spot Binance, saison 13, offre jusqu’à 1 000 000 MMT",
      "pt": "A 13.ª temporada do torneio de negociação spot da Binance oferece até 1 000 000 MMT",
      "ko": "바이낸스 현물 거래 토너먼트 시즌 13, 최고 100만 MMT 제공",
      "ja": "Binance現物トレーディングトーナメント第13シーズン、最大100万MMT",
      "ru": "13-й сезон турнира Binance по спотовой торговле предлагает до 1 000 000 MMT",
      "fa": "فصل ۱۳ تورنمنت معاملات اسپات بایننس تا ۱٬۰۰۰٬۰۰۰ MMT جایزه می‌دهد"
    },
    "summary": {
      "en": "Binance said Season 13 of the Spot Trading Tournament is here, and users can trade eligible spot pairs for a chance to share up to 1,000,000 MMT in token vouchers.",
      "zh": "币安表示，现货交易赛第 13 季已开启，用户交易合资格现货交易对，即有机会瓜分最高 100 万枚 MMT 代币券。",
      "fr": "Binance a indiqué que la saison 13 du Spot Trading Tournament est lancée, et que les utilisateurs peuvent négocier des paires spot éligibles pour avoir une chance de partager jusqu’à 1 000 000 MMT en bons de tokens.",
      "pt": "A Binance disse que a 13.ª temporada do Spot Trading Tournament chegou, e os utilizadores podem negociar pares spot elegíveis para ter a hipótese de partilhar até 1 000 000 MMT em vales de tokens.",
      "ko": "바이낸스는 현물 거래 토너먼트 시즌 13이 시작되었으며, 대상 현물 페어를 거래하면 최대 100만 MMT 토큰 바우처를 나눌 기회가 있다고 밝혔습니다.",
      "ja": "Binanceは、現物トレーディングトーナメント第13シーズンが始まり、対象の現物ペアを取引すれば最大100万MMTのトークンバウチャーを分配するチャンスがあると述べました。",
      "ru": "Binance сообщила, что стартовал 13-й сезон турнира по спотовой торговле, и пользователи могут торговать подходящими спотовыми парами, чтобы получить шанс разделить до 1 000 000 MMT в токен-ваучерах.",
      "fa": "بایننس گفت فصل ۱۳ تورنمنت معاملات اسپات آغاز شده و کاربران می‌توانند جفت‌های اسپات واجد شرایط را معامله کنند تا شانس سهیم شدن در حداکثر ۱٬۰۰۰٬۰۰۰ MMT به‌صورت ووچر توکن را داشته باشند."
    }
  },
  {
    "id": "okx-2026-12-02-nvda-trade-to-earn",
    "exchange": "okx",
    "date": "2026-12-02",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2128089300197843117",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX offers a 100,000 USDT Trade-to-Earn pool on NVDAUSDT perpetuals",
      "zh": "OKX 推出 NVDAUSDT 永续合约交易赢奖，奖池 10 万 USDT",
      "fr": "OKX propose une cagnotte Trade-to-Earn de 100 000 USDT sur les perpétuels NVDAUSDT",
      "pt": "A OKX oferece um fundo Trade-to-Earn de 100 000 USDT nos perpétuos NVDAUSDT",
      "ko": "OKX, NVDAUSDT 퍼프 거래로 10만 USDT Trade-to-Earn 풀 제공",
      "ja": "OKX、NVDAUSDT無期限先物のTrade to Earnで10万USDTの報酬プール",
      "ru": "OKX предлагает пул Trade-to-Earn на 100 000 USDT по бессрочным контрактам NVDAUSDT",
      "fa": "OKX یک استخر Trade-to-Earn به ارزش ۱۰۰ هزار USDT روی پرپچوال NVDAUSDT ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said users can trade NVDAUSDT perpetuals with a 3x early-bird multiplier and compete for a share of 100,000 USDT, via Flash Earn’s Trade to Earn in the OKX app.",
      "zh": "OKX 表示，用户可交易 NVDAUSDT 永续合约，享受 3 倍早鸟倍数，并竞逐 10 万 USDT 奖池。入口为 OKX 应用中的 Flash Earn → Trade to Earn。",
      "fr": "OKX a indiqué que les utilisateurs peuvent trader les perpétuels NVDAUSDT avec un multiplicateur early-bird de 3x et rivaliser pour une part de 100 000 USDT, via Flash Earn → Trade to Earn dans l’application OKX.",
      "pt": "A OKX disse que os utilizadores podem negociar perpétuos NVDAUSDT com um multiplicador early-bird de 3x e competir por uma parte de 100 000 USDT, através de Flash Earn → Trade to Earn na aplicação OKX.",
      "ko": "OKX는 NVDAUSDT 퍼프를 거래하면 3배 얼리버드 배수가 적용되고, 10만 USDT를 나눠 받을 수 있다고 밝혔습니다. OKX 앱의 Flash Earn → Trade to Earn에서 참여합니다.",
      "ja": "OKXは、NVDAUSDTの無期限先物を取引すると3倍のアーリーバード倍率が適用され、10万USDTを分配する競争に参加できると述べました。OKXアプリのFlash Earn → Trade to Earnから利用できます。",
      "ru": "OKX сообщила, что пользователи могут торговать бессрочными контрактами NVDAUSDT с ранним множителем 3x и претендовать на долю в 100 000 USDT через Flash Earn → Trade to Earn в приложении OKX.",
      "fa": "OKX گفت کاربران می‌توانند پرپچوال NVDAUSDT را با ضریب زودهنگام ۳ برابر معامله کنند و برای سهمی از ۱۰۰ هزار USDT رقابت کنند؛ از مسیر Flash Earn و سپس Trade to Earn در اپلیکیشن OKX."
    }
  },
  {
    "id": "binance-2026-12-02-monad-listing",
    "exchange": "binance",
    "date": "2026-12-02",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2128021590768337015",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance will list Monad (MON) with the Seed Tag",
      "zh": "币安将上线 Monad（MON），并加注 Seed 标签",
      "fr": "Binance va lister Monad (MON) avec le tag Seed",
      "pt": "A Binance vai listar a Monad (MON) com a etiqueta Seed",
      "ko": "바이낸스, 시드 태그와 함께 모나드(MON)를 상장할 예정",
      "ja": "Binance、Monad（MON）をSeedタグ付きで上場へ",
      "ru": "Binance внесет Monad (MON) в листинг с меткой Seed",
      "fa": "بایننس موناد (MON) را با برچسب Seed فهرست خواهد کرد"
    },
    "summary": {
      "en": "Binance said it will list Monad (MON) with the Seed Tag applied.",
      "zh": "币安表示将上线 Monad（MON），并为其加注 Seed 标签。",
      "fr": "Binance a indiqué qu’elle listerait Monad (MON) avec le tag Seed.",
      "pt": "A Binance disse que vai listar a Monad (MON) com a etiqueta Seed aplicada.",
      "ko": "바이낸스는 모나드(MON)를 상장하며 시드 태그를 적용할 예정이라고 밝혔습니다.",
      "ja": "Binanceは、Monad（MON）をSeedタグ付きで上場すると述べました。",
      "ru": "Binance сообщила, что внесет Monad (MON) в листинг с применением метки Seed.",
      "fa": "بایننس گفت موناد (MON) را با اعمال برچسب Seed فهرست خواهد کرد."
    }
  },
  {
    "id": "binance-2026-12-01-tencent-minimax-zhipu-bstocks",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2127734617511731249",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance lists Tencent, MiniMax and Zhipu bStocks, with zero maker fees until 31 December",
      "zh": "币安上线腾讯、MiniMax 与智谱 bStocks，合资格交易对零挂单费率至 12 月 31 日",
      "fr": "Binance liste les bStocks Tencent, MiniMax et Zhipu, avec des frais maker à zéro jusqu’au 31 décembre",
      "pt": "A Binance lista os bStocks da Tencent, MiniMax e Zhipu, com taxa maker zero até 31 de dezembro",
      "ko": "바이낸스, 텐센트·MiniMax·Zhipu bStocks 상장, 12월 31일까지 지정가 수수료 면제",
      "ja": "Binance、Tencent・MiniMax・ZhipuのbStocksを上場、12月31日までメーカー手数料無料",
      "ru": "Binance добавляет bStocks Tencent, MiniMax и Zhipu, нулевая комиссия мейкера до 31 декабря",
      "fa": "بایننس bStockهای تنسنت، MiniMax و Zhipu را فهرست کرد، با کارمزد میکر صفر تا ۳۱ دسامبر"
    },
    "summary": {
      "en": "Binance said Tencent, MiniMax and Z.AI bStocks are now available on Binance Spot and Convert as TENCENTB/USDT, MINIMAXB/USDT and ZHIPUB/USDT, with 24/7 access and 1:1 free, instant exchange for the actual stocks. It also said eligible bStocks trading pairs have zero maker fees until December 31, 2026.",
      "zh": "币安表示，腾讯、MiniMax 和智谱（Z.AI）的 bStocks 已在币安现货和闪兑上线，交易对为 TENCENTB/USDT、MINIMAXB/USDT 和 ZHIPUB/USDT，支持全天候交易，并可 1:1 免费即时兑换为对应股票。合资格 bStocks 交易对的挂单费率减免至 2026 年 12 月 31 日。",
      "fr": "Binance a indiqué que les bStocks Tencent, MiniMax et Z.AI sont désormais disponibles au comptant et en Convert sous les paires TENCENTB/USDT, MINIMAXB/USDT et ZHIPUB/USDT, avec un accès 24h/24 et un échange 1:1 gratuit et instantané contre les actions réelles. Elle a aussi indiqué que les paires bStocks éligibles bénéficient de frais maker nuls jusqu’au 31 décembre 2026.",
      "pt": "A Binance disse que os bStocks da Tencent, MiniMax e Z.AI já estão disponíveis no Spot e no Convert como TENCENTB/USDT, MINIMAXB/USDT e ZHIPUB/USDT, com acesso 24/7 e troca 1:1 gratuita e instantânea pelas ações reais. Também disse que os pares bStocks elegíveis têm taxa maker zero até 31 de dezembro de 2026.",
      "ko": "바이낸스는 텐센트, MiniMax, Z.AI(Zhipu) bStocks가 현물과 컨버트에서 TENCENTB/USDT, MINIMAXB/USDT, ZHIPUB/USDT로 거래되며, 연중무휴 접근과 실제 주식으로의 1:1 무료 즉시 교환이 가능하다고 밝혔습니다. 대상 bStocks 거래쌍은 2026년 12월 31일까지 지정가 수수료가 없습니다.",
      "ja": "Binanceは、Tencent、MiniMax、Z.AI（Zhipu）のbStocksが現物とConvertでTENCENTB/USDT、MINIMAXB/USDT、ZHIPUB/USDTとして利用可能になり、24時間取引と実株への1:1無料即時交換に対応すると述べました。対象のbStocks取引ペアは2026年12月31日までメーカー手数料が無料です。",
      "ru": "Binance сообщила, что bStocks Tencent, MiniMax и Z.AI доступны на споте и в Convert как TENCENTB/USDT, MINIMAXB/USDT и ZHIPUB/USDT, с круглосуточным доступом и бесплатным мгновенным обменом 1:1 на соответствующие акции. Также она сообщила, что для подходящих пар bStocks комиссия мейкера равна нулю до 31 декабря 2026 года.",
      "fa": "بایننس گفت bStockهای تنسنت، MiniMax و Z.AI اکنون در اسپات و Convert به‌صورت TENCENTB/USDT، MINIMAXB/USDT و ZHIPUB/USDT در دسترس‌اند، با دسترسی شبانه‌روزی و تبدیل رایگان و فوری ۱:۱ به سهام واقعی. همچنین گفت جفت‌های واجد شرایط bStocks تا ۳۱ دسامبر ۲۰۲۶ کارمزد میکر صفر دارند."
    }
  },
  {
    "id": "binance-2026-12-01-withdrawals-outage-resolved",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2127789683791061338",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance resolves a technical issue that briefly affected withdrawals",
      "zh": "币安已解决导致提现短暂受影响的技术故障",
      "fr": "Binance résout un incident technique qui a brièvement affecté les retraits",
      "pt": "A Binance resolve um problema técnico que afetou brevemente os levantamentos",
      "ko": "바이낸스, 출금에 잠깐 영향을 준 기술 장애를 해결",
      "ja": "Binance、出金に一時影響した技術的な不具合を解消",
      "ru": "Binance устранила технический сбой, который ненадолго затронул выводы",
      "fa": "بایننس مشکل فنی را که برای مدتی کوتاه برداشت‌ها را مختل کرده بود برطرف کرد"
    },
    "summary": {
      "en": "Binance said it experienced a technical issue affecting withdrawals, then later said the issue had been resolved and all withdrawal requests, including the backlog, had been fully cleared.",
      "zh": "币安先是表示提现受到技术故障影响，随后宣布故障已解决，包括积压订单在内的全部提现请求均已处理完毕。",
      "fr": "Binance a d’abord indiqué qu’un incident technique affectait les retraits, puis a ensuite déclaré que le problème était résolu et que toutes les demandes de retrait, y compris l’arriéré, avaient été entièrement traitées.",
      "pt": "A Binance disse ter sofrido um problema técnico que afetava os levantamentos e, mais tarde, informou que o problema tinha sido resolvido e que todos os pedidos de levantamento, incluindo o acumulado, tinham sido totalmente processados.",
      "ko": "바이낸스는 출금에 영향을 주는 기술 장애가 있었다고 한 뒤, 장애가 해결되었고 적체분을 포함한 모든 출금 요청이 모두 처리되었다고 밝혔습니다.",
      "ja": "Binanceは、出金に影響する技術的な不具合が発生したと発表したあと、不具合は解消され、滞留分を含むすべての出金依頼が処理済みになったと述べました。",
      "ru": "Binance сначала сообщила о техническом сбое, затронувшем выводы, а затем заявила, что проблема устранена и все заявки на вывод, включая накопившиеся, полностью обработаны.",
      "fa": "بایننس گفت مشکل فنی‌ای برداشت‌ها را تحت تأثیر قرار داده، سپس اعلام کرد مشکل برطرف شده و همه درخواست‌های برداشت، از جمله موارد معوق، به‌طور کامل تسویه شده است."
    }
  },
  {
    "id": "okx-2026-12-01-x-drops-concrete-europe",
    "exchange": "okx",
    "date": "2026-12-01",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2127772247980929125",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX Europe X Drops Club offers 1.5 million CT with Concrete through 6 December",
      "zh": "OKX 欧洲 X Drops Club 与 Concrete 合作推出 150 万枚 CT 奖励，截止 12 月 6 日",
      "fr": "Le X Drops Club d’OKX Europe offre 1,5 million de CT avec Concrete jusqu’au 6 décembre",
      "pt": "O X Drops Club da OKX Europa oferece 1,5 milhões de CT com a Concrete até 6 de dezembro",
      "ko": "OKX 유럽 X Drops Club, Concrete와 함께 12월 6일까지 150만 CT 보상",
      "ja": "OKXヨーロッパのX Drops Club、Concreteと150万CTを12月6日まで提供",
      "ru": "X Drops Club OKX в Европе предлагает 1,5 млн CT совместно с Concrete до 6 декабря",
      "fa": "باشگاه X Drops اروپای OKX تا ۶ دسامبر ۱٫۵ میلیون CT با Concrete ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said a new X Drops Club with Concrete has launched in Europe. Users can trade CT, ZEC, HYPE, ENA, PEPE, NEAR, LIT, DOGE, LINK or TAO for a share of 1.5 million CT, with CT trades counting 3×, through 6 December.",
      "zh": "OKX 表示，与 Concrete 合作的新一期 X Drops Club 已在欧洲上线。用户交易 CT、ZEC、HYPE、ENA、PEPE、NEAR、LIT、DOGE、LINK 或 TAO 即可瓜分 150 万枚 CT，其中 CT 交易按 3 倍计算，活动截至 12 月 6 日。",
      "fr": "OKX a indiqué qu’un nouveau X Drops Club avec Concrete a été lancé en Europe. Les utilisateurs peuvent trader CT, ZEC, HYPE, ENA, PEPE, NEAR, LIT, DOGE, LINK ou TAO pour partager 1,5 million de CT, les transactions en CT comptant triple, jusqu’au 6 décembre.",
      "pt": "A OKX disse que um novo X Drops Club com a Concrete foi lançado na Europa. Os utilizadores podem negociar CT, ZEC, HYPE, ENA, PEPE, NEAR, LIT, DOGE, LINK ou TAO para partilhar 1,5 milhões de CT, com as operações em CT a contar 3×, até 6 de dezembro.",
      "ko": "OKX는 Concrete와 함께하는 새로운 X Drops Club이 유럽에서 시작됐다고 밝혔습니다. CT, ZEC, HYPE, ENA, PEPE, NEAR, LIT, DOGE, LINK 또는 TAO를 거래하면 150만 CT를 나눌 수 있으며, CT 거래는 3배로 계산됩니다. 기한은 12월 6일입니다.",
      "ja": "OKXは、Concreteとの新しいX Drops Clubがヨーロッパで始まったと述べました。CT、ZEC、HYPE、ENA、PEPE、NEAR、LIT、DOGE、LINK、TAOを取引すると150万CTを分配でき、CT取引は3倍で計算されます。期限は12月6日です。",
      "ru": "OKX сообщила, что в Европе запущен новый X Drops Club совместно с Concrete. Пользователи могут торговать CT, ZEC, HYPE, ENA, PEPE, NEAR, LIT, DOGE, LINK или TAO, чтобы получить долю в 1,5 млн CT, при этом сделки с CT учитываются с коэффициентом 3×, до 6 декабря.",
      "fa": "OKX گفت باشگاه جدید X Drops با Concrete در اروپا راه‌اندازی شده است. کاربران می‌توانند CT، ZEC، HYPE، ENA، PEPE، NEAR، LIT، DOGE، LINK یا TAO را معامله کنند تا سهمی از ۱٫۵ میلیون CT بگیرند؛ معاملات CT سه برابر محاسبه می‌شود. مهلت تا ۶ دسامبر است."
    },
    "endsAt": "2026-12-06"
  },
  {
    "id": "binance-2026-12-01-trading-tournament-championship",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2127704406212714802",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance Trading Tournament Championship offers up to $2.4 million in vouchers",
      "zh": "币安交易锦标赛上线，奖池最高 240 万美元代币券",
      "fr": "Le Trading Tournament Championship de Binance offre jusqu’à 2,4 millions de dollars en bons",
      "pt": "O Trading Tournament Championship da Binance oferece até 2,4 milhões de dólares em vales",
      "ko": "바이낸스 트레이딩 토너먼트 챔피언십, 최고 240만 달러 바우처 제공",
      "ja": "Binance Trading Tournament Championship、最大240万ドル相当のバウチャー",
      "ru": "Чемпионат Binance Trading Tournament предлагает до $2,4 млн в ваучерах",
      "fa": "قهرمانی تورنمنت معاملاتی بایننس تا ۲٫۴ میلیون دلار ووچر جایزه می‌دهد"
    },
    "summary": {
      "en": "Binance said the Trading Tournament Championship is officially live. Users can team up, go solo, or go live on Binance Square for a chance to share up to $2.4 million in token vouchers.",
      "zh": "币安表示，交易锦标赛已正式开启。用户可组队、单人或在币安广场直播参赛，以竞逐最高 240 万美元的代币券奖池。",
      "fr": "Binance a indiqué que le Trading Tournament Championship est officiellement lancé. Les utilisateurs peuvent former une équipe, participer en solo ou passer en direct sur Binance Square pour avoir une chance de partager jusqu’à 2,4 millions de dollars en bons de tokens.",
      "pt": "A Binance disse que o Trading Tournament Championship está oficialmente no ar. Os utilizadores podem formar equipa, participar a solo ou transmitir em direto no Binance Square para ter a hipótese de partilhar até 2,4 milhões de dólares em vales de tokens.",
      "ko": "바이낸스는 트레이딩 토너먼트 챔피언십이 정식 시작됐다고 밝혔습니다. 사용자는 팀을 짜거나, 혼자 참가하거나, 바이낸스 스퀘어에서 라이브로 참여해 최대 240만 달러 상당의 토큰 바우처를 나눌 수 있습니다.",
      "ja": "Binanceは、Trading Tournament Championshipが正式に開始したと述べました。ユーザーはチームを組む、一人で参加する、またはBinance Squareでライブ配信することで、最大240万ドル相当のトークンバウチャーを分配するチャンスがあります。",
      "ru": "Binance сообщила, что чемпионат Trading Tournament Championship официально стартовал. Пользователи могут объединиться в команду, участвовать в одиночку или выйти в эфир на Binance Square, чтобы получить шанс разделить до $2,4 млн в токен-ваучерах.",
      "fa": "بایننس گفت قهرمانی تورنمنت معاملاتی به‌طور رسمی زنده است. کاربران می‌توانند تیم تشکیل دهند، انفرادی شرکت کنند یا در Binance Square زنده پخش کنند تا شانس سهیم شدن در حداکثر ۲٫۴ میلیون دلار ووچر توکن را داشته باشند."
    }
  },
  {
    "id": "okx-2026-12-01-vip-status-matching",
    "exchange": "okx",
    "date": "2026-12-01",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2127666876058861905",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX offers VIP Status Matching for lower trading fees",
      "zh": "OKX 推出 VIP 等级匹配，获批后可享更低交易手续费",
      "fr": "OKX propose un appariement de statut VIP pour des frais de trading plus bas",
      "pt": "A OKX oferece correspondência de estatuto VIP para comissões de negociação mais baixas",
      "ko": "OKX, 더 낮은 거래 수수료를 위한 VIP 등급 매칭을 제공",
      "ja": "OKX、取引手数料引き下げのためのVIPステータスマッチングを提供",
      "ru": "OKX предлагает сопоставление VIP-статуса для снижения торговых комиссий",
      "fa": "OKX برای کارمزد معاملات پایین‌تر، تطبیق وضعیت VIP ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said users who are VIPs elsewhere, or who meet its volume or asset requirements, can apply for VIP Status Matching with proof of eligibility to access lower trading fees if approved.",
      "zh": "OKX 表示，已在其他平台拥有 VIP 身份，或满足其交易量或资产要求的用户，可提交资格证明申请 VIP 等级匹配，获批后可享受更低的交易手续费。",
      "fr": "OKX a indiqué que les utilisateurs déjà VIP ailleurs, ou qui remplissent ses conditions de volume ou d’actifs, peuvent demander un appariement de statut VIP en fournissant une preuve d’éligibilité, afin d’accéder à des frais de trading plus bas s’ils sont approuvés.",
      "pt": "A OKX disse que os utilizadores que já são VIP noutro lado, ou que cumprem os requisitos de volume ou de ativos, podem candidatar-se à correspondência de estatuto VIP com prova de elegibilidade para aceder a comissões mais baixas se forem aprovados.",
      "ko": "OKX는 다른 곳에서 VIP이거나, 거래량 또는 자산 요건을 충족하는 사용자가 자격 증빙을 제출해 VIP 등급 매칭을 신청할 수 있으며, 승인되면 더 낮은 거래 수수료를 받을 수 있다고 밝혔습니다.",
      "ja": "OKXは、他社でVIPである、または取引量や資産の条件を満たすユーザーが、資格の証明を添えてVIPステータスマッチングを申請でき、承認されればより低い取引手数料を利用できると述べました。",
      "ru": "OKX сообщила, что пользователи, которые являются VIP на других площадках или соответствуют требованиям по объему или активам, могут подать заявку на сопоставление VIP-статуса с подтверждением права, чтобы при одобрении получить более низкие торговые комиссии.",
      "fa": "OKX گفت کاربرانی که در جای دیگری VIP هستند، یا شرایط حجم یا دارایی را برآورده می‌کنند، می‌توانند با ارائه مدرک صلاحیت برای تطبیق وضعیت VIP درخواست دهند تا در صورت تأیید، به کارمزد معاملات پایین‌تر دسترسی پیدا کنند."
    }
  },
  {
    "id": "binance-2026-12-01-rlusd-xrp-rewards",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2127598649861353532",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance offers 600,000 XRP rewards for holding RLUSD, with up to 7.1% APR",
      "zh": "币安推出 RLUSD 持仓奖励，奖池 60 万枚 XRP，年化最高 7.1%",
      "fr": "Binance offre 600 000 XRP de récompenses pour la détention de RLUSD, jusqu’à 7,1 % d’APR",
      "pt": "A Binance oferece 600 000 XRP em recompensas por deter RLUSD, com até 7,1% de APR",
      "ko": "바이낸스, RLUSD 보유 시 60만 XRP 보상, 최고 연 7.1%",
      "ja": "Binance、RLUSD保有で60万XRPの報酬、最大年率7.1%",
      "ru": "Binance предлагает 600 000 XRP за хранение RLUSD, доходность до 7,1% годовых",
      "fa": "بایننس برای نگهداری RLUSD ۶۰۰ هزار XRP پاداش می‌دهد، با نرخ سالانه تا ۷٫۱٪"
    },
    "summary": {
      "en": "Binance said users who hold RLUSD can share in 600,000 XRP rewards and earn up to 7.1% APR, with reward APRs updated weekly.",
      "zh": "币安表示，持有 RLUSD 的用户可瓜分 60 万枚 XRP 奖励，年化最高 7.1%，奖励年化每周更新。",
      "fr": "Binance a indiqué que les utilisateurs qui détiennent du RLUSD peuvent partager 600 000 XRP de récompenses et gagner jusqu’à 7,1 % d’APR, les APR de récompense étant mis à jour chaque semaine.",
      "pt": "A Binance disse que os utilizadores que detêm RLUSD podem partilhar 600 000 XRP em recompensas e ganhar até 7,1% de APR, com as APR de recompensa atualizadas semanalmente.",
      "ko": "바이낸스는 RLUSD를 보유하면 60만 XRP 보상을 나누고 최고 연 7.1%를 받을 수 있으며, 보상 연율은 매주 업데이트된다고 밝혔습니다.",
      "ja": "Binanceは、RLUSDを保有するユーザーが60万XRPの報酬を分配でき、最大年率7.1%を得られると述べました。報酬年率は毎週更新されます。",
      "ru": "Binance сообщила, что держатели RLUSD могут разделить 600 000 XRP в наградах и получать до 7,1% годовых, при этом ставки вознаграждения обновляются еженедельно.",
      "fa": "بایننس گفت کاربرانی که RLUSD نگه می‌دارند می‌توانند در ۶۰۰ هزار XRP پاداش سهیم شوند و تا ۷٫۱٪ نرخ سالانه بگیرند؛ نرخ‌های پاداش هفتگی به‌روز می‌شود."
    }
  },
  {
    "id": "binance-2026-12-01-iwf-partnership",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2127459176938975399",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance joins the Internet Watch Foundation to act on wallets linked to child sexual abuse material",
      "zh": "币安加入互联网监察基金会，以处置与儿童性剥削内容相关的钱包",
      "fr": "Binance rejoint l’Internet Watch Foundation pour agir sur les portefeuilles liés à du matériel d’exploitation sexuelle d’enfants",
      "pt": "A Binance junta-se à Internet Watch Foundation para agir sobre carteiras ligadas a material de abuso sexual de crianças",
      "ko": "바이낸스, 아동 성착취물과 연계된 지갑에 대응하기 위해 인터넷 감시 재단에 합류",
      "ja": "Binance、児童性的搾取コンテンツに関連するウォレットへの対応でInternet Watch Foundationに加盟",
      "ru": "Binance присоединяется к Internet Watch Foundation, чтобы действовать в отношении кошельков, связанных с материалами сексуального насилия над детьми",
      "fa": "بایننس به بنیاد دیده‌بان اینترنت می‌پیوندد تا علیه کیف پول‌های مرتبط با محتوای سوءاستفاده جنسی از کودکان اقدام کند"
    },
    "summary": {
      "en": "Binance said it has joined the Internet Watch Foundation (IWF) and will receive alerts identifying crypto wallets linked to child sexual abuse material, so it can suspend accounts faster and refer cases to law enforcement.",
      "zh": "币安表示已加入互联网监察基金会（IWF），并将接收用于识别与儿童性剥削内容相关加密货币钱包的预警，以便更快暂停账户并移交执法部门。",
      "fr": "Binance a indiqué avoir rejoint l’Internet Watch Foundation (IWF) et qu’elle recevra des alertes identifiant des portefeuilles crypto liés à du matériel d’exploitation sexuelle d’enfants, afin de suspendre plus rapidement les comptes et de transmettre les dossiers aux forces de l’ordre.",
      "pt": "A Binance disse ter-se juntado à Internet Watch Foundation (IWF) e que receberá alertas que identificam carteiras cripto ligadas a material de abuso sexual de crianças, para suspender contas mais depressa e encaminhar os casos às autoridades.",
      "ko": "바이낸스는 인터넷 감시 재단(IWF)에 가입했으며, 아동 성착취물과 연계된 암호화폐 지갑을 식별하는 경보를 받아 계정을 더 빨리 정지하고 수사 당국에 넘길 수 있게 된다고 밝혔습니다.",
      "ja": "BinanceはInternet Watch Foundation（IWF）に加盟し、児童性的搾取コンテンツに関連する暗号資産ウォレットを特定する警報を受け取り、アカウントをより早く停止して法執行機関に引き渡せると述べました。",
      "ru": "Binance сообщила, что присоединилась к Internet Watch Foundation (IWF) и будет получать оповещения, указывающие криптокошельки, связанные с материалами сексуального насилия над детьми, чтобы быстрее блокировать счета и передавать дела правоохранительным органам.",
      "fa": "بایننس گفت به بنیاد دیده‌بان اینترنت (IWF) پیوسته و هشدارهایی دریافت خواهد کرد که کیف پول‌های رمزارزی مرتبط با محتوای سوءاستفاده جنسی از کودکان را شناسایی می‌کنند، تا حساب‌ها را سریع‌تر تعلیق کند و پرونده‌ها را به ضابطان قانون ارجاع دهد."
    }
  },
  {
    "id": "binance-2026-12-01-lite-loan-limit-3500",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2127447405666697491",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance raises the Lite Loan borrowing limit to 3,500 USDT",
      "zh": "币安将 Lite Loan 借款上限提高至 3,500 USDT",
      "fr": "Binance relève le plafond d’emprunt de Lite Loan à 3 500 USDT",
      "pt": "A Binance sobe o limite de empréstimo do Lite Loan para 3 500 USDT",
      "ko": "바이낸스, Lite Loan 대출 한도를 3,500 USDT로 상향",
      "ja": "Binance、Lite Loanの借入上限を3,500 USDTに引き上げ",
      "ru": "Binance повышает лимит займа Lite Loan до 3 500 USDT",
      "fa": "بایننس سقف وام Lite Loan را به ۳٬۵۰۰ USDT افزایش داد"
    },
    "summary": {
      "en": "Binance said Lite Loan has been upgraded and the borrowing limit has increased from 1,000 USDT to 3,500 USDT, so users can access short-term funds without selling their crypto.",
      "zh": "币安表示 Lite Loan 已升级，借款上限由 1,000 USDT 提高至 3,500 USDT，用户无需出售加密资产即可获得短期资金。",
      "fr": "Binance a indiqué que Lite Loan a été mis à niveau et que le plafond d’emprunt est passé de 1 000 USDT à 3 500 USDT, afin que les utilisateurs puissent accéder à des fonds à court terme sans vendre leurs cryptoactifs.",
      "pt": "A Binance disse que o Lite Loan foi atualizado e que o limite de empréstimo subiu de 1 000 USDT para 3 500 USDT, para que os utilizadores possam aceder a fundos de curto prazo sem vender os seus criptoativos.",
      "ko": "바이낸스는 Lite Loan이 업그레이드되어 대출 한도가 1,000 USDT에서 3,500 USDT로 올랐으며, 사용자는 암호화폐를 팔지 않고도 단기 자금을 쓸 수 있다고 밝혔습니다.",
      "ja": "Binanceは、Lite Loanがアップグレードされ、借入上限が1,000 USDTから3,500 USDTに引き上げられたと述べ、利用者は暗号資産を売却せずに短期資金を調達できるとしています。",
      "ru": "Binance сообщила, что Lite Loan обновлен, а лимит займа увеличен с 1 000 USDT до 3 500 USDT, чтобы пользователи могли получать краткосрочные средства, не продавая криптоактивы.",
      "fa": "بایننس گفت Lite Loan ارتقا یافته و سقف وام از ۱٬۰۰۰ USDT به ۳٬۵۰۰ USDT افزایش یافته است، تا کاربران بدون فروش رمزارز خود به وجوه کوتاه‌مدت دسترسی داشته باشند."
    }
  },
  {
    "id": "binance-2026-12-01-ttwob-listing",
    "exchange": "binance",
    "date": "2026-12-01",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2127432827750715613",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "Binance lists TTWOB/USDT bStock",
      "zh": "币安上线 bStock 交易对 TTWOB/USDT",
      "fr": "Binance liste le bStock TTWOB/USDT",
      "pt": "A Binance lista o bStock TTWOB/USDT",
      "ko": "바이낸스, bStock 거래쌍 TTWOB/USDT를 상장",
      "ja": "Binance、bStockのTTWOB/USDTを上場",
      "ru": "Binance добавляет bStock TTWOB/USDT",
      "fa": "بایننس bStock جفت TTWOB/USDT را فهرست کرد"
    },
    "summary": {
      "en": "Binance said it listed TTWOB/USDT, with 24/7 access and 1:1 free, instant exchange for the actual stock on Binance.",
      "zh": "币安表示已上线 TTWOB/USDT，支持全天候交易，并可在币安以 1:1 免费即时兑换为对应股票。",
      "fr": "Binance a indiqué avoir listé TTWOB/USDT, avec un accès 24h/24 et un échange 1:1 gratuit et instantané contre l’action réelle sur Binance.",
      "pt": "A Binance disse ter listado TTWOB/USDT, com acesso 24/7 e troca 1:1 gratuita e instantânea pela ação real na Binance.",
      "ko": "바이낸스는 TTWOB/USDT를 상장했으며, 연중무휴 거래와 바이낸스에서 실제 주식으로의 1:1 무료 즉시 교환이 가능하다고 밝혔습니다.",
      "ja": "BinanceはTTWOB/USDTを上場し、24時間取引と、Binance上で実株への1:1無料即時交換に対応すると述べました。",
      "ru": "Binance сообщила, что добавила TTWOB/USDT с круглосуточным доступом и бесплатным мгновенным обменом 1:1 на соответствующую акцию на Binance.",
      "fa": "بایننس گفت TTWOB/USDT را فهرست کرده است، با دسترسی شبانه‌روزی و تبدیل رایگان و فوری ۱:۱ به سهام واقعی در بایننس."
    }
  },
  {
    "id": "okx-2026-11-30-dca-grid-bots-europe",
    "exchange": "okx",
    "date": "2026-11-30",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2127379658379346320",
    "checkedAt": "2026-12-07",
    "title": {
      "en": "OKX trading bots, including DCA and Grid, are now live in Europe",
      "zh": "OKX 交易机器人（含定投与网格）已在欧洲上线",
      "fr": "Les bots de trading OKX, notamment DCA et Grid, sont désormais disponibles en Europe",
      "pt": "Os bots de negociação da OKX, incluindo DCA e Grid, já estão disponíveis na Europa",
      "ko": "OKX 거래 봇(DCA·그리드 포함)이 유럽에서 출시",
      "ja": "OKXの取引ボット（DCAとグリッドを含む）が欧州で提供開始",
      "ru": "Торговые боты OKX, включая DCA и Grid, теперь доступны в Европе",
      "fa": "ربات‌های معاملاتی OKX، از جمله DCA و گرید، اکنون در اروپا فعال‌اند"
    },
    "summary": {
      "en": "OKX said users in Europe can now start a trading bot by choosing a crypto, setting an amount and picking a style, so the bot follows the strategy without emotion. It later said new DCA and Grid bots had landed in Europe.",
      "zh": "OKX 表示，欧洲用户现已可以启动交易机器人：选择币种、设定金额并选择风格，由机器人按策略执行、避免情绪干扰。随后又宣布新的定投（DCA）和网格机器人已在欧洲上线。",
      "fr": "OKX a indiqué que les utilisateurs en Europe peuvent désormais lancer un bot de trading en choisissant une crypto, un montant et un style, afin que le bot suive la stratégie sans émotion. Elle a ensuite indiqué que de nouveaux bots DCA et Grid étaient arrivés en Europe.",
      "pt": "A OKX disse que os utilizadores na Europa já podem iniciar um bot de negociação escolhendo uma cripto, definindo um montante e um estilo, para que o bot siga a estratégia sem emoção. Mais tarde, disse que novos bots DCA e Grid tinham chegado à Europa.",
      "ko": "OKX는 유럽 사용자가 이제 코인을 고르고 금액과 방식을 정해 거래 봇을 시작할 수 있으며, 봇이 감정 없이 전략을 따른다고 밝혔습니다. 이후 새로운 DCA와 그리드 봇이 유럽에 상륙했다고도 전했습니다.",
      "ja": "OKXは、欧州の利用者が暗号資産を選び、金額とスタイルを設定して取引ボットを始められるようになり、ボットが感情に左右されず戦略に従うと述べました。その後、新しいDCAボットとグリッドボットが欧州に登場したとも発表しました。",
      "ru": "OKX сообщила, что пользователи в Европе теперь могут запустить торгового бота, выбрав криптовалюту, сумму и стиль, чтобы бот следовал стратегии без эмоций. Позже она сообщила, что в Европе появились новые боты DCA и Grid.",
      "fa": "OKX گفت کاربران در اروپا اکنون می‌توانند با انتخاب یک رمزارز، تعیین مبلغ و انتخاب سبک، یک ربات معاملاتی راه بیندازند تا ربات بدون احساسات استراتژی را دنبال کند. بعداً گفت ربات‌های جدید DCA و گرید در اروپا عرضه شده‌اند."
    }
  },
  {
    "id": "binance-2026-11-29-smart-portfolios",
    "exchange": "binance",
    "date": "2026-11-29",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2126919443028533366",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance says Smart Portfolios for ETFs and stocks are coming",
      "zh": "币安称即将推出面向 ETF 与股票的智能投资组合",
      "fr": "Binance annonce l’arrivée des Smart Portfolios pour les ETF et les actions",
      "pt": "A Binance diz que os Smart Portfolios para ETFs e ações estão a caminho",
      "ko": "바이낸스, ETF와 주식을 위한 Smart Portfolios가 온다고 밝혀",
      "ja": "Binance、ETFと株式向けSmart Portfoliosの提供を予告",
      "ru": "Binance сообщила, что Smart Portfolios для ETF и акций скоро появятся",
      "fa": "بایننس می‌گوید Smart Portfolios برای ETF و سهام در راه است"
    },
    "summary": {
      "en": "Binance said it will offer Smart Portfolios that give users exposure to certain ETFs or stocks and also handle rebalancing, describing it as a simpler way to build exposure and stay invested.",
      "zh": "币安表示将推出智能投资组合（Smart Portfolios），让用户获得特定 ETF 或股票的敞口，并自动进行再平衡，以便更简便地建立配置并保持投资。",
      "fr": "Binance a indiqué qu’elle proposera des Smart Portfolios donnant aux utilisateurs une exposition à certains ETF ou actions et assurant aussi le rééquilibrage, et les a décrits comme un moyen plus simple de construire une exposition et de rester investi.",
      "pt": "A Binance informou que oferecerá Smart Portfolios que dão aos usuários exposição a determinados ETFs ou ações e também fazem o rebalanceamento, descrevendo-os como uma forma mais simples de construir exposição e permanecer investido.",
      "ko": "바이낸스는 특정 ETF나 주식에 대한 익스포저를 주고 리밸런싱도 처리하는 Smart Portfolios를 제공할 예정이며, 이를 익스포저를 만들고 투자를 유지하는 더 단순한 방법이라고 설명했습니다.",
      "ja": "Binanceは、特定のETFまたは株式へのエクスポージャーを利用者に与え、リバランスも行うSmart Portfoliosを提供すると述べ、エクスポージャーを築いて投資を続けるより簡単な方法だと説明しました。",
      "ru": "Binance сообщила, что предложит Smart Portfolios, которые дают пользователям экспозицию к отдельным ETF или акциям и также выполняют ребалансировку, назвав это более простым способом набрать экспозицию и оставаться в инвестициях.",
      "fa": "بایننس اعلام کرد Smart Portfolios را ارائه خواهد کرد که به کاربران اکسپوژر به برخی ETF یا سهام می‌دهد و بازتعادل را هم انجام می‌دهد، و آن را راهی ساده‌تر برای ساختن اکسپوژر و ماندن در سرمایه‌گذاری توصیف کرد."
    }
  },
  {
    "id": "binance-2026-11-29-pay-africa-transfers",
    "exchange": "binance",
    "date": "2026-11-29",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2126931604329071062",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Pay to offer faster cross-border transfers in Africa",
      "zh": "币安支付将在非洲提供更快的跨境转账",
      "fr": "Binance Pay proposera des virements transfrontaliers plus rapides en Afrique",
      "pt": "O Binance Pay oferecerá transferências transfronteiriças mais rápidas na África",
      "ko": "바이낸스 페이, 아프리카에서 더 빠른 국경 간 송금 제공 예정",
      "ja": "Binance Pay、アフリカでより速い越境送金を提供へ",
      "ru": "Binance Pay предложит более быстрые трансграничные переводы в Африке",
      "fa": "Binance Pay انتقال‌های برون‌مرزی سریع‌تر را در آفریقا ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said Binance Pay will bring faster cross-border transfers to customers across various countries in Africa, helping users send money directly to bank accounts and mobile wallets in minutes.",
      "zh": "币安表示，币安支付将为非洲多个国家的用户提供更快的跨境转账，帮助用户在数分钟内直接将资金转到银行账户和手机钱包。",
      "fr": "Binance a indiqué que Binance Pay apportera des virements transfrontaliers plus rapides aux clients de divers pays d’Afrique, afin d’aider les utilisateurs à envoyer de l’argent directement vers des comptes bancaires et des portefeuilles mobiles en quelques minutes.",
      "pt": "A Binance informou que o Binance Pay trará transferências transfronteiriças mais rápidas a clientes de vários países da África, ajudando os usuários a enviar dinheiro diretamente para contas bancárias e carteiras móveis em minutos.",
      "ko": "바이낸스는 Binance Pay가 아프리카 여러 나라의 고객에게 더 빠른 국경 간 송금을 제공해, 사용자가 몇 분 안에 은행 계좌와 모바일 지갑으로 돈을 직접 보낼 수 있게 한다고 밝혔습니다.",
      "ja": "Binanceは、Binance Payがアフリカのさまざまな国の顧客により速い越境送金をもたらし、利用者が数分で銀行口座やモバイルウォレットへ直接送金できるようにすると述べました。",
      "ru": "Binance сообщила, что Binance Pay обеспечит более быстрые трансграничные переводы клиентам в разных странах Африки, чтобы пользователи могли за считаные минуты отправлять деньги напрямую на банковские счета и мобильные кошельки.",
      "fa": "بایننس اعلام کرد Binance Pay انتقال‌های برون‌مرزی سریع‌تر را برای مشتریان کشورهای گوناگون آفریقا می‌آورد تا کاربران بتوانند ظرف چند دقیقه پول را مستقیماً به حساب‌های بانکی و کیف‌پول‌های موبایل بفرستند."
    }
  },
  {
    "id": "binance-2026-11-29-master-trader",
    "exchange": "binance",
    "date": "2026-11-29",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2126922701394825638",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance to launch Master Trader with institutional holdings insights",
      "zh": "币安即将推出 Master Trader，展示知名投资者持仓洞察",
      "fr": "Binance lancera Master Trader avec des aperçus des positions institutionnelles",
      "pt": "A Binance lançará o Master Trader com insights sobre posições institucionais",
      "ko": "바이낸스, 기관 보유 인사이트를 담은 Master Trader 출시 예정",
      "ja": "Binance、機関の保有に関する洞察を備えたMaster Traderを開始へ",
      "ru": "Binance запустит Master Trader с обзорами институциональных позиций",
      "fa": "بایننس Master Trader را با بینش دارایی‌های نهادی عرضه می‌کند"
    },
    "summary": {
      "en": "Binance said Master Trader will soon bring into one place insights on what well-known investors are holding and buying, with coverage expanding to some of the world’s largest institutions.",
      "zh": "币安表示，即将推出的 Master Trader 将集中展示知名投资者的持仓与买入情况，覆盖范围还将扩大至部分全球大型机构。",
      "fr": "Binance a indiqué que Master Trader réunira bientôt au même endroit des aperçus de ce que détiennent et achètent des investisseurs connus, la couverture devant s’étendre à certaines des plus grandes institutions mondiales.",
      "pt": "A Binance informou que o Master Trader em breve reunirá em um só lugar insights sobre o que investidores conhecidos estão mantendo e comprando, com a cobertura se expandindo para algumas das maiores instituições do mundo.",
      "ko": "바이낸스는 곧 나올 Master Trader가 잘 알려진 투자자가 보유하고 매수하는 것에 대한 인사이트를 한곳에 모으고, 적용 범위가 세계 최대 기관 일부로 확대된다고 밝혔습니다.",
      "ja": "Binanceは、まもなく提供するMaster Traderが著名な投資家の保有と買い付けに関する洞察を一か所にまとめ、対象が世界最大級の機関の一部に広がると述べました。",
      "ru": "Binance сообщила, что скоро Master Trader соберёт в одном месте сведения о том, что держат и покупают известные инвесторы, а охват расширится на часть крупнейших мировых институтов.",
      "fa": "بایننس اعلام کرد Master Trader به‌زودی بینش‌هایی درباره آنچه سرمایه‌گذاران شناخته‌شده نگه می‌دارند و می‌خرند را در یک جا می‌آورد و پوشش به برخی از بزرگ‌ترین نهادهای جهان گسترش می‌یابد."
    }
  },
  {
    "id": "binance-2026-11-29-hk-stocks-dec-1",
    "exchange": "binance",
    "date": "2026-11-29",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2126919440512258246",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance to offer Hong Kong-listed stocks from December 1",
      "zh": "币安将于 12 月 1 日起向合资格用户提供港股交易",
      "fr": "Binance proposera des actions cotées à Hong Kong à partir du 1er décembre",
      "pt": "A Binance oferecerá ações listadas em Hong Kong a partir de 1º de dezembro",
      "ko": "바이낸스, 12월 1일부터 홍콩 상장 주식 제공",
      "ja": "Binance、12月1日から香港上場株式を提供",
      "ru": "Binance с 1 декабря предложит акции, котирующиеся в Гонконге",
      "fa": "بایننس از ۱ دسامبر سهام فهرست‌شده در هنگ‌کنگ را ارائه می‌کند"
    },
    "summary": {
      "en": "Binance’s Head of Exchange and Trading, Shunyet Jan, said that from December 1, Hong Kong-listed stocks will be available on Binance for eligible users, so users can access more markets without moving between platforms.",
      "zh": "币安交易所与交易业务负责人 Shunyet Jan 表示，自 12 月 1 日起，合资格用户可在币安交易香港上市股票，从而无需在不同平台之间转换即可进入更多市场。",
      "fr": "Shunyet Jan, responsable de l’exchange et du trading chez Binance, a indiqué qu’à partir du 1er décembre les actions cotées à Hong Kong seront disponibles sur Binance pour les utilisateurs éligibles, afin qu’ils accèdent à davantage de marchés sans passer d’une plateforme à l’autre.",
      "pt": "Shunyet Jan, chefe de bolsa e negociação da Binance, disse que a partir de 1º de dezembro as ações listadas em Hong Kong estarão disponíveis na Binance para usuários elegíveis, para que acessem mais mercados sem alternar entre plataformas.",
      "ko": "바이낸스 거래소·트레이딩 책임자 Shunyet Jan은 12월 1일부터 홍콩 상장 주식이 자격 있는 사용자에게 바이낸스에서 제공되어, 플랫폼을 옮기지 않고 더 많은 시장에 접근할 수 있다고 밝혔습니다.",
      "ja": "Binanceの取引所・トレーディング責任者であるShunyet Janは、12月1日から香港上場株式が対象ユーザー向けにBinanceで利用可能になり、プラットフォームを移らずにより多くの市場へアクセスできると述べました。",
      "ru": "Shunyet Jan, руководитель биржевого и торгового направления Binance, сообщил, что с 1 декабря акции, котирующиеся в Гонконге, будут доступны на Binance подходящим пользователям, чтобы выходить на больше рынков, не переключаясь между площадками.",
      "fa": "Shunyet Jan، مسئول صرافی و معاملات بایننس، گفت از ۱ دسامبر سهام فهرست‌شده در هنگ‌کنگ برای کاربران واجد شرایط در بایننس در دسترس خواهد بود تا بدون جابه‌جایی میان پلتفرم‌ها به بازارهای بیشتری دسترسی داشته باشند."
    },
    "startsAt": "2026-12-01"
  },
  {
    "id": "binance-2026-11-29-card-38-countries-mastercard",
    "exchange": "binance",
    "date": "2026-11-29",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2126944360897921381",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Card is available in 38 countries; a self-issued Mastercard is coming",
      "zh": "币安卡已覆盖 38 个国家，首张自发行 Mastercard 即将推出",
      "fr": "La Binance Card est disponible dans 38 pays ; une Mastercard émise par Binance arrive",
      "pt": "O Binance Card está disponível em 38 países; um Mastercard emitido pela própria Binance está a caminho",
      "ko": "바이낸스 카드는 38개국에서 이용 가능하며, 자체 발행 Mastercard가 온다",
      "ja": "Binance Cardは38カ国で利用可能。自社発行のMastercardが登場予定",
      "ru": "Binance Card доступна в 38 странах; собственная карта Mastercard скоро появится",
      "fa": "کارت بایننس در ۳۸ کشور در دسترس است؛ یک Mastercard صادرشده توسط خود بایننس در راه است"
    },
    "summary": {
      "en": "Binance said Binance Pay has processed more than 270 million payments to date, with Binance Card now available across 38 countries, and that its first self-issued Mastercard is coming soon.",
      "zh": "币安表示，币安支付迄今已处理超过 2.7 亿笔支付，币安卡现已在 38 个国家可用，并且其首张自发行 Mastercard 即将推出。",
      "fr": "Binance a indiqué que Binance Pay a traité à ce jour plus de 270 millions de paiements, que la Binance Card est désormais disponible dans 38 pays et que sa première Mastercard émise par elle-même arrive bientôt.",
      "pt": "A Binance informou que o Binance Pay processou mais de 270 milhões de pagamentos até o momento, que o Binance Card já está disponível em 38 países e que seu primeiro Mastercard emitido pela própria empresa chegará em breve.",
      "ko": "바이낸스는 Binance Pay가 지금까지 2억 7천만 건이 넘는 결제를 처리했고, 바이낸스 카드가 현재 38개국에서 이용 가능하며, 첫 자체 발행 Mastercard가 곧 나온다고 밝혔습니다.",
      "ja": "Binanceは、Binance Payがこれまでに2億7,000万件超の支払いを処理し、Binance Cardが現在38カ国で利用でき、初の自社発行Mastercardがまもなく登場すると述べました。",
      "ru": "Binance сообщила, что Binance Pay уже обработал более 270 миллионов платежей, Binance Card теперь доступна в 38 странах, а её первая собственная карта Mastercard скоро появится.",
      "fa": "بایننس اعلام کرد Binance Pay تاکنون بیش از ۲۷۰ میلیون پرداخت را پردازش کرده، کارت بایننس اکنون در ۳۸ کشور در دسترس است و نخستین Mastercard صادرشده توسط خودش به‌زودی عرضه می‌شود."
    }
  },
  {
    "id": "binance-2026-11-28-wlfi-perps-review",
    "exchange": "binance",
    "date": "2026-11-28",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2126684526504235091",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance is reviewing reports about WLFI perpetual futures positions",
      "zh": "币安正在审查有关 WLFI 永续合约仓位的报告",
      "fr": "Binance examine des signalements sur des positions de perpétuels WLFI",
      "pt": "A Binance está analisando relatos sobre posições de perpétuos de WLFI",
      "ko": "바이낸스, WLFI 무기한 선물 포지션 관련 보고를 검토 중",
      "ja": "Binance、WLFI無期限先物のポジションに関する報告を確認中",
      "ru": "Binance проверяет сообщения о позициях по бессрочным контрактам WLFI",
      "fa": "بایننس گزارش‌ها درباره موقعیت‌های پرپچوال WLFI را بررسی می‌کند"
    },
    "summary": {
      "en": "Binance said it is aware of reports regarding WLFI perpetual futures positions and that its team is actively reviewing the market activity and execution data. It said user protection and market integrity are top priorities and that users can contact Binance Customer Support directly.",
      "zh": "币安表示已知悉有关 WLFI 永续合约仓位的报告，团队正在审查相关市场活动与成交数据。币安称用户保护和市场公平是首要任务，用户可直接联系客服。",
      "fr": "Binance a indiqué être au courant de signalements concernant des positions de contrats perpétuels WLFI et que son équipe examine activement l’activité du marché et les données d’exécution. Elle a précisé que la protection des utilisateurs et l’intégrité du marché sont des priorités absolues et que les utilisateurs peuvent contacter directement le service client de Binance.",
      "pt": "A Binance informou que está ciente de relatos sobre posições de futuros perpétuos de WLFI e que sua equipe está analisando ativamente a atividade de mercado e os dados de execução. Disse que a proteção dos usuários e a integridade do mercado são prioridades máximas e que os usuários podem contatar diretamente o suporte ao cliente da Binance.",
      "ko": "바이낸스는 WLFI 무기한 선물 포지션에 관한 보고를 인지하고 있으며 팀이 시장 활동과 체결 데이터를 적극 검토 중이라고 밝혔습니다. 사용자 보호와 시장 무결성이 최우선이며, 사용자는 바이낸스 고객지원에 직접 문의할 수 있다고 했습니다.",
      "ja": "Binanceは、WLFI無期限先物のポジションに関する報告を把握しており、チームが市場の動きと約定データを積極的に確認していると述べました。利用者保護と市場の公正性が最優先であり、利用者はBinanceカスタマーサポートに直接連絡できるとしました。",
      "ru": "Binance сообщила, что знает о сообщениях о позициях по бессрочным фьючерсам WLFI и что команда активно проверяет рыночную активность и данные исполнения. Защита пользователей и целостность рынка названы главными приоритетами, и пользователи могут обратиться напрямую в службу поддержки Binance.",
      "fa": "بایننس اعلام کرد از گزارش‌ها درباره موقعیت‌های فیوچرز پرپچوال WLFI آگاه است و تیمش فعالیت بازار و داده‌های اجرا را به‌طور فعال بررسی می‌کند. حفاظت از کاربر و یکپارچگی بازار اولویت‌های اصلی‌اند و کاربران می‌توانند مستقیماً با پشتیبانی مشتریان بایننس تماس بگیرند."
    }
  },
  {
    "id": "binance-2026-11-28-safu-adjusting-holdings",
    "exchange": "binance",
    "date": "2026-11-28",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2126561565222842534",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance to move 7,500 BTC out of SAFU and add 500 million USDC",
      "zh": "币安调整 SAFU 持仓：转出 7,500 枚 BTC 并转入 5 亿 USDC",
      "fr": "Binance va sortir 7 500 BTC du SAFU et y ajouter 500 millions d’USDC",
      "pt": "A Binance vai retirar 7.500 BTC do SAFU e adicionar 500 milhões de USDC",
      "ko": "바이낸스, SAFU에서 BTC 7,500개를 옮기고 USDC 5억 개를 추가",
      "ja": "Binance、SAFUからBTC 7,500枚を移し、USDC 5億枚を追加",
      "ru": "Binance выведет 7 500 BTC из SAFU и добавит 500 миллионов USDC",
      "fa": "بایننس ۷٬۵۰۰ بیت‌کوین را از SAFU خارج می‌کند و ۵۰۰ میلیون USDC می‌افزاید"
    },
    "summary": {
      "en": "In a SAFU update linked from its official post, Binance said 7,500 BTC will move from the SAFU address back to Binance’s treasury and 500 million USDC from the treasury will be added to SAFU. It described this as an internal reallocation, not a market sale, said the change meets a regulatory requirement and makes the fund more stable and immediately usable, and said SAFU remains held and managed by Nest Clearing and Custody Limited.",
      "zh": "币安在其官方帖所链的 SAFU 更新中表示，将把 7,500 枚 BTC 从 SAFU 地址转回币安自有资金账户，并向 SAFU 转入 5 亿枚来自自有资金账户的 USDC。币安称这是内部调拨而非市场出售，此举是为满足监管要求，并使基金更稳定、在需要时更可即时动用；SAFU 仍由 Nest Clearing and Custody Limited 持有和管理。",
      "fr": "Dans une mise à jour du SAFU liée depuis sa publication officielle, Binance a indiqué que 7 500 BTC passeront de l’adresse SAFU à la trésorerie de Binance et que 500 millions d’USDC issus de la trésorerie seront ajoutés au SAFU. Elle a décrit cela comme une réallocation interne, et non une vente sur le marché, a précisé que le changement répond à une exigence réglementaire et rend le fonds plus stable et immédiatement utilisable, et a indiqué que le SAFU reste détenu et géré par Nest Clearing and Custody Limited.",
      "pt": "Em uma atualização do SAFU vinculada a partir da publicação oficial, a Binance informou que 7.500 BTC sairão do endereço do SAFU de volta para o tesouro da Binance e que 500 milhões de USDC do tesouro serão adicionados ao SAFU. Descreveu isso como uma realocação interna, não uma venda no mercado, disse que a mudança atende a um requisito regulatório e torna o fundo mais estável e imediatamente utilizável, e afirmou que o SAFU continua detido e administrado pela Nest Clearing and Custody Limited.",
      "ko": "공식 게시물에서 연결된 SAFU 업데이트에서 바이낸스는 SAFU 주소의 BTC 7,500개가 바이낸스 금고로 돌아가고 금고의 USDC 5억 개가 SAFU에 추가된다고 밝혔습니다. 이는 시장 매도가 아닌 내부 재배분이며, 규제 요건을 충족하고 기금을 더 안정적이고 즉시 사용할 수 있게 한다고 설명했습니다. SAFU는 계속 Nest Clearing and Custody Limited가 보유하고 관리합니다.",
      "ja": "公式投稿からリンクされたSAFUの更新で、BinanceはSAFUアドレスからBTC 7,500枚がBinanceのトレジャリーに戻り、トレジャリーのUSDC 5億枚がSAFUに追加されると述べました。これは市場での売却ではなく内部の再配分であり、規制上の要件を満たし、基金をより安定させ直ちに使えるようにするものだと説明し、SAFUは引き続きNest Clearing and Custody Limitedが保有・管理するとしました。",
      "ru": "В обновлении SAFU, на которое ссылается официальный пост, Binance сообщила, что 7 500 BTC перейдут с адреса SAFU обратно в казну Binance, а 500 миллионов USDC из казны будут добавлены в SAFU. Это описано как внутреннее перераспределение, а не рыночная продажа; изменение выполняет регуляторное требование и делает фонд стабильнее и сразу доступным к использованию. SAFU по-прежнему хранится и управляется Nest Clearing and Custody Limited.",
      "fa": "در به‌روزرسانی SAFU که از پست رسمی پیوند شده، بایننس اعلام کرد ۷٬۵۰۰ بیت‌کوین از آدرس SAFU به خزانه بایننس بازمی‌گردد و ۵۰۰ میلیون USDC از خزانه به SAFU افزوده می‌شود. این را بازتخصیص داخلی دانست نه فروش در بازار، گفت این تغییر یک الزام نظارتی را برآورده می‌کند و صندوق را پایدارتر و فوراً قابل استفاده می‌کند، و اعلام کرد SAFU همچنان در اختیار و مدیریت Nest Clearing and Custody Limited می‌ماند."
    }
  },
  {
    "id": "binance-2026-11-28-brazil-forex-license",
    "exchange": "binance",
    "date": "2026-11-28",
    "category": "regulatory",
    "sourceUrl": "https://x.com/binance/status/2126420818578010299",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Brasil receives a third Central Bank license as a foreign-exchange broker",
      "zh": "币安巴西获得央行第三张牌照，成为外汇经纪商",
      "fr": "Binance Brasil reçoit une troisième licence de la Banque centrale comme courtier en change",
      "pt": "A Binance Brasil recebe uma terceira licença do Banco Central como corretora de câmbio",
      "ko": "바이낸스 브라질, 외환 중개사로 중앙은행의 세 번째 라이선스 취득",
      "ja": "Binance Brasil、外国為替ブローカーとして中央銀行の3つ目のライセンスを取得",
      "ru": "Binance Brasil получила третью лицензию Центробанка как валютный брокер",
      "fa": "بایننس برزیل سومین مجوز بانک مرکزی را به‌عنوان کارگزار ارز خارجی گرفت"
    },
    "summary": {
      "en": "Binance said Binance Brasil has received its third license in the country from the Central Bank of Brazil, now as a foreign-exchange broker, calling it a step forward in compliance and in offering better financial products for local users.",
      "zh": "币安表示，币安巴西已获得巴西央行在该国颁发的第三张牌照，成为外汇经纪商，并称之为在合规以及为当地用户提供更好金融产品方面的进展。",
      "fr": "Binance a indiqué que Binance Brasil a reçu de la Banque centrale du Brésil sa troisième licence dans le pays, désormais comme courtier en change, et y voit une avancée en matière de conformité et d’offre de meilleurs produits financiers aux utilisateurs locaux.",
      "pt": "A Binance informou que a Binance Brasil recebeu do Banco Central do Brasil sua terceira licença no país, agora como corretora de câmbio, e chamou isso de um avanço em conformidade e na oferta de melhores produtos financeiros para usuários locais.",
      "ko": "바이낸스는 바이낸스 브라질이 브라질 중앙은행으로부터 그 나라에서 세 번째 라이선스를 받아 이제 외환 중개사가 되었으며, 이를 준수와 현지 사용자를 위한 더 나은 금융 상품 제공에서의 진전이라고 불렀습니다.",
      "ja": "Binanceは、Binance Brasilがブラジル中央銀行から同国で3つ目のライセンスを取得し、今は外国為替ブローカーになったと述べ、コンプライアンスと現地利用者向けにより良い金融商品を提供するうえでの前進だとしました。",
      "ru": "Binance сообщила, что Binance Brasil получила от Центрального банка Бразилии третью лицензию в стране, теперь как валютный брокер, и назвала это шагом вперёд в комплаенсе и в предложении более качественных финансовых продуктов местным пользователям.",
      "fa": "بایننس اعلام کرد بایننس برزیل سومین مجوز خود را در این کشور از بانک مرکزی برزیل دریافت کرده و اکنون کارگزار ارز خارجی است، و آن را گامی رو به جلو در انطباق و ارائه محصولات مالی بهتر برای کاربران محلی خواند."
    }
  },
  {
    "id": "binance-2026-11-28-bhutan-gmc-asia-hub",
    "exchange": "binance",
    "date": "2026-11-28",
    "category": "regulatory",
    "sourceUrl": "https://x.com/binance/status/2126541221937971514",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance partners with GMC Bhutan on regulated operations and an Asia hub",
      "zh": "币安与不丹 GMC 合作，规划受监管业务及亚洲中心",
      "fr": "Binance s’associe à GMC Bhutan pour des opérations réglementées et un pôle en Asie",
      "pt": "A Binance faz parceria com a GMC Bhutan em operações reguladas e um hub na Ásia",
      "ko": "바이낸스, 규제 사업과 아시아 허브를 위해 GMC Bhutan과 협력",
      "ja": "Binance、規制下の事業とアジア拠点でGMC Bhutanと提携",
      "ru": "Binance сотрудничает с GMC Bhutan по регулируемым операциям и азиатскому хабу",
      "fa": "بایننس با GMC بوتان برای عملیات تحت نظارت و یک قطب آسیایی همکاری می‌کند"
    },
    "summary": {
      "en": "Binance said it is partnering with GMC Bhutan and working toward establishing regulated digital asset operations in GMC, with plans to establish an Asia hub in Bhutan, as part of its long-term commitment to responsible innovation and ecosystem growth in the region.",
      "zh": "币安表示正与不丹 GMC 合作，推进在 GMC 建立受监管的数字资产业务，并计划在不丹设立亚洲中心，作为其在该地区负责任创新与生态发展的长期承诺之一。",
      "fr": "Binance a indiqué qu’elle s’associe à GMC Bhutan et œuvre à établir des opérations d’actifs numériques réglementées au sein de GMC, avec le projet d’établir un pôle asiatique au Bhoutan, dans le cadre de son engagement de long terme en faveur d’une innovation responsable et de la croissance de l’écosystème dans la région.",
      "pt": "A Binance informou que está fazendo parceria com a GMC Bhutan e trabalhando para estabelecer operações reguladas de ativos digitais na GMC, com planos de estabelecer um hub da Ásia no Butão, como parte de seu compromisso de longo prazo com a inovação responsável e o crescimento do ecossistema na região.",
      "ko": "바이낸스는 GMC Bhutan과 협력하며 GMC에서 규제된 디지털 자산 사업을 세우는 쪽으로 나아가고, 부탄에 아시아 허브를 설립할 계획이라고 밝혔습니다. 이는 이 지역에서 책임 있는 혁신과 생태계 성장에 대한 장기 약속의 일부입니다.",
      "ja": "Binanceは、GMC Bhutanと提携し、GMCで規制されたデジタル資産事業の確立に向けて取り組み、ブータンにアジア拠点を設ける計画だと述べました。これはこの地域における責任あるイノベーションとエコシステム成長への長期的なコミットメントの一環です。",
      "ru": "Binance сообщила, что сотрудничает с GMC Bhutan и работает над созданием регулируемых операций с цифровыми активами в GMC, с планами открыть азиатский хаб в Бутане, как часть долгосрочной приверженности ответственной инновации и росту экосистемы в регионе.",
      "fa": "بایننس اعلام کرد با GMC بوتان همکاری می‌کند و در جهت برپایی عملیات تحت نظارت دارایی دیجیتال در GMC پیش می‌رود، با برنامه ایجاد یک قطب آسیایی در بوتان، به‌عنوان بخشی از تعهد بلندمدت خود به نوآوری مسئولانه و رشد اکوسیستم در این منطقه."
    }
  },
  {
    "id": "okx-2026-11-27-spusdt-onchain-earn",
    "exchange": "okx",
    "date": "2026-11-27",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2126186758849401108",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX Onchain Earn offers up to 6% APR on spUSDT",
      "zh": "OKX 链上赚币 spUSDT 最高提供 6% 年化",
      "fr": "OKX Onchain Earn propose jusqu’à 6 % d’APR sur spUSDT",
      "pt": "O OKX Onchain Earn oferece até 6% de APR em spUSDT",
      "ko": "OKX Onchain Earn, spUSDT에 최대 6% APR 제공",
      "ja": "OKX Onchain Earn、spUSDTで最大6%のAPRを提供",
      "ru": "OKX Onchain Earn предлагает до 6% APR по spUSDT",
      "fa": "OKX Onchain Earn روی spUSDT تا ۶٪ APR ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said users can earn up to 6% total APR with spUSDT on Onchain Earn, including a roughly 4% base APR and a limited-time bonus, with a 100,000 USDT reward pool and daily automatic payouts. The APR is variable and the offer is for eligible users only, with terms and conditions applying.",
      "zh": "OKX 表示，用户可通过链上赚币的 spUSDT 获得最高 6% 的总年化，其中包括约 4% 的基础年化和限时加成，奖池为 10 万 USDT，收益每日自动发放。年化可变，仅限合资格用户，须遵守相关条款。",
      "fr": "OKX a indiqué que les utilisateurs peuvent obtenir jusqu’à 6 % d’APR total avec spUSDT sur Onchain Earn, dont environ 4 % d’APR de base et un bonus à durée limitée, avec une cagnotte de 100 000 USDT et des versements automatiques quotidiens. L’APR est variable, l’offre est réservée aux utilisateurs éligibles et les conditions s’appliquent.",
      "pt": "A OKX informou que os usuários podem obter até 6% de APR total com spUSDT no Onchain Earn, incluindo cerca de 4% de APR base e um bônus por tempo limitado, com um pool de recompensas de 100.000 USDT e pagamentos automáticos diários. O APR é variável, a oferta é somente para usuários elegíveis e termos e condições se aplicam.",
      "ko": "OKX는 사용자가 Onchain Earn의 spUSDT로 약 4% 기본 APR과 기간 한정 보너스를 포함해 총 APR 최대 6%를 얻을 수 있으며, 보상 풀은 100,000 USDT이고 수익은 매일 자동 지급된다고 밝혔습니다. APR은 변동하며 자격 있는 사용자만 대상이고 약관이 적용됩니다.",
      "ja": "OKXは、利用者がOnchain EarnのspUSDTで、約4%の基本APRと期間限定ボーナスを含め合計最大6%のAPRを得られ、報酬プールは100,000 USDT、支払いは毎日自動だと述べました。APRは変動し、対象は適格な利用者のみで、規約が適用されます。",
      "ru": "OKX сообщила, что пользователи могут получать до 6% совокупной APR по spUSDT в Onchain Earn, включая базовые примерно 4% APR и бонус на ограниченный срок, с призовым пулом 100 000 USDT и ежедневными автоматическими выплатами. APR переменная, предложение только для подходящих пользователей, действуют условия.",
      "fa": "OKX اعلام کرد کاربران می‌توانند با spUSDT در Onchain Earn تا ۶٪ APR کل کسب کنند، شامل حدود ۴٪ APR پایه و یک پاداش مدت‌محدود، با استخر پاداش ۱۰۰٬۰۰۰ USDT و پرداخت خودکار روزانه. APR متغیر است، پیشنهاد فقط برای کاربران واجد شرایط است و شرایط و ضوابط اعمال می‌شود."
    }
  },
  {
    "id": "binance-2026-11-27-withdrawals-fully-lifted",
    "exchange": "binance",
    "date": "2026-11-27",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2126024872773951938",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance says the security-incident withdrawal suspension is fully lifted",
      "zh": "币安称安全事件导致的提现暂停已全面解除",
      "fr": "Binance indique que la suspension des retraits liée à l’incident de sécurité est entièrement levée",
      "pt": "A Binance diz que a suspensão de saques do incidente de segurança foi totalmente levantada",
      "ko": "바이낸스, 보안 사고로 인한 출금 중단이 전면 해제됐다고 밝혀",
      "ja": "Binance、セキュリティ事案による出金停止は全面解除と発表",
      "ru": "Binance сообщила, что приостановка вывода из-за инцидента безопасности полностью снята",
      "fa": "بایننس می‌گوید تعلیق برداشت ناشی از حادثه امنیتی به‌طور کامل برداشته شد"
    },
    "summary": {
      "en": "Binance said its withdrawal recovery work is completed and the withdrawal suspension from the security incident has been fully lifted, with withdrawals open across nearly all networks. It added that a small number of networks remain temporarily paused for standard network maintenance and will be reopened in due time.",
      "zh": "币安表示，提现恢复工作已经完成，因安全事件实施的提现暂停已全面解除，几乎所有网络均已开放提现。另有少数网络因常规网络维护暂时暂停，将适时重新开放。",
      "fr": "Binance a indiqué que le travail de rétablissement des retraits est achevé et que la suspension des retraits liée à l’incident de sécurité a été entièrement levée, les retraits étant ouverts sur presque tous les réseaux. Elle a ajouté qu’un petit nombre de réseaux restent temporairement en pause pour une maintenance réseau habituelle et seront rouverts en temps voulu.",
      "pt": "A Binance informou que o trabalho de recuperação dos saques foi concluído e que a suspensão de saques do incidente de segurança foi totalmente levantada, com saques abertos em quase todas as redes. Acrescentou que um pequeno número de redes permanece temporariamente pausado para manutenção padrão de rede e será reaberto no devido tempo.",
      "ko": "바이낸스는 출금 복구 작업이 끝났고 보안 사고로 인한 출금 중단이 전면 해제되어 거의 모든 네트워크에서 출금이 열렸다고 밝혔습니다. 소수의 네트워크는 표준 네트워크 유지보수로 일시 중단된 상태이며 적절한 시점에 다시 열린다고 덧붙였습니다.",
      "ja": "Binanceは、出金の回復作業は完了し、セキュリティ事案による出金停止は全面解除され、ほぼすべてのネットワークで出金が開いていると述べました。少数のネットワークは通常のネットワーク保守のため一時停止のままで、時期が来たら再開すると付け加えました。",
      "ru": "Binance сообщила, что работы по восстановлению вывода завершены и приостановка вывода из-за инцидента безопасности полностью снята: вывод открыт почти во всех сетях. Небольшое число сетей временно остаются на паузе из-за стандартного обслуживания сети и будут снова открыты в надлежащее время.",
      "fa": "بایننس اعلام کرد کار بازیابی برداشت تمام شده و تعلیق برداشت ناشی از حادثه امنیتی به‌طور کامل برداشته شده و برداشت تقریباً در همه شبکه‌ها باز است. افزود تعداد کمی از شبکه‌ها برای نگهداری استاندارد شبکه موقتاً متوقف مانده‌اند و در زمان مناسب دوباره باز می‌شوند."
    }
  },
  {
    "id": "okx-2026-11-26-simple-earn-tokenized-stocks",
    "exchange": "okx",
    "date": "2026-11-26",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2125907669127254099",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX Simple Earn now supports tokenized stocks and ETFs",
      "zh": "OKX 简单赚币现已支持代币化股票和 ETF",
      "fr": "OKX Simple Earn prend désormais en charge les actions et ETF tokenisés",
      "pt": "O OKX Simple Earn agora oferece suporte a ações e ETFs tokenizados",
      "ko": "OKX Simple Earn, 이제 토큰화 주식과 ETF를 지원",
      "ja": "OKX Simple Earnがトークン化株式とETFに対応",
      "ru": "OKX Simple Earn теперь поддерживает токенизированные акции и ETF",
      "fa": "OKX Simple Earn اکنون از سهام و ETF توکنیزه‌شده پشتیبانی می‌کند"
    },
    "summary": {
      "en": "OKX said Simple Earn now works for tokenized stocks in a user’s portfolio, so holders can keep exposure to assets such as xNVDA, xGOOGL or xQQQ while earning hourly returns. Eight tokenized stocks and ETFs are supported at launch.",
      "zh": "OKX 表示，简单赚币现已支持投资组合中的代币化股票，用户可在保持 xNVDA、xGOOGL 或 xQQQ 等资产敞口的同时按小时获取收益。上线初期支持 8 只代币化股票和 ETF。",
      "fr": "OKX a indiqué que Simple Earn fonctionne désormais pour les actions tokenisées du portefeuille d’un utilisateur, de sorte que les détenteurs peuvent conserver une exposition à des actifs tels que xNVDA, xGOOGL ou xQQQ tout en percevant des rendements horaires. Huit actions et ETF tokenisés sont pris en charge au lancement.",
      "pt": "A OKX informou que o Simple Earn agora funciona para ações tokenizadas na carteira do usuário, de modo que os detentores podem manter exposição a ativos como xNVDA, xGOOGL ou xQQQ enquanto recebem retornos por hora. Oito ações e ETFs tokenizados são suportados no lançamento.",
      "ko": "OKX는 Simple Earn이 이제 사용자 포트폴리오의 토큰화 주식에 적용되어, 보유자가 xNVDA, xGOOGL 또는 xQQQ 같은 자산 익스포저를 유지하면서 시간당 수익을 얻을 수 있다고 밝혔습니다. 출시 시점에는 토큰화 주식과 ETF 8종이 지원됩니다.",
      "ja": "OKXは、Simple Earnが利用者のポートフォリオ内のトークン化株式に対応し、保有者はxNVDA、xGOOGL、xQQQなどの資産へのエクスポージャーを保ったまま時間ごとのリターンを得られると述べました。開始時点ではトークン化株式とETFが8種類対応します。",
      "ru": "OKX сообщила, что Simple Earn теперь работает с токенизированными акциями в портфеле пользователя, так что держатели могут сохранять экспозицию к активам вроде xNVDA, xGOOGL или xQQQ и при этом получать почасовую доходность. На старте поддерживаются восемь токенизированных акций и ETF.",
      "fa": "OKX اعلام کرد Simple Earn اکنون برای سهام توکنیزه‌شده در سبد کاربر کار می‌کند تا دارندگان ضمن حفظ اکسپوژر به دارایی‌هایی مانند xNVDA، xGOOGL یا xQQQ بازده ساعتی بگیرند. در زمان راه‌اندازی هشت سهام و ETF توکنیزه‌شده پشتیبانی می‌شود."
    }
  },
  {
    "id": "okx-2026-11-26-multiply-tokenized-stocks",
    "exchange": "okx",
    "date": "2026-11-26",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2125864130511098259",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX Wallet Multiply adds leveraged longs on tokenized stocks",
      "zh": "OKX 钱包 Multiply 上线代币化股票杠杆多头",
      "fr": "Multiply d’OKX Wallet ajoute des positions longues à effet de levier sur les actions tokenisées",
      "pt": "O Multiply da OKX Wallet adiciona posições compradas alavancadas em ações tokenizadas",
      "ko": "OKX Wallet Multiply, 토큰화 주식의 레버리지 롱을 추가",
      "ja": "OKX WalletのMultiplyにトークン化株式のレバレッジロングを追加",
      "ru": "Multiply в OKX Wallet добавляет длинные позиции с плечом по токенизированным акциям",
      "fa": "Multiply کیف‌پول OKX موقعیت‌های لانگ اهرمی روی سهام توکنیزه‌شده را اضافه کرد"
    },
    "summary": {
      "en": "OKX said that with Multiply on OKX Wallet, powered by Morpho and built on X Layer, users can now open leveraged long positions on tokenized stocks from xStocksFi in one streamlined flow.",
      "zh": "OKX 表示，在由 Morpho 驱动、基于 X Layer 构建的 OKX 钱包 Multiply 中，用户现在可以一站式开立 xStocksFi 代币化股票的杠杆多头仓位。",
      "fr": "OKX a indiqué qu’avec Multiply sur OKX Wallet, animé par Morpho et construit sur X Layer, les utilisateurs peuvent désormais ouvrir des positions longues à effet de levier sur les actions tokenisées de xStocksFi en un parcours simplifié.",
      "pt": "A OKX informou que, com o Multiply na OKX Wallet, impulsionado pela Morpho e construído na X Layer, os usuários agora podem abrir posições compradas alavancadas em ações tokenizadas da xStocksFi em um fluxo simplificado.",
      "ko": "OKX는 Morpho가 구동하고 X Layer 위에 구축된 OKX Wallet의 Multiply에서 사용자가 이제 하나의 간소화된 흐름으로 xStocksFi 토큰화 주식의 레버리지 롱 포지션을 열 수 있다고 밝혔습니다.",
      "ja": "OKXは、Morphoを基盤にX Layer上で構築されたOKX WalletのMultiplyで、利用者がxStocksFiのトークン化株式のレバレッジ付きロングを一つの簡素な流れで開けるようになったと述べました。",
      "ru": "OKX сообщила, что в Multiply на OKX Wallet, на базе Morpho и построенном на X Layer, пользователи теперь могут в одном упрощённом сценарии открывать длинные позиции с плечом по токенизированным акциям xStocksFi.",
      "fa": "OKX اعلام کرد با Multiply در کیف‌پول OKX، که با Morpho کار می‌کند و روی X Layer ساخته شده، کاربران اکنون می‌توانند در یک جریان ساده موقعیت‌های لانگ اهرمی روی سهام توکنیزه‌شده xStocksFi باز کنند."
    }
  },
  {
    "id": "binance-2026-11-26-vip-tier-match",
    "exchange": "binance",
    "date": "2026-11-26",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2125967831422636335",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance offers VIP tier matching with a one-tier boost for 60 days",
      "zh": "币安推出 VIP 等级匹配，可高一档试用 60 天",
      "fr": "Binance propose un alignement de palier VIP avec un palier de plus pendant 60 jours",
      "pt": "A Binance oferece correspondência de nível VIP com um nível a mais por 60 dias",
      "ko": "바이낸스, VIP 등급 매칭과 60일간 한 단계 상향을 제공",
      "ja": "Binance、VIPティアの照合と60日間の1ティア上乗せを提供",
      "ru": "Binance предлагает сопоставление VIP-уровня с повышением на один уровень на 60 дней",
      "fa": "بایننس تطبیق سطح VIP را با یک پله ارتقا به مدت ۶۰ روز ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said users with an established VIP track record can upload 30-day proof to be matched to a Binance VIP tier and start one tier higher for 60 days.",
      "zh": "币安表示，已有 VIP 交易记录的用户可上传 30 天证明，匹配对应的币安 VIP 等级，并在 60 天内按高一档等级起步。",
      "fr": "Binance a indiqué que les utilisateurs disposant d’un historique VIP établi peuvent téléverser une preuve de 30 jours pour être alignés sur un palier VIP Binance et commencer un palier plus haut pendant 60 jours.",
      "pt": "A Binance informou que usuários com um histórico VIP estabelecido podem enviar um comprovante de 30 dias para serem correspondidos a um nível VIP da Binance e começar um nível acima por 60 dias.",
      "ko": "바이낸스는 확립된 VIP 실적이 있는 사용자가 30일 증빙을 올리면 바이낸스 VIP 등급에 맞춰지고 60일 동안 한 단계 높은 등급으로 시작할 수 있다고 밝혔습니다.",
      "ja": "Binanceは、確立したVIP実績のある利用者が30日分の証明をアップロードするとBinanceのVIPティアに照合され、60日間は1ティア上から始められると述べました。",
      "ru": "Binance сообщила, что пользователи с подтверждённой VIP-историей могут загрузить подтверждение за 30 дней, чтобы их сопоставили с VIP-уровнем Binance, и на 60 дней они начнут на один уровень выше.",
      "fa": "بایننس اعلام کرد کاربرانی که سابقه VIP تثبیت‌شده دارند می‌توانند مدرک ۳۰روزه بارگذاری کنند تا با یک سطح VIP بایننس تطبیق داده شوند و به مدت ۶۰ روز از یک پله بالاتر شروع کنند."
    }
  },
  {
    "id": "binance-2026-11-26-spot-tournament-s12",
    "exchange": "binance",
    "date": "2026-11-26",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2125952729780560163",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Spot Trading Tournament Season 12 offers up to 400 BNB",
      "zh": "币安现货交易赛第 12 季奖池最高 400 BNB",
      "fr": "La saison 12 du tournoi de trading spot de Binance offre jusqu’à 400 BNB",
      "pt": "A temporada 12 do torneio de trading spot da Binance oferece até 400 BNB",
      "ko": "바이낸스 현물 거래 토너먼트 시즌 12, 최대 400 BNB",
      "ja": "Binance現物取引トーナメント第12シーズンは最大400 BNB",
      "ru": "12-й сезон спотового турнира Binance предлагает до 400 BNB",
      "fa": "فصل ۱۲ مسابقه معاملات اسپات بایننس تا ۴۰۰ BNB ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said Spot Trading Tournament Season 12 is back, with up to 400 BNB in token vouchers to share.",
      "zh": "币安表示，现货交易赛第 12 季已回归，奖池最高为 400 BNB 代币券。",
      "fr": "Binance a indiqué que la saison 12 du Spot Trading Tournament est de retour, avec jusqu’à 400 BNB en vouchers de jetons à partager.",
      "pt": "A Binance informou que a temporada 12 do Spot Trading Tournament voltou, com até 400 BNB em vouchers de token para dividir.",
      "ko": "바이낸스는 현물 거래 토너먼트 시즌 12가 돌아왔으며 나눌 토큰 바우처가 최대 400 BNB라고 밝혔습니다.",
      "ja": "Binanceは、現物取引トーナメント第12シーズンが戻り、最大400 BNBのトークンバウチャーを分け合うと述べました。",
      "ru": "Binance сообщила, что 12-й сезон Spot Trading Tournament вернулся и в нём можно разделить до 400 BNB в токен-ваучерах.",
      "fa": "بایننس اعلام کرد فصل ۱۲ Spot Trading Tournament بازگشت و تا ۴۰۰ BNB کوپن توکن برای تقسیم وجود دارد."
    }
  },
  {
    "id": "binance-2026-11-26-five-new-bstocks",
    "exchange": "binance",
    "date": "2026-11-26",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2125639127043580290",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance lists five new bStocks: ARTYB, FRHCB, IBITB, IGVB and SOXXB",
      "zh": "币安上线 5 只新 bStocks：ARTYB、FRHCB、IBITB、IGVB 和 SOXXB",
      "fr": "Binance cote cinq nouveaux bStocks : ARTYB, FRHCB, IBITB, IGVB et SOXXB",
      "pt": "A Binance lista cinco novos bStocks: ARTYB, FRHCB, IBITB, IGVB e SOXXB",
      "ko": "바이낸스, bStocks 5종 신규 상장: ARTYB, FRHCB, IBITB, IGVB, SOXXB",
      "ja": "Binance、新しいbStocksを5銘柄上場：ARTYB、FRHCB、IBITB、IGVB、SOXXB",
      "ru": "Binance листингует пять новых bStocks: ARTYB, FRHCB, IBITB, IGVB и SOXXB",
      "fa": "بایننس پنج bStocks جدید فهرست کرد: ARTYB، FRHCB، IBITB، IGVB و SOXXB"
    },
    "summary": {
      "en": "Binance said it listed ARTYB/USDT, FRHCB/USDT, IBITB/USDT, IGVB/USDT and SOXXB/USDT, with 24/7 access and 1:1 free, instant exchange for the actual stocks on Binance.",
      "zh": "币安表示已上线 ARTYB/USDT、FRHCB/USDT、IBITB/USDT、IGVB/USDT 和 SOXXB/USDT，支持全天候交易，并可在币安以 1:1 免费即时兑换为对应股票。",
      "fr": "Binance a indiqué avoir coté ARTYB/USDT, FRHCB/USDT, IBITB/USDT, IGVB/USDT et SOXXB/USDT, avec un accès 24 h/24 et 7 j/7 et un échange gratuit et instantané au pair 1:1 contre les actions réelles sur Binance.",
      "pt": "A Binance informou que listou ARTYB/USDT, FRHCB/USDT, IBITB/USDT, IGVB/USDT e SOXXB/USDT, com acesso 24/7 e troca gratuita e instantânea 1:1 pelas ações reais na Binance.",
      "ko": "바이낸스는 ARTYB/USDT, FRHCB/USDT, IBITB/USDT, IGVB/USDT, SOXXB/USDT를 상장했고, 24/7로 이용할 수 있으며 바이낸스에서 실제 주식으로 1:1 무료 즉시 교환할 수 있다고 밝혔습니다.",
      "ja": "BinanceはARTYB/USDT、FRHCB/USDT、IBITB/USDT、IGVB/USDT、SOXXB/USDTを上場し、24時間年中無休で利用でき、Binance上で実際の株式へ1:1で無料かつ即時に交換できると述べました。",
      "ru": "Binance сообщила, что провела листинг ARTYB/USDT, FRHCB/USDT, IBITB/USDT, IGVB/USDT и SOXXB/USDT, с доступом 24/7 и бесплатным мгновенным обменом 1:1 на реальные акции на Binance.",
      "fa": "بایننس اعلام کرد ARTYB/USDT، FRHCB/USDT، IBITB/USDT، IGVB/USDT و SOXXB/USDT را فهرست کرده است، با دسترسی ۲۴/۷ و تبدیل رایگان و فوری ۱:۱ به سهام واقعی در بایننس."
    }
  },
  {
    "id": "backpack-2026-11-26-chart-tp-sl",
    "exchange": "backpack",
    "date": "2026-11-26",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2125964977144291333",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Backpack lets traders drag TP/SL orders on the chart",
      "zh": "Backpack 支持在图表上直接拖动止盈止损",
      "fr": "Backpack permet de faire glisser les ordres TP/SL sur le graphique",
      "pt": "A Backpack permite arrastar ordens de TP/SL no gráfico",
      "ko": "Backpack, 차트에서 TP/SL 주문을 끌어 옮길 수 있게 함",
      "ja": "Backpack、チャート上でTP/SL注文をドラッグできるように",
      "ru": "Backpack позволяет перетаскивать ордера TP/SL на графике",
      "fa": "Backpack امکان کشیدن سفارش‌های TP/SL روی نمودار را می‌دهد"
    },
    "summary": {
      "en": "Backpack said traders can plot exits by dragging take-profit and stop-loss (TP/SL) orders directly on the chart.",
      "zh": "Backpack 表示，交易者现在可以直接在图表上拖动止盈和止损（TP/SL）来设置退出点。",
      "fr": "Backpack a indiqué que les traders peuvent placer leurs sorties en faisant glisser directement sur le graphique les ordres de prise de profit et de stop-loss (TP/SL).",
      "pt": "A Backpack informou que os traders podem marcar saídas arrastando ordens de take-profit e stop-loss (TP/SL) diretamente no gráfico.",
      "ko": "Backpack은 트레이더가 차트에서 익절·손절(TP/SL) 주문을 직접 끌어 청산 지점을 정할 수 있다고 밝혔습니다.",
      "ja": "Backpackは、トレーダーがチャート上で利確と損切り（TP/SL）の注文を直接ドラッグして出口を置けると述べました。",
      "ru": "Backpack сообщила, что трейдеры могут задавать выходы, перетаскивая ордера тейк-профита и стоп-лосса (TP/SL) прямо на графике.",
      "fa": "Backpack اعلام کرد معامله‌گران می‌توانند با کشیدن سفارش‌های حد سود و حد ضرر (TP/SL) مستقیماً روی نمودار، نقطه خروج را مشخص کنند."
    }
  },
  {
    "id": "okx-2026-11-25-x-drops-pump-europe",
    "exchange": "okx",
    "date": "2026-11-25",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2125577758889619880",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX Europe X Drops Club offers 82 million PUMP through 30 November",
      "zh": "OKX 欧洲 X Drops Club 推出 8200 万枚 PUMP 奖励，截止 11 月 30 日",
      "fr": "Le X Drops Club d’OKX Europe offre 82 millions de PUMP jusqu’au 30 novembre",
      "pt": "O X Drops Club da OKX Europe oferece 82 milhões de PUMP até 30 de novembro",
      "ko": "OKX 유럽 X Drops Club, 11월 30일까지 PUMP 8,200만 개",
      "ja": "OKXヨーロッパのX Drops Club、11月30日までPUMP 8,200万枚",
      "ru": "X Drops Club OKX Europe предлагает 82 миллиона PUMP до 30 ноября",
      "fa": "X Drops Club اروپا در OKX تا ۳۰ نوامبر ۸۲ میلیون PUMP ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said a new X Drops Club with Pump.fun has launched in Europe. Users can trade PUMP, HYPE, ZEC, TAO, NEAR, DOGE, SUI, LINK, UNI or ENA for a share of 82 million PUMP, with PUMP trades counting 3×, through 30 November.",
      "zh": "OKX 表示，与 Pump.fun 合作的新一期 X Drops Club 已在欧洲上线。用户交易 PUMP、HYPE、ZEC、TAO、NEAR、DOGE、SUI、LINK、UNI 或 ENA 即可瓜分 8200 万枚 PUMP，其中 PUMP 交易按 3 倍计算，活动截至 11 月 30 日。",
      "fr": "OKX a indiqué qu’un nouveau X Drops Club avec Pump.fun a été lancé en Europe. Les utilisateurs peuvent négocier PUMP, HYPE, ZEC, TAO, NEAR, DOGE, SUI, LINK, UNI ou ENA pour une part de 82 millions de PUMP, les transactions en PUMP comptant 3×, jusqu’au 30 novembre.",
      "pt": "A OKX informou que um novo X Drops Club com a Pump.fun foi lançado na Europa. Os usuários podem negociar PUMP, HYPE, ZEC, TAO, NEAR, DOGE, SUI, LINK, UNI ou ENA por uma parte de 82 milhões de PUMP, com negociações de PUMP contando 3×, até 30 de novembro.",
      "ko": "OKX는 Pump.fun과 함께하는 새 X Drops Club이 유럽에서 시작됐다고 밝혔습니다. 사용자는 11월 30일까지 PUMP, HYPE, ZEC, TAO, NEAR, DOGE, SUI, LINK, UNI 또는 ENA를 거래해 PUMP 8,200만 개의 몫을 얻을 수 있으며, PUMP 거래는 3배로 계산됩니다.",
      "ja": "OKXは、Pump.funとの新しいX Drops Clubがヨーロッパで始まったと述べました。利用者は11月30日までPUMP、HYPE、ZEC、TAO、NEAR、DOGE、SUI、LINK、UNIまたはENAを取引して8,200万PUMPの分け前を得られ、PUMPの取引は3倍でカウントされます。",
      "ru": "OKX сообщила, что в Европе запущен новый X Drops Club вместе с Pump.fun. Пользователи могут торговать PUMP, HYPE, ZEC, TAO, NEAR, DOGE, SUI, LINK, UNI или ENA ради доли из 82 миллионов PUMP, причём сделки с PUMP считаются с множителем 3×, до 30 ноября.",
      "fa": "OKX اعلام کرد یک X Drops Club جدید همراه با Pump.fun در اروپا راه‌اندازی شده است. کاربران می‌توانند تا ۳۰ نوامبر با معامله PUMP، HYPE، ZEC، TAO، NEAR، DOGE، SUI، LINK، UNI یا ENA سهمی از ۸۲ میلیون PUMP بگیرند و معاملات PUMP با ضریب ۳× حساب می‌شود."
    },
    "endsAt": "2026-11-30"
  },
  {
    "id": "okx-2026-11-25-australia-24-7-perps",
    "exchange": "okx",
    "date": "2026-11-25",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2125531191071678666",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX launches 24/7 equity and commodity perpetuals in Australia",
      "zh": "OKX 在澳大利亚上线全天候股票与大宗商品永续合约",
      "fr": "OKX lance en Australie des perpétuels actions et matières premières 24 h/24, 7 j/7",
      "pt": "A OKX lança perpétuos de ações e commodities 24/7 na Austrália",
      "ko": "OKX, 호주에서 24/7 주식·원자재 무기한 계약 출시",
      "ja": "OKX、オーストラリアで24時間年中無休の株式・コモディティ無期限契約を開始",
      "ru": "OKX запускает в Австралии бессрочные контракты на акции и сырьё 24/7",
      "fa": "OKX پرپچوال سهام و کالا را به‌صورت ۲۴/۷ در استرالیا عرضه کرد"
    },
    "summary": {
      "en": "OKX said its Australia CEO, Shane Chandra, told Ausbiz that OKX is the first global exchange to launch 24/7 equity and commodity perpetuals in Australia, giving eligible customers access to over 200 markets for trading and hedging.",
      "zh": "OKX 表示，其澳大利亚首席执行官 Shane Chandra 在 Ausbiz 采访中称，OKX 是首家在澳大利亚上线全天候股票与大宗商品永续合约的全球交易所，合资格客户可交易和对冲逾 200 个市场。",
      "fr": "OKX a indiqué que son directeur général pour l’Australie, Shane Chandra, a déclaré à Ausbiz qu’OKX est la première bourse mondiale à lancer en Australie des perpétuels actions et matières premières 24 h/24, 7 j/7, donnant aux clients éligibles accès à plus de 200 marchés pour négocier et se couvrir.",
      "pt": "A OKX informou que seu CEO na Austrália, Shane Chandra, disse à Ausbiz que a OKX é a primeira bolsa global a lançar na Austrália perpétuos de ações e commodities 24/7, dando a clientes elegíveis acesso a mais de 200 mercados para negociar e fazer hedge.",
      "ko": "OKX는 호주 CEO Shane Chandra가 Ausbiz에, OKX가 호주에서 24/7 주식·원자재 무기한 계약을 출시한 첫 글로벌 거래소이며 자격 있는 고객이 200개가 넘는 시장에서 거래하고 헤지할 수 있다고 말했다고 밝혔습니다.",
      "ja": "OKXは、オーストラリアCEOのShane ChandraがAusbizに対し、OKXはオーストラリアで24時間年中無休の株式・コモディティ無期限契約を開始した最初のグローバル取引所であり、対象の顧客は200を超える市場で取引とヘッジができると語ったと述べました。",
      "ru": "OKX сообщила, что её генеральный директор в Австралии Shane Chandra сказал Ausbiz, что OKX — первая глобальная биржа, запустившая в Австралии бессрочные контракты на акции и сырьё 24/7, и подходящие клиенты получают доступ более чем к 200 рынкам для торговли и хеджирования.",
      "fa": "OKX اعلام کرد مدیرعامل استرالیای آن، Shane Chandra، به Ausbiz گفت OKX نخستین صرافی جهانی است که پرپچوال سهام و کالا را به‌صورت ۲۴/۷ در استرالیا عرضه کرده و مشتریان واجد شرایط به بیش از ۲۰۰ بازار برای معامله و پوشش ریسک دسترسی دارند."
    }
  },
  {
    "id": "binance-2026-11-25-us-stock-vip-spreads",
    "exchange": "binance",
    "date": "2026-11-25",
    "category": "fees",
    "sourceUrl": "https://x.com/binance/status/2125427529607725502",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance cuts U.S. stock spreads to as low as 0.01% for higher VIP tiers",
      "zh": "币安美国股票点差随 VIP 等级降至低至 0.01%",
      "fr": "Binance réduit les spreads des actions américaines jusqu’à 0,01 % pour les paliers VIP supérieurs",
      "pt": "A Binance reduz os spreads de ações dos EUA para até 0,01% nos níveis VIP mais altos",
      "ko": "바이낸스, 더 높은 VIP 등급의 미국 주식 스프레드를 최저 0.01%로 인하",
      "ja": "Binance、上位VIPティアの米国株スプレッドを最低0.01%に引き下げ",
      "ru": "Binance снижает спреды акций США до 0,01% для более высоких VIP-уровней",
      "fa": "بایننس اسپرد سهام آمریکا را برای سطوح بالاتر VIP تا ۰٫۰۱٪ کاهش می‌دهد"
    },
    "summary": {
      "en": "Binance said users can trade U.S. stocks alongside crypto with more VIP perks and lower spreads, with spreads dropping from 0.05% to as low as 0.01% as they level up.",
      "zh": "币安表示，用户可在平台同时交易美国股票与加密资产，并随 VIP 等级提升获得更多权益；股票点差将从 0.05% 降至低至 0.01%。",
      "fr": "Binance a indiqué que les utilisateurs peuvent négocier des actions américaines aux côtés de la crypto, avec davantage d’avantages VIP et des spreads plus bas : les spreads passent de 0,05 % à 0,01 % au plus à mesure qu’ils montent de palier.",
      "pt": "A Binance informou que os usuários podem negociar ações dos EUA junto com cripto, com mais benefícios VIP e spreads menores, e que os spreads caem de 0,05% para até 0,01% conforme sobem de nível.",
      "ko": "바이낸스는 사용자가 암호화폐와 함께 미국 주식을 거래할 수 있고 VIP 혜택이 늘며 스프레드가 낮아진다고 밝혔습니다. 등급이 오르면 스프레드는 0.05%에서 최저 0.01%까지 내려갑니다.",
      "ja": "Binanceは、利用者が暗号資産と並行して米国株を取引でき、VIP特典が増えてスプレッドが下がると述べました。ティアが上がるとスプレッドは0.05%から最低0.01%まで下がります。",
      "ru": "Binance сообщила, что пользователи могут торговать акциями США вместе с криптоактивами, с большими VIP-привилегиями и более низкими спредами: по мере роста уровня спреды снижаются с 0,05% до 0,01%.",
      "fa": "بایننس اعلام کرد کاربران می‌توانند سهام آمریکا را کنار رمزارز معامله کنند، با مزایای VIP بیشتر و اسپرد کمتر؛ با بالا رفتن سطح، اسپرد از ۰٫۰۵٪ تا ۰٫۰۱٪ پایین می‌آید."
    }
  },
  {
    "id": "binance-2026-11-25-u-hold-apr-boost",
    "exchange": "binance",
    "date": "2026-11-25",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2125560800106475640",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance offers up to 1.8x base APR for holding U",
      "zh": "币安推出持有 U 最高 1.8 倍基础年化奖励",
      "fr": "Binance offre jusqu’à 1,8× l’APR de base pour la détention de U",
      "pt": "A Binance oferece até 1,8x o APR base por manter U",
      "ko": "바이낸스, U 보유 시 기본 APR 최대 1.8배 제공",
      "ja": "Binance、Uの保有で基本APRを最大1.8倍提供",
      "ru": "Binance предлагает до 1,8× базовой APR за хранение U",
      "fa": "بایننس برای نگهداری U تا ۱٫۸ برابر APR پایه ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said users who hold U can earn up to 1.8 times the base APR: the base rate for holding U, 1.5x for growing U holdings, and 1.3x for trading U pairs.",
      "zh": "币安表示，持有 U 的用户最高可获得 1.8 倍基础年化：持有 U 可获基础年化，增加 U 持仓可获 1.5 倍，交易 U 交易对可获 1.3 倍。",
      "fr": "Binance a indiqué que les utilisateurs qui détiennent U peuvent obtenir jusqu’à 1,8 fois l’APR de base : le taux de base pour détenir U, 1,5× pour augmenter les avoirs en U et 1,3× pour négocier des paires en U.",
      "pt": "A Binance informou que os usuários que mantêm U podem obter até 1,8 vezes o APR base: a taxa base por manter U, 1,5x por aumentar os saldos de U e 1,3x por negociar pares de U.",
      "ko": "바이낸스는 U를 보유한 사용자가 기본 APR의 최대 1.8배를 얻을 수 있다고 밝혔습니다. U를 보유하면 기본 금리, U 보유를 늘리면 1.5배, U 페어를 거래하면 1.3배입니다.",
      "ja": "Binanceは、Uを保有する利用者は基本APRの最大1.8倍を得られると述べました。Uの保有で基本レート、U保有の増加で1.5倍、Uペアの取引で1.3倍です。",
      "ru": "Binance сообщила, что пользователи, которые держат U, могут получать до 1,8 базовой APR: базовая ставка за хранение U, 1,5× за рост запасов U и 1,3× за торговлю парами с U.",
      "fa": "بایننس اعلام کرد کاربرانی که U نگه می‌دارند می‌توانند تا ۱٫۸ برابر APR پایه کسب کنند: نرخ پایه برای نگهداری U، ۱٫۵ برابر برای افزایش موجودی U و ۱٫۳ برابر برای معامله جفت‌های U."
    }
  },
  {
    "id": "binance-2026-11-25-night-spot-tournament-s11",
    "exchange": "binance",
    "date": "2026-11-25",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2125591225566695558",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Spot Trading Tournament Season 11 offers 5,000,000 NIGHT vouchers",
      "zh": "币安现货交易赛第 11 季推出 500 万枚 NIGHT 代币券奖励",
      "fr": "La saison 11 du tournoi de trading spot de Binance offre 5 000 000 de vouchers NIGHT",
      "pt": "A temporada 11 do torneio de trading spot da Binance oferece 5.000.000 vouchers de NIGHT",
      "ko": "바이낸스 현물 거래 토너먼트 시즌 11, NIGHT 바우처 5,000,000개",
      "ja": "Binance現物取引トーナメント第11シーズンはNIGHTバウチャー500万枚",
      "ru": "11-й сезон спотового турнира Binance предлагает 5 000 000 ваучеров NIGHT",
      "fa": "فصل ۱۱ مسابقه معاملات اسپات بایننس ۵٬۰۰۰٬۰۰۰ کوپن NIGHT ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said 5,000,000 NIGHT token vouchers are up for grabs in Spot Trading Tournament Season 11, and invited users to join for a chance to share the prize pool.",
      "zh": "币安表示，现货交易赛第 11 季将送出 500 万枚 NIGHT 代币券，用户可参赛竞争分得奖池。",
      "fr": "Binance a indiqué que 5 000 000 vouchers de jetons NIGHT sont à gagner lors de la saison 11 du Spot Trading Tournament, et a invité les utilisateurs à participer pour avoir une chance de partager la cagnotte.",
      "pt": "A Binance informou que 5.000.000 vouchers de token NIGHT estão em disputa na temporada 11 do Spot Trading Tournament e convidou os usuários a participar para ter a chance de dividir o prêmio.",
      "ko": "바이낸스는 현물 거래 토너먼트 시즌 11에서 NIGHT 토큰 바우처 5,000,000개가 걸려 있으며, 상금 풀을 나눌 기회를 위해 참여하라고 사용자를 초대했다고 밝혔습니다.",
      "ja": "Binanceは、現物取引トーナメント第11シーズンでNIGHTトークンバウチャー5,000,000枚が懸かっており、賞金プールを分け合うチャンスのために参加するよう利用者を招いたと述べました。",
      "ru": "Binance сообщила, что в 11-м сезоне Spot Trading Tournament разыгрываются 5 000 000 токен-ваучеров NIGHT, и пригласила пользователей участвовать ради шанса разделить призовой фонд.",
      "fa": "بایننس اعلام کرد در فصل ۱۱ Spot Trading Tournament تعداد ۵٬۰۰۰٬۰۰۰ کوپن توکن NIGHT برای بردن وجود دارد و کاربران را دعوت کرد برای شانس تقسیم جایزه شرکت کنند."
    }
  },
  {
    "id": "binance-2026-11-25-interpol-iptv-enforcement",
    "exchange": "binance",
    "date": "2026-11-25",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2125320470664729070",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance joins Interpol and Europol action that traced more than €26M in crypto",
      "zh": "币安参与国际刑警与欧警联合行动，追踪逾 2600 万欧元加密资产",
      "fr": "Binance participe à une action d’Interpol et d’Europol qui a tracé plus de 26 M€ en crypto",
      "pt": "A Binance participa de ação da Interpol e da Europol que rastreou mais de € 26 milhões em cripto",
      "ko": "바이낸스, 2,600만 유로가 넘는 암호자산을 추적한 인터폴·유로폴 작전에 참여",
      "ja": "Binance、2,600万ユーロ超の暗号資産を追跡したInterpolとEuropolの作戦に参加",
      "ru": "Binance присоединилась к операции Интерпола и Европола, отследившей более €26 млн в криптоактивах",
      "fa": "بایننس به عملیات اینترپل و یوروپل پیوست که بیش از ۲۶ میلیون یورو رمزارز را ردیابی کرد"
    },
    "summary": {
      "en": "Binance said it joined Interpol, Europol, Chainalysis and police from 11 countries to disrupt illegal IPTV networks, tracing more than €26 million in crypto. It also said that in 2025 it answered nearly 71,000 law-enforcement requests and confiscated $131 million in illicit funds.",
      "zh": "币安表示，已与国际刑警组织、欧洲刑警组织、Chainalysis 以及 11 个国家的警方合作打击非法 IPTV 网络，并追踪到逾 2600 万欧元的加密资产。币安还称，2025 年共响应近 7.1 万次执法请求，并没收 1.31 亿美元非法资金。",
      "fr": "Binance a indiqué avoir rejoint Interpol, Europol, Chainalysis et les polices de 11 pays pour perturber des réseaux IPTV illégaux, en traçant plus de 26 millions d’euros en crypto. Elle a aussi indiqué qu’en 2025 elle a répondu à près de 71 000 demandes des forces de l’ordre et confisqué 131 millions de dollars de fonds illicites.",
      "pt": "A Binance informou que se juntou à Interpol, à Europol, à Chainalysis e a polícias de 11 países para perturbar redes ilegais de IPTV, rastreando mais de € 26 milhões em cripto. Também disse que em 2025 respondeu a quase 71.000 pedidos de autoridades e confiscou US$ 131 milhões em fundos ilícitos.",
      "ko": "바이낸스는 인터폴, 유로폴, Chainalysis 및 11개국 경찰과 함께 불법 IPTV 네트워크를 교란하고 2,600만 유로가 넘는 암호자산을 추적했다고 밝혔습니다. 2025년에는 법 집행 요청 약 71,000건에 응답하고 불법 자금 1억 3,100만 달러를 몰수했다고도 했습니다.",
      "ja": "Binanceは、Interpol、Europol、Chainalysisおよび11カ国の警察とともに違法なIPTVネットワークを妨害し、2,600万ユーロ超の暗号資産を追跡したと述べました。2025年には法執行機関の要請約71,000件に応え、不正資金1億3,100万ドルを没収したとも述べました。",
      "ru": "Binance сообщила, что вместе с Интерполом, Европолом, Chainalysis и полицией 11 стран нарушала работу незаконных сетей IPTV и отследила более 26 миллионов евро в криптоактивах. Также в 2025 году она ответила почти на 71 000 запросов правоохранительных органов и конфисковала 131 миллион долларов незаконных средств.",
      "fa": "بایننس اعلام کرد همراه با اینترپل، یوروپل، Chainalysis و پلیس ۱۱ کشور برای مختل کردن شبکه‌های غیرقانونی IPTV همکاری کرده و بیش از ۲۶ میلیون یورو رمزارز را ردیابی کرده است. همچنین گفت در ۲۰۲۵ به نزدیک ۷۱٬۰۰۰ درخواست نهادهای انتظامی پاسخ داده و ۱۳۱ میلیون دلار وجوه غیرقانونی را ضبط کرده است."
    }
  },
  {
    "id": "binance-2026-11-25-bonanza-1m-usdc",
    "exchange": "binance",
    "date": "2026-11-25",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2125527956525035524",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance launches BIG Binance Bonanza with up to 1M USDC in rewards",
      "zh": "币安推出 BIG Binance Bonanza 活动，奖池最高 100 万 USDC",
      "fr": "Binance lance BIG Binance Bonanza avec jusqu’à 1 million d’USDC de récompenses",
      "pt": "A Binance lança o BIG Binance Bonanza com até 1 milhão de USDC em recompensas",
      "ko": "바이낸스, 최대 100만 USDC 보상의 BIG Binance Bonanza 시작",
      "ja": "Binance、報酬最大100万USDCのBIG Binance Bonanzaを開始",
      "ru": "Binance запускает BIG Binance Bonanza с наградами до 1 млн USDC",
      "fa": "بایننس BIG Binance Bonanza را با پاداش تا ۱ میلیون USDC آغاز کرد"
    },
    "summary": {
      "en": "Binance said its Black Friday and Thanksgiving BIG Binance Bonanza campaign is live with up to 1 million USDC in rewards. Users can complete eligible tasks, unlock reward tiers, and claim a share of the pool.",
      "zh": "币安表示，黑色星期五与感恩节 BIG Binance Bonanza 活动已上线，奖池最高 100 万 USDC。用户可完成合资格任务、解锁奖励档位并领取份额。",
      "fr": "Binance a indiqué que sa campagne Black Friday et Thanksgiving BIG Binance Bonanza est en ligne, avec jusqu’à 1 million d’USDC de récompenses. Les utilisateurs peuvent accomplir des tâches éligibles, débloquer des paliers de récompense et réclamer une part de la cagnotte.",
      "pt": "A Binance informou que a campanha de Black Friday e Ação de Graças BIG Binance Bonanza está no ar, com até 1 milhão de USDC em recompensas. Os usuários podem concluir tarefas elegíveis, desbloquear níveis de recompensa e reivindicar uma parte do pool.",
      "ko": "바이낸스는 블랙 프라이데이와 추수감사절 BIG Binance Bonanza 캠페인이 최대 100만 USDC 보상으로 진행 중이라고 밝혔습니다. 사용자는 자격 있는 과제를 완료하고 보상 등급을 열어 풀의 몫을 받을 수 있습니다.",
      "ja": "Binanceは、ブラックフライデーと感謝祭のBIG Binance Bonanzaキャンペーンが最大100万USDCの報酬で開催中だと述べました。利用者は対象のタスクを完了し、報酬ティアを解除してプールの分け前を受け取れます。",
      "ru": "Binance сообщила, что кампания BIG Binance Bonanza к Чёрной пятнице и Дню благодарения идёт с наградами до 1 миллиона USDC. Пользователи могут выполнять подходящие задания, открывать уровни наград и забирать долю пула.",
      "fa": "بایننس اعلام کرد کمپین جمعه سیاه و روز شکرگزاری BIG Binance Bonanza با پاداش تا ۱ میلیون USDC فعال است. کاربران می‌توانند کارهای واجد شرایط را انجام دهند، سطوح پاداش را باز کنند و سهمی از استخر را بگیرند."
    }
  },
  {
    "id": "backpack-2026-11-25-geod-spot",
    "exchange": "backpack",
    "date": "2026-11-25",
    "category": "listing",
    "sourceUrl": "https://x.com/Backpack/status/2125276532465938575",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "GEOD spot market goes live on Backpack",
      "zh": "Backpack 上线 GEOD 现货市场",
      "fr": "Le marché spot GEOD est en ligne sur Backpack",
      "pt": "O mercado spot de GEOD entra no ar na Backpack",
      "ko": "Backpack에서 GEOD 현물 시장 개시",
      "ja": "BackpackでGEODの現物市場が開始",
      "ru": "Спотовый рынок GEOD открыт на Backpack",
      "fa": "بازار اسپات GEOD در Backpack فعال شد"
    },
    "summary": {
      "en": "Backpack said the GEOD spot market is now available. GEOD is the native token of the GEODNET project, which operates a decentralized network of satellite mining stations that provide real-time precision geospatial data for robots, drones, and physical AI.",
      "zh": "Backpack 表示 GEOD 现货市场现已上线。GEOD 是 GEODNET 项目的原生代币，该项目运营去中心化卫星挖矿站点网络，为机器人、无人机和实体 AI 提供实时高精度地理空间数据。",
      "fr": "Backpack a indiqué que le marché spot GEOD est désormais disponible. GEOD est le jeton natif du projet GEODNET, qui exploite un réseau décentralisé de stations de minage satellitaire fournissant des données géospatiales de précision en temps réel pour les robots, les drones et l’IA physique.",
      "pt": "A Backpack informou que o mercado spot de GEOD já está disponível. GEOD é o token nativo do projeto GEODNET, que opera uma rede descentralizada de estações de mineração por satélite que fornecem dados geoespaciais de precisão em tempo real para robôs, drones e IA física.",
      "ko": "Backpack은 GEOD 현물 시장이 이제 이용 가능하다고 밝혔습니다. GEOD는 GEODNET 프로젝트의 네이티브 토큰이며, 이 프로젝트는 로봇, 드론, 피지컬 AI를 위해 실시간 정밀 지리공간 데이터를 제공하는 위성 채굴 스테이션의 탈중앙 네트워크를 운영합니다.",
      "ja": "Backpackは、GEODの現物市場が利用可能になったと述べました。GEODはGEODNETプロジェクトのネイティブトークンで、同プロジェクトはロボット、ドローン、フィジカルAI向けにリアルタイムの高精度な地理空間データを提供する衛星マイニングステーションの分散ネットワークを運営しています。",
      "ru": "Backpack сообщила, что спотовый рынок GEOD теперь доступен. GEOD — нативный токен проекта GEODNET, который управляет децентрализованной сетью спутниковых майнинговых станций, дающих в реальном времени точные геопространственные данные для роботов, дронов и физического ИИ.",
      "fa": "Backpack اعلام کرد بازار اسپات GEOD اکنون در دسترس است. GEOD توکن بومی پروژه GEODNET است که شبکه‌ای غیرمتمرکز از ایستگاه‌های استخراج ماهواره‌ای را اداره می‌کند و برای ربات‌ها، پهپادها و هوش مصنوعی فیزیکی داده مکانی دقیق و لحظه‌ای فراهم می‌کند."
    }
  },
  {
    "id": "okx-2026-11-24-okxice-venue-live",
    "exchange": "okx",
    "date": "2026-11-24",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2124913420285710818",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKXICE Tokenized Securities Venue is now live",
      "zh": "OKXICE 代币化证券交易场所现已上线",
      "fr": "L’OKXICE Tokenized Securities Venue est désormais en ligne",
      "pt": "O OKXICE Tokenized Securities Venue já está no ar",
      "ko": "OKXICE 토큰화 증권 거래 장소가 개시",
      "ja": "OKXICEトークン化証券の取引会場が稼働",
      "ru": "Площадка токенизированных ценных бумаг OKXICE открыта",
      "fa": "محل معاملات اوراق بهادار توکنیزه‌شده OKXICE فعال شد"
    },
    "summary": {
      "en": "OKX said the OKXICE Tokenized Securities Venue is now live, allowing users to trade stocks 24/7 on OKX.",
      "zh": "OKX 表示，OKXICE 代币化证券交易场所现已上线，用户可在 OKX 上全天候交易股票。",
      "fr": "OKX a indiqué que l’OKXICE Tokenized Securities Venue est désormais en ligne, ce qui permet aux utilisateurs de négocier des actions 24 h/24, 7 j/7 sur OKX.",
      "pt": "A OKX informou que o OKXICE Tokenized Securities Venue já está no ar, permitindo que os usuários negociem ações 24/7 na OKX.",
      "ko": "OKX는 OKXICE 토큰화 증권 거래 장소가 개시되어 사용자가 OKX에서 주식을 24/7로 거래할 수 있다고 밝혔습니다.",
      "ja": "OKXは、OKXICEトークン化証券の取引会場が稼働し、利用者がOKXで株式を24時間年中無休で取引できると述べました。",
      "ru": "OKX сообщила, что площадка токенизированных ценных бумаг OKXICE открыта и пользователи могут торговать акциями 24/7 на OKX.",
      "fa": "OKX اعلام کرد محل معاملات اوراق بهادار توکنیزه‌شده OKXICE فعال شده و کاربران می‌توانند در OKX سهام را به‌صورت ۲۴/۷ معامله کنند."
    }
  },
  {
    "id": "okx-2026-11-24-coindesk-aa-rating",
    "exchange": "okx",
    "date": "2026-11-24",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2125064512768446934",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX ranks among the top three exchanges in CoinDesk’s AA-rated benchmark",
      "zh": "OKX 在 CoinDesk 交易所基准中获 AA 评级并跻身全球前三",
      "fr": "OKX figure parmi les trois premières bourses du référentiel noté AA de CoinDesk",
      "pt": "A OKX fica entre as três principais bolsas no benchmark com nota AA da CoinDesk",
      "ko": "OKX, CoinDesk의 AA 등급 벤치마크에서 거래소 상위 3곳 안에 들어",
      "ja": "OKX、CoinDeskのAA評価ベンチマークで取引所上位3位以内",
      "ru": "OKX вошла в тройку бирж бенчмарка CoinDesk с рейтингом AA",
      "fa": "OKX در بنچمارک دارای رتبه AA در CoinDesk میان سه صرافی برتر قرار گرفت"
    },
    "summary": {
      "en": "OKX said it ranked among the top three global exchanges in the latest CoinDesk Exchange Benchmark and achieved an AA rating, and that it will keep raising the bar for security, compliance and market quality.",
      "zh": "OKX 表示，在最新的 CoinDesk 交易所基准中跻身全球前三并获得 AA 评级，将继续提升安全、合规与市场质量。",
      "fr": "OKX a indiqué figurer parmi les trois premières bourses mondiales du dernier CoinDesk Exchange Benchmark et avoir obtenu une note AA, et qu’elle continuera d’élever le niveau en matière de sécurité, de conformité et de qualité de marché.",
      "pt": "A OKX informou que ficou entre as três principais bolsas globais no mais recente CoinDesk Exchange Benchmark e obteve nota AA, e que seguirá elevando o padrão de segurança, conformidade e qualidade de mercado.",
      "ko": "OKX는 최신 CoinDesk Exchange Benchmark에서 글로벌 거래소 상위 3곳 안에 들고 AA 등급을 받았으며, 보안, 준수, 시장 품질의 기준을 계속 높이겠다고 밝혔습니다.",
      "ja": "OKXは、最新のCoinDesk Exchange Benchmarkでグローバル取引所の上位3位以内に入りAA評価を獲得し、セキュリティ、コンプライアンス、市場品質の水準を上げ続けると述べました。",
      "ru": "OKX сообщила, что вошла в тройку мировых бирж в последнем CoinDesk Exchange Benchmark и получила рейтинг AA, и что продолжит повышать планку безопасности, комплаенса и качества рынка.",
      "fa": "OKX اعلام کرد در تازه‌ترین CoinDesk Exchange Benchmark میان سه صرافی جهانی برتر قرار گرفته و رتبه AA گرفته است و سطح امنیت، انطباق و کیفیت بازار را همچنان بالا خواهد برد."
    }
  },
  {
    "id": "okx-2026-11-24-card-2pct-cashback",
    "exchange": "okx",
    "date": "2026-11-24",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2125167551835725933",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX Card offers 2% extra cashback through 30 November",
      "zh": "OKX 卡活动至 11 月 30 日，额外返还 2% 消费",
      "fr": "L’OKX Card offre 2 % de cashback supplémentaire jusqu’au 30 novembre",
      "pt": "O OKX Card oferece 2% de cashback extra até 30 de novembro",
      "ko": "OKX 카드, 11월 30일까지 추가 캐시백 2%",
      "ja": "OKX Card、11月30日まで追加キャッシュバック2%",
      "ru": "OKX Card даёт дополнительные 2% кэшбэка до 30 ноября",
      "fa": "کارت OKX تا ۳۰ نوامبر ۲٪ کش‌بک اضافه می‌دهد"
    },
    "summary": {
      "en": "OKX said users who use the OKX Card by 30 November can earn 2% extra cashback on eligible spend, up to €20 extra, and can add USDG, spend abroad, and pay with no FX fees.",
      "zh": "OKX 表示，在 11 月 30 日前使用 OKX 卡，合资格消费可获额外 2% 返现，最高额外 20 欧元；用户可充值 USDG、在境外消费，且无外汇手续费。",
      "fr": "OKX a indiqué que les utilisateurs qui utilisent l’OKX Card d’ici le 30 novembre peuvent obtenir 2 % de cashback supplémentaire sur les dépenses éligibles, jusqu’à 20 € de plus, et peuvent ajouter des USDG, dépenser à l’étranger et payer sans frais de change.",
      "pt": "A OKX informou que os usuários que usarem o OKX Card até 30 de novembro podem ganhar 2% de cashback extra em gastos elegíveis, até € 20 a mais, e podem adicionar USDG, gastar no exterior e pagar sem taxas de câmbio.",
      "ko": "OKX는 11월 30일까지 OKX 카드를 쓰면 자격 있는 지출에서 추가 캐시백 2%, 최대 추가 €20를 얻을 수 있고, USDG를 넣고 해외에서 쓰며 환전 수수료 없이 결제할 수 있다고 밝혔습니다.",
      "ja": "OKXは、11月30日までにOKX Cardを使うと対象の支出で追加キャッシュバック2%、追加で最大€20を得られ、USDGを追加し、海外で使い、為替手数料なしで支払えると述べました。",
      "ru": "OKX сообщила, что пользователи, которые воспользуются OKX Card до 30 ноября, могут получить дополнительные 2% кэшбэка с подходящих трат, до €20 сверх того, а также добавить USDG, тратить за рубежом и платить без комиссий за обмен валюты.",
      "fa": "OKX اعلام کرد کاربرانی که تا ۳۰ نوامبر از کارت OKX استفاده کنند می‌توانند روی خرج واجد شرایط ۲٪ کش‌بک اضافه، حداکثر ۲۰ یورو اضافه، بگیرند و USDG اضافه کنند، در خارج خرج کنند و بدون کارمزد تبدیل ارز بپردازند."
    },
    "endsAt": "2026-11-30"
  },
  {
    "id": "binance-2026-11-24-sxt-simple-earn-rewards",
    "exchange": "binance",
    "date": "2026-11-24",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2124925949473124370",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance offers $500,000 in SXT rewards on Simple Earn",
      "zh": "币安简单赚币推出 50 万美元 SXT 奖励",
      "fr": "Binance offre 500 000 $ de récompenses SXT sur Simple Earn",
      "pt": "A Binance oferece US$ 500.000 em recompensas SXT no Simple Earn",
      "ko": "바이낸스, Simple Earn에서 SXT 보상 50만 달러 제공",
      "ja": "Binance、Simple EarnでSXT報酬50万ドルを提供",
      "ru": "Binance предлагает награды SXT на $500 000 в Simple Earn",
      "fa": "بایننس در Simple Earn پاداش SXT به ارزش ۵۰۰٬۰۰۰ دلار ارائه می‌کند"
    },
    "summary": {
      "en": "Binance said $500,000 in Space and Time (SXT) rewards are available on the Binance Simple Earn Leaderboard and Locked Products. Users can subscribe, earn campaign points, and compete for a share of the rewards.",
      "zh": "币安表示，将在简单赚币排行榜和锁仓产品中提供价值 50 万美元的 Space and Time（SXT）奖励。用户可申购、赚取活动积分并竞争分得奖励。",
      "fr": "Binance a indiqué que 500 000 $ de récompenses Space and Time (SXT) sont disponibles sur le classement Binance Simple Earn et les produits verrouillés. Les utilisateurs peuvent souscrire, gagner des points de campagne et concourir pour une part des récompenses.",
      "pt": "A Binance informou que US$ 500.000 em recompensas Space and Time (SXT) estão disponíveis no ranking do Binance Simple Earn e nos Locked Products. Os usuários podem subscrever, ganhar pontos da campanha e competir por uma parte das recompensas.",
      "ko": "바이낸스는 Space and Time(SXT) 보상 50만 달러가 바이낸스 Simple Earn 리더보드와 잠금 상품에서 제공된다고 밝혔습니다. 사용자는 가입하고 캠페인 포인트를 얻어 보상 몫을 두고 경쟁할 수 있습니다.",
      "ja": "Binanceは、Space and Time（SXT）の報酬50万ドルがBinance Simple Earnのリーダーボードとロック商品で提供されると述べました。利用者は申し込み、キャンペーンポイントを獲得し、報酬の分け前を競えます。",
      "ru": "Binance сообщила, что награды Space and Time (SXT) на $500 000 доступны в таблице лидеров Binance Simple Earn и в продуктах с блокировкой. Пользователи могут подписаться, зарабатывать баллы кампании и соревноваться за долю наград.",
      "fa": "بایننس اعلام کرد پاداش Space and Time (SXT) به ارزش ۵۰۰٬۰۰۰ دلار در جدول رتبه‌بندی Binance Simple Earn و محصولات قفل‌شده موجود است. کاربران می‌توانند اشتراک کنند، امتیاز کمپین بگیرند و برای سهمی از پاداش رقابت کنند."
    }
  },
  {
    "id": "binance-2026-11-24-doj-asset-forfeiture",
    "exchange": "binance",
    "date": "2026-11-24",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2125198606139633797",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance says it is working with the U.S. DOJ on frozen assets",
      "zh": "币安称正与美国司法部协作处理被冻结资产",
      "fr": "Binance indique travailler avec le département de la Justice des États-Unis sur des actifs gelés",
      "pt": "A Binance diz que está trabalhando com o Departamento de Justiça dos EUA sobre ativos congelados",
      "ko": "바이낸스, 동결된 자산에 대해 미국 법무부와 협력 중이라고 밝혀",
      "ja": "Binance、凍結された資産について米司法省と協力していると発表",
      "ru": "Binance сообщила, что работает с Минюстом США по замороженным активам",
      "fa": "بایننس می‌گوید درباره دارایی‌های مسدودشده با وزارت دادگستری آمریکا کار می‌کند"
    },
    "summary": {
      "en": "Binance said it is coordinating closely with the U.S. Department of Justice and industry partners who have helped freeze assets impacted by the incident, and that it expects to keep cooperating through the asset-forfeiture process with the goal of supporting the return of affected funds as efficiently as possible.",
      "zh": "币安表示，正在与美国司法部以及协助冻结受事件影响资产的行业伙伴密切协作，并将在资产没收流程中继续配合，目标是尽快协助返还受影响资金。",
      "fr": "Binance a indiqué coordonner étroitement ses efforts avec le département de la Justice des États-Unis et des partenaires du secteur qui ont aidé à geler des actifs touchés par l’incident, et qu’elle compte continuer à coopérer tout au long de la procédure de confiscation d’actifs afin de favoriser le retour des fonds concernés aussi efficacement que possible.",
      "pt": "A Binance informou que está coordenando de perto com o Departamento de Justiça dos EUA e com parceiros do setor que ajudaram a congelar ativos afetados pelo incidente, e que espera seguir cooperando ao longo do processo de perdimento de ativos, com o objetivo de apoiar a devolução dos fundos afetados da forma mais eficiente possível.",
      "ko": "바이낸스는 사건으로 영향받은 자산의 동결을 도운 미국 법무부 및 업계 파트너와 긴밀히 조율하고 있으며, 영향받은 자금의 반환을 가능한 한 효율적으로 지원하기 위해 자산 몰수 절차 내내 계속 협력할 것으로 본다고 밝혔습니다.",
      "ja": "Binanceは、事案の影響を受けた資産の凍結を助けた米司法省および業界のパートナーと緊密に調整しており、影響を受けた資金の返還をできるだけ効率的に支えるため、資産没収の手続きを通じて協力を続ける見込みだと述べました。",
      "ru": "Binance сообщила, что тесно координируется с Министерством юстиции США и отраслевыми партнёрами, которые помогли заморозить активы, затронутые инцидентом, и рассчитывает продолжать сотрудничество в ходе конфискации активов, чтобы как можно эффективнее содействовать возврату затронутых средств.",
      "fa": "بایننس اعلام کرد با وزارت دادگستری آمریکا و شرکای صنعت که به مسدود کردن دارایی‌های متأثر از حادثه کمک کرده‌اند هماهنگی نزدیک دارد و انتظار دارد در فرایند مصادره دارایی همکاری را ادامه دهد، با هدف پشتیبانی از بازگرداندن وجوه متأثر به کارآمدترین شکل ممکن."
    }
  },
  {
    "id": "binance-2026-11-24-cboe-benchmark-data",
    "exchange": "binance",
    "date": "2026-11-24",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2125168223339360655",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance collaborates with Cboe on real-time market benchmark data",
      "zh": "币安与 Cboe 合作提供实时市场基准数据",
      "fr": "Binance collabore avec Cboe sur des données de référence de marché en temps réel",
      "pt": "A Binance colabora com a Cboe em dados de referência de mercado em tempo real",
      "ko": "바이낸스, 실시간 시장 벤치마크 데이터로 Cboe와 협력",
      "ja": "Binance、リアルタイムの市場ベンチマークデータでCboeと協力",
      "ru": "Binance сотрудничает с Cboe по данным рыночных бенчмарков в реальном времени",
      "fa": "بایننس با Cboe روی داده معیار بازار به‌صورت لحظه‌ای همکاری می‌کند"
    },
    "summary": {
      "en": "Binance said it is collaborating with Cboe to bring trusted real-time market benchmark data to users, bringing fragmented market information together in one place.",
      "zh": "币安表示与 Cboe 合作，向用户提供可信的实时市场基准数据，将分散的市场信息集中到一处。",
      "fr": "Binance a indiqué collaborer avec Cboe pour apporter aux utilisateurs des données de référence de marché fiables et en temps réel, en rassemblant en un seul endroit des informations de marché fragmentées.",
      "pt": "A Binance informou que está colaborando com a Cboe para levar aos usuários dados confiáveis de referência de mercado em tempo real, reunindo informações de mercado fragmentadas em um só lugar.",
      "ko": "바이낸스는 흩어진 시장 정보를 한곳에 모아 신뢰할 수 있는 실시간 시장 벤치마크 데이터를 사용자에게 제공하기 위해 Cboe와 협력한다고 밝혔습니다.",
      "ja": "Binanceは、断片化した市場情報を一か所にまとめ、信頼できるリアルタイムの市場ベンチマークデータを利用者に届けるためCboeと協力していると述べました。",
      "ru": "Binance сообщила, что сотрудничает с Cboe, чтобы дать пользователям надёжные данные рыночных бенчмарков в реальном времени и собрать разрозненную рыночную информацию в одном месте.",
      "fa": "بایننس اعلام کرد با Cboe همکاری می‌کند تا داده معیار بازار قابل اعتماد و لحظه‌ای را به کاربران برساند و اطلاعات پراکنده بازار را در یک جا گرد آورد."
    }
  },
  {
    "id": "backpack-2026-11-24-stock-rfq",
    "exchange": "backpack",
    "date": "2026-11-24",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2125212578670637316",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Backpack launches RFQ for stocks",
      "zh": "Backpack 推出股票询价交易（RFQ）",
      "fr": "Backpack lance le RFQ pour les actions",
      "pt": "A Backpack lança RFQ para ações",
      "ko": "Backpack, 주식 RFQ 출시",
      "ja": "Backpack、株式のRFQを開始",
      "ru": "Backpack запускает RFQ для акций",
      "fa": "Backpack برای سهام RFQ را راه‌اندازی کرد"
    },
    "summary": {
      "en": "Backpack introduced RFQ for stocks, letting traders compete directly with its executing broker by providing two-sided quotes for all stock order flow. It said combining native liquidity with traditional-finance liquidity is meant to improve fills and prices in an open-access liquidity marketplace, and pointed traders to documentation to get started.",
      "zh": "Backpack 推出股票询价交易（RFQ），交易者可通过提供双边报价，直接与其执行经纪商竞价全部股票订单流。该所表示，将平台自身流动性与传统金融流动性结合，旨在改善成交与价格，并形成开放接入的流动性市场，同时提供文档供接入使用。",
      "fr": "Backpack a lancé le RFQ pour les actions, permettant aux traders de concurrencer directement son courtier d’exécution en fournissant des cotations des deux côtés pour l’ensemble du flux d’ordres d’actions. Elle a indiqué que combiner la liquidité native et celle de la finance traditionnelle vise à améliorer les exécutions et les prix sur une place de liquidité en accès ouvert, et a orienté les traders vers la documentation pour commencer.",
      "pt": "A Backpack apresentou RFQ para ações, permitindo que os traders concorram diretamente com seu corretor de execução ao fornecer cotações dos dois lados para todo o fluxo de ordens de ações. Disse que combinar a liquidez nativa com a liquidez das finanças tradicionais visa melhorar as execuções e os preços em um mercado de liquidez de acesso aberto, e indicou aos traders a documentação para começar.",
      "ko": "Backpack은 주식 RFQ를 도입해 트레이더가 모든 주식 주문 흐름에 양방향 호가를 제시하며 자사 체결 브로커와 직접 경쟁할 수 있게 했습니다. 자체 유동성과 전통 금융 유동성을 결합하는 것은 개방형 접근의 유동성 시장에서 체결과 가격을 개선하기 위한 것이며, 시작을 위한 문서를 안내했다고 밝혔습니다.",
      "ja": "Backpackは株式のRFQを導入し、トレーダーがすべての株式注文フローに両方向の気配を出して執行ブローカーと直接競争できるようにしました。ネイティブ流動性と伝統金融の流動性を組み合わせるのは、オープンアクセスの流動性市場で約定と価格を改善するためだと述べ、始めるためのドキュメントを案内しました。",
      "ru": "Backpack представила RFQ для акций, чтобы трейдеры могли напрямую конкурировать с её исполняющим брокером, давая двусторонние котировки на весь поток заявок по акциям. Сочетание собственной ликвидности с ликвидностью традиционных финансов призвано улучшить исполнения и цены на площадке ликвидности с открытым доступом; трейдерам указали документацию, чтобы начать.",
      "fa": "Backpack برای سهام RFQ را معرفی کرد تا معامله‌گران با دادن قیمت دوطرفه برای همه جریان سفارش سهام، مستقیماً با کارگزار اجرایی آن رقابت کنند. گفت ترکیب نقدینگی بومی با نقدینگی مالی سنتی برای بهتر شدن اجرا و قیمت در یک بازار نقدینگی با دسترسی باز است و برای شروع معامله‌گران را به مستندات ارجاع داد."
    }
  },
  {
    "id": "okx-2026-11-23-simple-options-tokenized-stocks",
    "exchange": "okx",
    "date": "2026-11-23",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2124707039557333006",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "OKX offers Simple Options strategies on tokenized stocks",
      "zh": "OKX 为代币化股票提供简单期权策略",
      "fr": "OKX propose des stratégies Simple Options sur les actions tokenisées",
      "pt": "A OKX oferece estratégias Simple Options em ações tokenizadas",
      "ko": "OKX, 토큰화 주식에 Simple Options 전략을 제공",
      "ja": "OKX、トークン化株式でSimple Optionsの戦略を提供",
      "ru": "OKX предлагает стратегии Simple Options по токенизированным акциям",
      "fa": "OKX راهبردهای Simple Options را روی سهام توکنیزه‌شده ارائه می‌کند"
    },
    "summary": {
      "en": "OKX said users can explore four core strategies with Simple Options on tokenized stocks, starting from 0.01 contract, equivalent to one tokenized share, in eligible regions only.",
      "zh": "OKX 表示，合资格地区的用户可在代币化股票上使用简单期权的四种核心策略，最低从 0.01 张合约起，相当于一股代币化股票。",
      "fr": "OKX a indiqué que les utilisateurs peuvent explorer quatre stratégies de base avec Simple Options sur les actions tokenisées, à partir de 0,01 contrat, soit une action tokenisée, uniquement dans les régions éligibles.",
      "pt": "A OKX informou que os usuários podem explorar quatro estratégias centrais com Simple Options em ações tokenizadas, a partir de 0,01 contrato, equivalente a uma ação tokenizada, somente em regiões elegíveis.",
      "ko": "OKX는 자격 있는 지역에서만 사용자가 토큰화 주식의 Simple Options로 핵심 전략 4가지를 살펴볼 수 있으며, 0.01계약부터 시작하고 이는 토큰화 주식 1주에 해당한다고 밝혔습니다.",
      "ja": "OKXは、対象地域に限って、利用者がトークン化株式のSimple Optionsで4つの中核戦略を検討でき、0.01枚の契約、つまりトークン化株式1株相当から始まると述べました。",
      "ru": "OKX сообщила, что пользователи могут изучить четыре основные стратегии Simple Options по токенизированным акциям, начиная с 0,01 контракта, что равно одной токенизированной акции, только в подходящих регионах.",
      "fa": "OKX اعلام کرد کاربران فقط در مناطق واجد شرایط می‌توانند چهار راهبرد اصلی Simple Options را روی سهام توکنیزه‌شده بررسی کنند، از ۰٫۰۱ قرارداد که برابر یک سهم توکنیزه‌شده است."
    }
  },
  {
    "id": "binance-2026-11-23-independent-security-reviews",
    "exchange": "binance",
    "date": "2026-11-23",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2124867398344052960",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance hires Mandiant, SlowMist and Verichains for security reviews",
      "zh": "币安聘请 Mandiant、慢雾和 Verichains 开展独立安全审查",
      "fr": "Binance engage Mandiant, SlowMist et Verichains pour des examens de sécurité",
      "pt": "A Binance contrata Mandiant, SlowMist e Verichains para revisões de segurança",
      "ko": "바이낸스, 보안 검토를 위해 Mandiant, SlowMist, Verichains를 선임",
      "ja": "Binance、セキュリティ審査にMandiant、SlowMist、Verichainsを起用",
      "ru": "Binance привлекла Mandiant, SlowMist и Verichains для проверок безопасности",
      "fa": "بایننس برای بازبینی امنیتی Mandiant، SlowMist و Verichains را به کار گرفت"
    },
    "summary": {
      "en": "Binance said it has engaged Mandiant, SlowMist and Verichains for independent reviews of its security procedures. It said the reviews will validate its current security infrastructure, assess its security posture going forward, and help strengthen user-asset protections, and that it is committed to acting on the findings.",
      "zh": "币安表示已聘请 Mandiant、慢雾（SlowMist）和 Verichains 对其安全流程进行独立审查，审查将核验现有安全基础设施、评估后续安全态势，并加强用户资产保护；币安称将根据审查结果采取行动。",
      "fr": "Binance a indiqué avoir engagé Mandiant, SlowMist et Verichains pour des examens indépendants de ses procédures de sécurité. Elle a précisé que les examens valideront son infrastructure de sécurité actuelle, évalueront sa posture de sécurité à venir et aideront à renforcer la protection des actifs des utilisateurs, et qu’elle s’engage à donner suite aux conclusions.",
      "pt": "A Binance informou que contratou Mandiant, SlowMist e Verichains para revisões independentes de seus procedimentos de segurança. Disse que as revisões validarão a infraestrutura de segurança atual, avaliarão a postura de segurança daqui para a frente e ajudarão a reforçar a proteção dos ativos dos usuários, e que está comprometida a agir de acordo com os achados.",
      "ko": "바이낸스는 보안 절차에 대한 독립 검토를 위해 Mandiant, SlowMist, Verichains를 선임했다고 밝혔습니다. 검토는 현재 보안 인프라를 검증하고 앞으로의 보안 태세를 평가하며 사용자 자산 보호를 강화하는 데 도움이 되고, 바이낸스는 결과에 따라 조치하겠다고 했습니다.",
      "ja": "Binanceは、セキュリティ手順の独立した審査のためMandiant、SlowMist、Verichainsに依頼したと述べました。審査は現在のセキュリティ基盤を検証し、今後のセキュリティ態勢を評価し、利用者資産の保護強化に役立ち、Binanceは指摘に基づいて対応すると約束しているとしました。",
      "ru": "Binance сообщила, что привлекла Mandiant, SlowMist и Verichains для независимых проверок своих процедур безопасности. Проверки подтвердят текущую инфраструктуру безопасности, оценят дальнейшую позицию по безопасности и помогут усилить защиту активов пользователей; Binance обязуется действовать по результатам.",
      "fa": "بایننس اعلام کرد برای بازبینی مستقل رویه‌های امنیتی خود Mandiant، SlowMist و Verichains را به کار گرفته است. گفت بازبینی‌ها زیرساخت امنیتی فعلی را اعتبارسنجی می‌کنند، وضعیت امنیتی پیش رو را ارزیابی می‌کنند و به تقویت حفاظت از دارایی کاربران کمک می‌کنند، و متعهد است بر اساس یافته‌ها اقدام کند."
    }
  },
  {
    "id": "binance-2026-11-23-ant-stock-options",
    "exchange": "binance",
    "date": "2026-11-23",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2124882867209777414",
    "checkedAt": "2026-11-30",
    "title": {
      "en": "Binance Stock Options to support Anthropic (ANT)",
      "zh": "币安股票期权将支持 Anthropic（ANT）",
      "fr": "Binance Stock Options prendra en charge Anthropic (ANT)",
      "pt": "O Binance Stock Options passará a oferecer suporte à Anthropic (ANT)",
      "ko": "바이낸스 주식 옵션, Anthropic(ANT) 지원 예정",
      "ja": "Binance Stock OptionsがAnthropic（ANT）に対応へ",
      "ru": "Binance Stock Options поддержат Anthropic (ANT)",
      "fa": "آپشن سهام بایننس از Anthropic (ANT) پشتیبانی خواهد کرد"
    },
    "summary": {
      "en": "Binance said Binance Stock Options will support Anthropic (NASDAQ: ANT). Eligible users can trade when the U.S. market opens for regular trading.",
      "zh": "币安表示，币安股票期权将支持 Anthropic（纳斯达克：ANT）。合资格用户可在美国常规交易时段开市后交易。",
      "fr": "Binance a indiqué que Binance Stock Options prendra en charge Anthropic (NASDAQ : ANT). Les utilisateurs éligibles pourront négocier lorsque le marché américain ouvrira pour la séance régulière.",
      "pt": "A Binance informou que o Binance Stock Options passará a oferecer suporte à Anthropic (NASDAQ: ANT). Usuários elegíveis podem negociar quando o mercado dos EUA abrir para o pregão regular.",
      "ko": "바이낸스는 바이낸스 주식 옵션이 Anthropic(NASDAQ: ANT)을 지원할 예정이라고 밝혔습니다. 자격 있는 사용자는 미국 시장이 정규 거래를 위해 열릴 때 거래할 수 있습니다.",
      "ja": "Binanceは、Binance Stock OptionsがAnthropic（NASDAQ: ANT）に対応すると述べました。対象ユーザーは、米国市場が通常取引のために開いたときに取引できます。",
      "ru": "Binance сообщила, что Binance Stock Options поддержат Anthropic (NASDAQ: ANT). Подходящие пользователи смогут торговать, когда рынок США откроется для регулярной сессии.",
      "fa": "بایننس اعلام کرد آپشن سهام بایننس از Anthropic (NASDAQ: ANT) پشتیبانی خواهد کرد. کاربران واجد شرایط می‌توانند وقتی بازار آمریکا برای معامله عادی باز می‌شود معامله کنند."
    }
  },
  {
    "id": "backpack-2026-11-17-cftc-derivatives-exchange-approval",
    "exchange": "backpack",
    "date": "2026-11-17",
    "category": "regulatory",
    "sourceUrl": "https://x.com/Backpack/status/2122454683369283841",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Backpack receives CFTC approval for a U.S. derivatives exchange",
      "zh": "Backpack 获 CFTC 批准在美国设立衍生品交易所",
      "fr": "Backpack reçoit l’agrément de la CFTC pour une bourse de dérivés aux États-Unis",
      "pt": "Backpack recebe aprovação da CFTC para uma bolsa de derivativos nos EUA",
      "ko": "Backpack, 미국 파생상품 거래소에 대한 CFTC 승인 획득",
      "ja": "Backpack、米国のデリバティブ取引所についてCFTCの承認を取得",
      "ru": "Backpack получила одобрение CFTC на биржу деривативов в США",
      "fa": "Backpack برای یک صرافی مشتقه در آمریکا تأیید CFTC گرفت"
    },
    "summary": {
      "en": "Backpack said it received CFTC approval to establish a derivatives exchange powered by one order book with unified global liquidity, offering leveraged perpetuals, crypto collateral, cross-margin and 24/7 trading; a waitlist is open.",
      "zh": "Backpack 表示已获 CFTC 批准，设立以单一订单簿、统一全球流动性驱动的衍生品交易所，支持杠杆永续合约、加密资产抵押、全仓保证金和 7×24 小时交易，现已开放候补名单。",
      "fr": "Backpack a indiqué avoir reçu l’agrément de la CFTC pour établir une bourse de dérivés animée par un carnet d’ordres unique à liquidité mondiale unifiée, proposant des perpétuels à effet de levier, un collatéral en crypto, la marge croisée et une négociation 24 h/24, 7 j/7 ; une liste d’attente est ouverte.",
      "pt": "A Backpack informou que recebeu aprovação da CFTC para estabelecer uma bolsa de derivativos movida por um único livro de ofertas com liquidez global unificada, oferecendo perpétuos alavancados, colateral em cripto, margem cruzada e negociação 24/7; a lista de espera está aberta.",
      "ko": "Backpack은 단일 주문장과 통합된 글로벌 유동성으로 구동되는 파생상품 거래소를 설립하는 CFTC 승인을 받았으며, 레버리지 무기한 계약, 암호화폐 담보, 교차 마진, 24/7 거래를 제공하고 대기자 명단이 열렸다고 밝혔습니다.",
      "ja": "Backpackは、単一のオーダーブックと統合されたグローバル流動性で動くデリバティブ取引所の設立についてCFTCの承認を受け、レバレッジ付き無期限契約、暗号資産担保、クロスマージン、24時間年中無休の取引を提供し、ウェイトリストを開放したと述べました。",
      "ru": "Backpack сообщила, что получила одобрение CFTC на создание биржи деривативов с единым стаканом и общей глобальной ликвидностью: бессрочные контракты с плечом, криптозалог, кросс-маржа и торговля 24/7; лист ожидания открыт.",
      "fa": "Backpack اعلام کرد تأیید CFTC را برای راه‌اندازی یک صرافی مشتقه با یک دفتر سفارش و نقدینگی جهانی یکپارچه دریافت کرده است؛ پرپچوال اهرمی، وثیقه رمزارزی، کراس‌مارجین و معامله ۲۴/۷ ارائه می‌شود و فهرست انتظار باز است."
    }
  },
  {
    "id": "backpack-2026-11-18-nfa-fcm-approval",
    "exchange": "backpack",
    "date": "2026-11-18",
    "category": "regulatory",
    "sourceUrl": "https://x.com/Backpack/status/2123072542483378444",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Backpack secures NFA approval as a Futures Commission Merchant",
      "zh": "Backpack 获 NFA 批准成为期货佣金商（FCM）",
      "fr": "Backpack obtient l’agrément de la NFA comme commissionnaire en contrats à terme (FCM)",
      "pt": "Backpack obtém aprovação da NFA como Futures Commission Merchant (FCM)",
      "ko": "Backpack, 선물위탁중개인(FCM)으로 NFA 승인 확보",
      "ja": "Backpack、先物取次業者（FCM）としてNFAの承認を取得",
      "ru": "Backpack получила одобрение NFA как комиссионер по фьючерсам (FCM)",
      "fa": "Backpack به‌عنوان کارگزار کمیسیون معاملات آتی (FCM) تأیید NFA را گرفت"
    },
    "summary": {
      "en": "Following its exchange and clearinghouse license approvals, Backpack said it secured NFA approval to operate as a Futures Commission Merchant (FCM), aiming to bring leveraged perpetuals with unified global liquidity onshore in the U.S.",
      "zh": "继交易所与清算所牌照获批后，Backpack 表示已获 NFA 批准以期货佣金商（FCM）身份运营，目标是把统一全球流动性的杠杆永续合约带到美国境内。",
      "fr": "Après les agréments de sa bourse et de sa chambre de compensation, Backpack a indiqué avoir obtenu l’agrément de la NFA pour opérer comme commissionnaire en contrats à terme (FCM), afin d’amener aux États-Unis des perpétuels à effet de levier à liquidité mondiale unifiée.",
      "pt": "Após as aprovações de licença da bolsa e da câmara de compensação, a Backpack informou que obteve aprovação da NFA para operar como Futures Commission Merchant (FCM), com o objetivo de trazer para os EUA perpétuos alavancados com liquidez global unificada.",
      "ko": "거래소와 청산소 라이선스 승인에 이어, Backpack은 선물위탁중개인(FCM)으로 운영하는 NFA 승인을 확보해 통합된 글로벌 유동성의 레버리지 무기한 계약을 미국 역내로 가져오는 것이 목표라고 밝혔습니다.",
      "ja": "取引所と清算機関のライセンス承認に続き、Backpackは先物取次業者（FCM）として運営するNFAの承認を取得し、統合されたグローバル流動性を持つレバレッジ付き無期限契約を米国内に持ち込むことを目指すと述べました。",
      "ru": "После одобрения лицензий биржи и клиринговой палаты Backpack сообщила, что получила одобрение NFA на работу в качестве комиссионера по фьючерсам (FCM), чтобы вывести бессрочные контракты с плечом и единой глобальной ликвидностью на территорию США.",
      "fa": "پس از تأیید مجوزهای صرافی و اتاق پایاپای، Backpack اعلام کرد تأیید NFA را برای فعالیت به‌عنوان کارگزار کمیسیون معاملات آتی (FCM) گرفته است تا پرپچوال‌های اهرمی با نقدینگی جهانی یکپارچه را به داخل آمریکا بیاورد."
    }
  },
  {
    "id": "backpack-2026-11-19-anthropic-ant-day-one",
    "exchange": "backpack",
    "date": "2026-11-19",
    "category": "listing",
    "sourceUrl": "https://x.com/Backpack/status/2123388649970741528",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Backpack lists Anthropic (ANT) stock and perps on day one",
      "zh": "Backpack 首日上线 Anthropic（ANT）股票与永续合约",
      "fr": "Backpack cote l’action et les perpétuels Anthropic (ANT) dès le premier jour",
      "pt": "Backpack lista a ação e os perpétuos da Anthropic (ANT) no primeiro dia",
      "ko": "Backpack, Anthropic(ANT) 주식과 무기한 계약을 첫날 상장",
      "ja": "Backpack、Anthropic（ANT）の株式と無期限契約を初日から上場",
      "ru": "Backpack с первого дня листингует акции и бессрочные контракты Anthropic (ANT)",
      "fa": "Backpack سهام و پرپچوال Anthropic (ANT) را از روز نخست فهرست کرد"
    },
    "summary": {
      "en": "Backpack listed Anthropic (ANT) on its IPO day: zero-fee stock trading, 24/7 leveraged ANT perps, and the ability to use ANT shares as collateral to borrow USD and trade on margin.",
      "zh": "Backpack 在 Anthropic（ANT）IPO 首日上线：零手续费股票交易、7×24 小时 ANT 杠杆永续合约，并可用 ANT 股票作抵押借入美元进行保证金交易。",
      "fr": "Backpack a coté Anthropic (ANT) le jour de son introduction : négociation d’actions sans frais, perpétuels ANT à effet de levier 24 h/24, 7 j/7, et la possibilité d’utiliser des actions ANT comme collatéral pour emprunter des USD et négocier sur marge.",
      "pt": "A Backpack listou a Anthropic (ANT) no dia do IPO: negociação de ações com taxa zero, perpétuos ANT alavancados 24/7 e a possibilidade de usar ações ANT como colateral para tomar USD emprestado e negociar com margem.",
      "ko": "Backpack은 Anthropic(ANT) IPO 당일에 상장했습니다. 수수료 없는 주식 거래, 24/7 ANT 레버리지 무기한 계약, 그리고 ANT 주식을 담보로 USD를 빌려 마진 거래할 수 있습니다.",
      "ja": "BackpackはAnthropic（ANT）をIPO当日に上場しました。手数料ゼロの株式取引、24時間年中無休のレバレッジ付きANT無期限契約、そしてANT株を担保にUSDを借りて証拠金取引ができます。",
      "ru": "Backpack провела листинг Anthropic (ANT) в день IPO: торговля акциями без комиссии, бессрочные контракты ANT с плечом 24/7 и возможность использовать акции ANT как залог, чтобы занять USD и торговать с маржой.",
      "fa": "Backpack در روز IPO، Anthropic (ANT) را فهرست کرد: معامله سهام با کارمزد صفر، پرپچوال اهرمی ANT به‌صورت ۲۴/۷، و امکان استفاده از سهام ANT به‌عنوان وثیقه برای قرض گرفتن USD و معامله با مارجین."
    }
  },
  {
    "id": "backpack-2026-11-19-perps-open-week-2",
    "exchange": "backpack",
    "date": "2026-11-19",
    "category": "promotion",
    "sourceUrl": "https://x.com/Backpack/status/2123234592576373000",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Backpack's The Perps Open Week 2 offers $37,500 in rewards",
      "zh": "Backpack「The Perps Open」第二周奖池 37,500 美元",
      "fr": "La semaine 2 de The Perps Open sur Backpack offre 37 500 $ de récompenses",
      "pt": "A semana 2 do The Perps Open da Backpack oferece US$ 37.500 em recompensas",
      "ko": "Backpack The Perps Open 2주차, 보상 $37,500",
      "ja": "BackpackのThe Perps Open第2週は報酬37,500ドル",
      "ru": "Неделя 2 The Perps Open на Backpack: награды на $37 500",
      "fa": "هفته ۲ The Perps Open در Backpack پاداش ۳۷٬۵۰۰ دلار دارد"
    },
    "summary": {
      "en": "Week 2 of The Perps Open is live with $37,500 in rewards: $20,000 weekly plus $2,500 every day through November 25 for trading crypto and equity perps.",
      "zh": "The Perps Open 第二周开启，总奖励 37,500 美元：每周 20,000 美元，另加至 11 月 25 日每天 2,500 美元，交易加密与股票永续合约即可参与瓜分。",
      "fr": "La semaine 2 de The Perps Open est en ligne, avec 37 500 $ de récompenses : 20 000 $ pour la semaine plus 2 500 $ chaque jour jusqu’au 25 novembre, pour la négociation de perpétuels crypto et actions.",
      "pt": "A semana 2 do The Perps Open está no ar, com US$ 37.500 em recompensas: US$ 20.000 na semana mais US$ 2.500 por dia até 25 de novembro, para quem negociar perpétuos de cripto e de ações.",
      "ko": "The Perps Open 2주차가 $37,500 보상으로 진행 중입니다. 주간 $20,000에 더해 11월 25일까지 매일 $2,500이며, 암호화폐와 주식 무기한 계약을 거래하면 참여할 수 있습니다.",
      "ja": "The Perps Openの第2週が報酬37,500ドルで開催中です。週間20,000ドルに加え、11月25日まで毎日2,500ドルで、暗号資産と株式の無期限契約の取引が対象です。",
      "ru": "Неделя 2 The Perps Open идёт с наградами на $37 500: $20 000 за неделю плюс $2 500 каждый день до 25 ноября за торговлю бессрочными контрактами на криптоактивы и акции.",
      "fa": "هفته ۲ The Perps Open با ۳۷٬۵۰۰ دلار پاداش فعال است: ۲۰٬۰۰۰ دلار هفتگی به‌علاوه هر روز ۲٬۵۰۰ دلار تا ۲۵ نوامبر، برای معامله پرپچوال رمزارز و سهام."
    },
    "endsAt": "2026-11-25"
  },
  {
    "id": "binance-2026-11-17-binance-pay-later",
    "exchange": "binance",
    "date": "2026-11-17",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2122412141906944154",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance introduces Binance Pay Later",
      "zh": "币安推出 Binance Pay Later 先买后付",
      "fr": "Binance lance Binance Pay Later",
      "pt": "Binance apresenta o Binance Pay Later",
      "ko": "바이낸스, Binance Pay Later 도입",
      "ja": "Binance、Binance Pay Laterを導入",
      "ru": "Binance представила Binance Pay Later",
      "fa": "بایننس Binance Pay Later را معرفی کرد"
    },
    "summary": {
      "en": "Binance Pay Later lets users buy without selling crypto while eligible collateral keeps earning in Binance Earn, with 0% interest until the 1st of next month and up to 3% cashback on eligible transactions; initially for eligible users in Argentina and Mexico.",
      "zh": "Binance Pay Later 让用户无需卖出加密资产即可消费，合格抵押品继续在币安理财中赚取收益；至下月 1 日前 0 利息，合格交易最高 3% 返现，首批面向阿根廷和墨西哥的合格用户。",
      "fr": "Binance Pay Later permet d’acheter sans vendre de crypto, tandis que le collatéral éligible continue de rapporter dans Binance Earn, avec 0 % d’intérêt jusqu’au 1er du mois suivant et jusqu’à 3 % de cashback sur les transactions éligibles ; d’abord pour les utilisateurs éligibles en Argentine et au Mexique.",
      "pt": "O Binance Pay Later permite comprar sem vender cripto, enquanto o colateral elegível continua rendendo no Binance Earn, com 0% de juros até o dia 1º do mês seguinte e até 3% de cashback em transações elegíveis; inicialmente para usuários elegíveis na Argentina e no México.",
      "ko": "Binance Pay Later는 암호화폐를 팔지 않고 구매할 수 있게 하며, 자격 있는 담보는 Binance Earn에서 계속 수익을 냅니다. 다음 달 1일까지 이자 0%, 자격 있는 거래에 최대 3% 캐시백이며, 처음에는 아르헨티나와 멕시코의 자격 있는 사용자가 대상입니다.",
      "ja": "Binance Pay Laterでは、暗号資産を売らずに購入でき、対象の担保はBinance Earnで収益を得続けます。翌月1日まで金利0%、対象取引で最大3%のキャッシュバックで、当初はアルゼンチンとメキシコの対象ユーザー向けです。",
      "ru": "Binance Pay Later позволяет покупать, не продавая криптоактивы, а подходящий залог продолжает приносить доход в Binance Earn: 0% до 1-го числа следующего месяца и кэшбэк до 3% по подходящим операциям; сначала для подходящих пользователей в Аргентине и Мексике.",
      "fa": "Binance Pay Later به کاربران امکان می‌دهد بدون فروش رمزارز خرید کنند، در حالی که وثیقه واجد شرایط در Binance Earn به کسب بازده ادامه می‌دهد؛ تا روز اول ماه بعد بهره ۰٪ و برای تراکنش‌های واجد شرایط تا ۳٪ بازگشت وجه، در ابتدا برای کاربران واجد شرایط در آرژانتین و مکزیک."
    }
  },
  {
    "id": "binance-2026-11-18-ant-nvda-perps-carnival",
    "exchange": "binance",
    "date": "2026-11-18",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2122842220919497087",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance Futures launches the ANT & NVDA Perps Carnival",
      "zh": "币安合约推出 ANT 与 NVDA 永续嘉年华",
      "fr": "Binance Futures lance le ANT & NVDA Perps Carnival",
      "pt": "A Binance Futures lança o ANT & NVDA Perps Carnival",
      "ko": "바이낸스 선물, ANT와 NVDA 무기한 카니발 시작",
      "ja": "Binance Futures、ANTとNVDAの無期限カーニバルを開始",
      "ru": "Binance Futures запустила карнавал бессрочных ANT и NVDA",
      "fa": "Binance Futures کارناوال پرپچوال ANT و NVDA را آغاز کرد"
    },
    "summary": {
      "en": "The ANT & NVDA Perps Carnival on Binance Futures offers 175,000 USDC in leaderboard rewards, 25,000 USDC for new TradFi perps traders, and a 3.5x multiplier on ANTUSDT and NVDAUSDT (3x on 9 other pairs).",
      "zh": "币安合约 ANT 与 NVDA 永续嘉年华：排行榜奖励 175,000 USDC，新 TradFi 永续交易者专享 25,000 USDC，ANTUSDT 与 NVDAUSDT 享 3.5 倍积分加成（另 9 个交易对 3 倍）。",
      "fr": "Le ANT & NVDA Perps Carnival sur Binance Futures offre 175 000 USDC de récompenses au classement, 25 000 USDC pour les nouveaux traders de perpétuels TradFi, et un multiplicateur de 3,5x sur ANTUSDT et NVDAUSDT (3x sur 9 autres paires).",
      "pt": "O ANT & NVDA Perps Carnival na Binance Futures oferece 175.000 USDC em recompensas do ranking, 25.000 USDC para novos traders de perpétuos TradFi e um multiplicador de 3,5x em ANTUSDT e NVDAUSDT (3x em outros 9 pares).",
      "ko": "바이낸스 선물의 ANT와 NVDA 무기한 카니발은 리더보드 보상 175,000 USDC, 신규 TradFi 무기한 거래자 25,000 USDC, ANTUSDT와 NVDAUSDT에 3.5배(다른 9개 페어는 3배) 배율을 제공합니다.",
      "ja": "Binance FuturesのANTとNVDA無期限カーニバルは、リーダーボード報酬175,000 USDC、新規TradFi無期限トレーダー向け25,000 USDC、ANTUSDTとNVDAUSDTに3.5倍（他9ペアは3倍）の倍率を提供します。",
      "ru": "Карнавал бессрочных ANT и NVDA на Binance Futures: 175 000 USDC наград в таблице лидеров, 25 000 USDC новым трейдерам бессрочных TradFi и множитель 3,5x на ANTUSDT и NVDAUSDT (3x на 9 других парах).",
      "fa": "کارناوال پرپچوال ANT و NVDA در Binance Futures شامل ۱۷۵٬۰۰۰ USDC پاداش جدول رده‌بندی، ۲۵٬۰۰۰ USDC برای معامله‌گران جدید پرپچوال TradFi، و ضریب ۳٫۵ برابر برای ANTUSDT و NVDAUSDT (۳ برابر برای ۹ جفت دیگر) است."
    }
  },
  {
    "id": "binance-2026-11-18-seven-new-bstocks",
    "exchange": "binance",
    "date": "2026-11-18",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2123039237402440156",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance lists seven new bStock pairs",
      "zh": "币安上线 7 个新 bStock 交易对",
      "fr": "Binance cote sept nouvelles paires bStock",
      "pt": "A Binance lista sete novos pares bStock",
      "ko": "바이낸스, bStock 신규 페어 7개 상장",
      "ja": "Binance、bStockの新規ペア7つを上場",
      "ru": "Binance листинговала семь новых пар bStock",
      "fa": "بایننس هفت جفت جدید bStock را فهرست کرد"
    },
    "summary": {
      "en": "Binance listed EWJB/USDT, EWTB/USDT, EWZB/USDT, EWZSB/USDT, IWMB/USDT, MELIB/USDT and NUB/USDT bStocks with 24/7 access.",
      "zh": "币安上线 EWJB/USDT、EWTB/USDT、EWZB/USDT、EWZSB/USDT、IWMB/USDT、MELIB/USDT 和 NUB/USDT 七个 bStock 交易对，支持 7×24 小时交易。",
      "fr": "Binance a coté les bStocks EWJB/USDT, EWTB/USDT, EWZB/USDT, EWZSB/USDT, IWMB/USDT, MELIB/USDT et NUB/USDT, accessibles 24 h/24, 7 j/7.",
      "pt": "A Binance listou os bStocks EWJB/USDT, EWTB/USDT, EWZB/USDT, EWZSB/USDT, IWMB/USDT, MELIB/USDT e NUB/USDT, com acesso 24/7.",
      "ko": "바이낸스는 EWJB/USDT, EWTB/USDT, EWZB/USDT, EWZSB/USDT, IWMB/USDT, MELIB/USDT, NUB/USDT bStock을 24/7 이용으로 상장했습니다.",
      "ja": "BinanceはEWJB/USDT、EWTB/USDT、EWZB/USDT、EWZSB/USDT、IWMB/USDT、MELIB/USDT、NUB/USDTのbStockを24時間年中無休で上場しました。",
      "ru": "Binance провела листинг bStock EWJB/USDT, EWTB/USDT, EWZB/USDT, EWZSB/USDT, IWMB/USDT, MELIB/USDT и NUB/USDT с доступом 24/7.",
      "fa": "بایننس bStockهای EWJB/USDT، EWTB/USDT، EWZB/USDT، EWZSB/USDT، IWMB/USDT، MELIB/USDT و NUB/USDT را با دسترسی ۲۴/۷ فهرست کرد."
    }
  },
  {
    "id": "binance-2026-11-18-hacked-assets-fully-covered",
    "exchange": "binance",
    "date": "2026-11-18",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2123019313347170504",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance says coverage of hacked assets is complete",
      "zh": "币安称已完成被盗资产全额覆盖",
      "fr": "Binance indique que la couverture des actifs piratés est achevée",
      "pt": "A Binance diz que a cobertura dos ativos hackeados está concluída",
      "ko": "바이낸스, 해킹된 자산 보전이 완료됐다고 밝혀",
      "ja": "Binance、ハッキングされた資産の補填が完了したと発表",
      "ru": "Binance сообщила, что покрытие взломанных активов завершено",
      "fa": "بایننس می‌گوید پوشش دارایی‌های هک‌شده کامل شده است"
    },
    "summary": {
      "en": "In an #AskBinance roundup, Binance said user assets remain secure and it has completed coverage of hacked assets from the security incident, absorbing the impact so users did not bear the loss.",
      "zh": "币安在 #AskBinance 问答中表示，用户资产安全，已完成此次安全事件被盗资产的覆盖，损失由币安承担，用户未受损失。",
      "fr": "Dans un récapitulatif #AskBinance, Binance a indiqué que les actifs des utilisateurs restent en sécurité et qu’elle a achevé la couverture des actifs piratés lors de l’incident de sécurité, en absorbant l’impact afin que les utilisateurs ne supportent pas la perte.",
      "pt": "Em um resumo #AskBinance, a Binance informou que os ativos dos usuários permanecem seguros e que concluiu a cobertura dos ativos hackeados no incidente de segurança, absorvendo o impacto para que os usuários não arcassem com a perda.",
      "ko": "바이낸스는 #AskBinance 정리에서 사용자 자산은 안전하며, 보안 사고에서 해킹된 자산의 보전을 마쳐 영향을 흡수했기 때문에 사용자가 손실을 부담하지 않았다고 밝혔습니다.",
      "ja": "Binanceは#AskBinanceのまとめの中で、ユーザー資産は安全なままで、セキュリティ事案でハッキングされた資産の補填を完了し、影響を引き受けたためユーザーは損失を負担しなかったと述べました。",
      "ru": "В подборке #AskBinance Binance сообщила, что активы пользователей остаются в безопасности и что покрытие взломанных активов по инциденту безопасности завершено: последствия взяла на себя биржа, пользователи убыток не понесли.",
      "fa": "بایننس در جمع‌بندی #AskBinance گفت دارایی کاربران امن مانده و پوشش دارایی‌های هک‌شده در رخداد امنیتی را کامل کرده و اثر آن را جذب کرده است تا کاربران زیان را تحمل نکنند."
    }
  },
  {
    "id": "binance-2026-11-19-stock-options-api",
    "exchange": "binance",
    "date": "2026-11-19",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2123136662075035756",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance launches Stock Options API trading",
      "zh": "币安上线股票期权 API 交易",
      "fr": "Binance lance la négociation d’options sur actions via API",
      "pt": "A Binance lança a negociação de opções de ações por API",
      "ko": "바이낸스, 주식 옵션 API 거래 시작",
      "ja": "Binance、株式オプションのAPI取引を開始",
      "ru": "Binance запустила торговлю опционами на акции через API",
      "fa": "بایننس معامله API اختیار معامله سهام را راه‌اندازی کرد"
    },
    "summary": {
      "en": "Binance Stock Options can now be traded through a REST API: look up option contracts, place and cancel orders, exercise long positions, and query positions, orders, fills and settlement events.",
      "zh": "币安股票期权现可通过 REST API 交易：查询期权合约、下单与撤单、行权多头持仓，以及查询持仓、订单、成交和结算事件。",
      "fr": "Les options sur actions de Binance peuvent désormais se négocier via une API REST : consulter les contrats d’options, passer et annuler des ordres, exercer des positions longues, et interroger les positions, les ordres, les exécutions et les événements de règlement.",
      "pt": "As opções de ações da Binance agora podem ser negociadas por uma API REST: consultar contratos de opção, enviar e cancelar ordens, exercer posições compradas e consultar posições, ordens, execuções e eventos de liquidação.",
      "ko": "바이낸스 주식 옵션은 이제 REST API로 거래할 수 있습니다. 옵션 계약을 조회하고, 주문을 넣고 취소하고, 롱 포지션을 행사하며, 포지션, 주문, 체결, 결제 이벤트를 조회할 수 있습니다.",
      "ja": "Binanceの株式オプションはREST APIで取引できます。オプション契約の照会、注文の発注と取消、ロングポジションの行使、そしてポジション、注文、約定、決済イベントの照会ができます。",
      "ru": "Опционами на акции Binance теперь можно торговать через REST API: смотреть контракты, выставлять и отменять ордера, исполнять длинные позиции и запрашивать позиции, ордера, исполнения и события расчётов.",
      "fa": "اختیار معامله سهام بایننس اکنون از راه REST API قابل معامله است: جست‌وجوی قراردادهای اختیار، ثبت و لغو سفارش، اعمال موقعیت‌های خرید، و استعلام موقعیت‌ها، سفارش‌ها، معاملات و رویدادهای تسویه."
    }
  },
  {
    "id": "binance-2026-11-19-por-198-tokens",
    "exchange": "binance",
    "date": "2026-11-19",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2123397190747865522",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance Proof of Reserves now covers 198 tokens",
      "zh": "币安储备金证明覆盖 198 种代币",
      "fr": "La preuve de réserves de Binance couvre désormais 198 jetons",
      "pt": "A prova de reservas da Binance agora cobre 198 tokens",
      "ko": "바이낸스 준비금 증명, 이제 198개 토큰을 포함",
      "ja": "Binanceの準備金証明が198トークンをカバー",
      "ru": "Proof of Reserves Binance теперь охватывает 198 токенов",
      "fa": "اثبات ذخایر بایننس اکنون ۱۹۸ توکن را پوشش می‌دهد"
    },
    "summary": {
      "en": "Binance's latest Proof of Reserves snapshot covers 198 tokens; users can verify their assets under Wallet → Verification by choosing a date.",
      "zh": "币安最新储备金证明快照覆盖 198 种代币，用户可在「钱包 → 验证」中选择日期核验自己的资产。",
      "fr": "Le dernier instantané de preuve de réserves de Binance couvre 198 jetons ; les utilisateurs peuvent vérifier leurs actifs dans Portefeuille → Vérification en choisissant une date.",
      "pt": "O snapshot mais recente de prova de reservas da Binance cobre 198 tokens; os usuários podem verificar seus ativos em Carteira → Verificação escolhendo uma data.",
      "ko": "바이낸스의 최신 준비금 증명 스냅샷은 198개 토큰을 포함하며, 사용자는 지갑 → 검증에서 날짜를 선택해 자산을 확인할 수 있습니다.",
      "ja": "Binanceの最新の準備金証明スナップショットは198トークンを対象とし、ユーザーはウォレット → 検証で日付を選んで資産を確認できます。",
      "ru": "Последний снимок Proof of Reserves Binance охватывает 198 токенов; пользователи могут проверить свои активы в разделе «Кошелёк → Проверка», выбрав дату.",
      "fa": "جدیدترین تصویر اثبات ذخایر بایننس ۱۹۸ توکن را پوشش می‌دهد؛ کاربران می‌توانند در کیف پول → تأیید، با انتخاب تاریخ، دارایی خود را بررسی کنند."
    }
  },
  {
    "id": "binance-2026-11-20-antb-bstock",
    "exchange": "binance",
    "date": "2026-11-20",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2123476399965286459",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance lists Anthropic bStock ANTB/USDT",
      "zh": "币安上线 Anthropic bStock ANTB/USDT",
      "fr": "Binance cote le bStock Anthropic ANTB/USDT",
      "pt": "A Binance lista o bStock da Anthropic ANTB/USDT",
      "ko": "바이낸스, Anthropic bStock ANTB/USDT 상장",
      "ja": "Binance、AnthropicのbStock ANTB/USDTを上場",
      "ru": "Binance листинговала bStock Anthropic ANTB/USDT",
      "fa": "بایننس bStock مربوط به Anthropic، ANTB/USDT را فهرست کرد"
    },
    "summary": {
      "en": "Binance listed the ANTB/USDT bStock with 24/7 access and 1:1 free, instant exchange for the underlying stock.",
      "zh": "币安上线 ANTB/USDT bStock，支持 7×24 小时交易，并可 1:1 免费即时兑换为对应股票。",
      "fr": "Binance a coté le bStock ANTB/USDT, accessible 24 h/24, 7 j/7, avec un échange gratuit et instantané 1:1 contre l’action sous-jacente.",
      "pt": "A Binance listou o bStock ANTB/USDT com acesso 24/7 e troca gratuita e instantânea de 1:1 pela ação subjacente.",
      "ko": "바이낸스는 ANTB/USDT bStock을 24/7 이용과 기초 주식으로의 1:1 무료 즉시 교환과 함께 상장했습니다.",
      "ja": "BinanceはANTB/USDTのbStockを、24時間年中無休の利用と原株への1:1の無料即時交換付きで上場しました。",
      "ru": "Binance провела листинг bStock ANTB/USDT с доступом 24/7 и бесплатным мгновенным обменом 1:1 на базовую акцию.",
      "fa": "بایننس bStock جفت ANTB/USDT را با دسترسی ۲۴/۷ و تبدیل رایگان و آنی ۱:۱ به سهام پایه فهرست کرد."
    }
  },
  {
    "id": "binance-2026-11-20-monitoring-tag-update",
    "exchange": "binance",
    "date": "2026-11-20",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2123667402626142607",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance adds six tokens to the Monitoring Tag, removes Seed Tag for MORPHO and HYPE",
      "zh": "币安将 6 个代币加入监控标签，移除 MORPHO 与 HYPE 种子标签",
      "fr": "Binance ajoute six jetons au Monitoring Tag et retire le Seed Tag de MORPHO et HYPE",
      "pt": "A Binance adiciona seis tokens à Monitoring Tag e remove a Seed Tag de MORPHO e HYPE",
      "ko": "바이낸스, 토큰 6개를 모니터링 태그에 추가하고 MORPHO와 HYPE의 시드 태그 제거",
      "ja": "Binance、6トークンをモニタリングタグに追加し、MORPHOとHYPEのシードタグを解除",
      "ru": "Binance добавила шесть токенов в Monitoring Tag и сняла Seed Tag с MORPHO и HYPE",
      "fa": "بایننس شش توکن را به برچسب نظارت افزود و برچسب Seed را از MORPHO و HYPE برداشت"
    },
    "summary": {
      "en": "On 2026-11-20 Binance extended the Monitoring Tag to BANK, INIT, MITO, ONE, THE and ZIL, and removed the Seed Tag for MORPHO and HYPE.",
      "zh": "币安于 2026-11-20 将 BANK、INIT、MITO、ONE、THE 和 ZIL 纳入监控标签，并移除 MORPHO 与 HYPE 的种子标签。",
      "fr": "Le 2026-11-20, Binance a étendu le Monitoring Tag à BANK, INIT, MITO, ONE, THE et ZIL, et a retiré le Seed Tag de MORPHO et HYPE.",
      "pt": "Em 2026-11-20, a Binance estendeu a Monitoring Tag a BANK, INIT, MITO, ONE, THE e ZIL, e removeu a Seed Tag de MORPHO e HYPE.",
      "ko": "2026-11-20 바이낸스는 모니터링 태그를 BANK, INIT, MITO, ONE, THE, ZIL로 확대하고 MORPHO와 HYPE의 시드 태그를 제거했습니다.",
      "ja": "2026-11-20、BinanceはモニタリングタグをBANK、INIT、MITO、ONE、THE、ZILに広げ、MORPHOとHYPEのシードタグを外しました。",
      "ru": "2026-11-20 Binance распространила Monitoring Tag на BANK, INIT, MITO, ONE, THE и ZIL и сняла Seed Tag с MORPHO и HYPE.",
      "fa": "در ۲۰ نوامبر ۲۰۲۶ بایننس برچسب نظارت را به BANK، INIT، MITO، ONE، THE و ZIL گسترش داد و برچسب Seed را از MORPHO و HYPE برداشت."
    }
  },
  {
    "id": "binance-2026-11-20-usd1-rewards-extended",
    "exchange": "binance",
    "date": "2026-11-20",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2123763784212693363",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance extends the USD1 rewards campaign",
      "zh": "币安延长 USD1 持仓奖励活动",
      "fr": "Binance prolonge la campagne de récompenses USD1",
      "pt": "A Binance prorroga a campanha de recompensas de USD1",
      "ko": "바이낸스, USD1 보상 캠페인 연장",
      "ja": "Binance、USD1報酬キャンペーンを延長",
      "ru": "Binance продлила кампанию наград USD1",
      "fa": "بایننس کمپین پاداش USD1 را تمدید کرد"
    },
    "summary": {
      "en": "Binance extended its USD1 rewards campaign with an expanded reward pool; holding USD1 in any account earns an estimated APR of up to 10%.",
      "zh": "币安延长 USD1 奖励活动并扩大奖池，在任意账户持有 USD1 预估年化最高 10%。",
      "fr": "Binance a prolongé sa campagne de récompenses USD1 avec une cagnotte élargie ; détenir de l’USD1 sur n’importe quel compte rapporte un APR estimé pouvant atteindre 10 %.",
      "pt": "A Binance prorrogou a campanha de recompensas de USD1 com um prêmio ampliado; manter USD1 em qualquer conta rende um APR estimado de até 10%.",
      "ko": "바이낸스는 USD1 보상 캠페인을 보상 풀을 늘려 연장했으며, 어떤 계정이든 USD1을 보유하면 예상 연이율 최대 10%를 받습니다.",
      "ja": "BinanceはUSD1報酬キャンペーンを報酬プールを拡大して延長し、どの口座でもUSD1を保有すると推定年率最大10%になります。",
      "ru": "Binance продлила кампанию наград USD1 с расширенным пулом; хранение USD1 на любом счёте даёт оценочную годовую ставку до 10%.",
      "fa": "بایننس کمپین پاداش USD1 را با استخر پاداش بزرگ‌تر تمدید کرد؛ نگهداری USD1 در هر حساب نرخ سالانه برآوردی تا ۱۰٪ دارد."
    }
  },
  {
    "id": "binance-2026-11-21-stablecoin-simple-earn-5pct",
    "exchange": "binance",
    "date": "2026-11-21",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2124019980635340874",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance renews USDC & USDT Simple Earn campaign at up to 5% APR",
      "zh": "币安重启 USDC/USDT 活期理财活动，年化最高 5%",
      "fr": "Binance relance la campagne Simple Earn USDC et USDT jusqu’à 5 % d’APR",
      "pt": "A Binance renova a campanha Simple Earn de USDC e USDT com até 5% de APR",
      "ko": "바이낸스, USDC·USDT Simple Earn 캠페인을 최대 연 5%로 재개",
      "ja": "Binance、USDCとUSDTのSimple Earnキャンペーンを最大年率5%で再開",
      "ru": "Binance возобновила кампанию Simple Earn по USDC и USDT до 5% годовых",
      "fa": "بایننس کمپین Simple Earn برای USDC و USDT را با APR تا ۵٪ از سر گرفت"
    },
    "summary": {
      "en": "Binance Earn renewed its USDC & USDT Simple Earn Flexible Products campaign, offering up to 5% APR on stablecoins.",
      "zh": "币安理财重启 USDC 与 USDT 活期产品活动，稳定币年化最高 5%。",
      "fr": "Binance Earn a relancé sa campagne Simple Earn Flexible Products sur USDC et USDT, avec jusqu’à 5 % d’APR sur les stablecoins.",
      "pt": "O Binance Earn renovou a campanha Simple Earn Flexible Products de USDC e USDT, oferecendo até 5% de APR em stablecoins.",
      "ko": "Binance Earn은 USDC와 USDT Simple Earn 플렉시블 상품 캠페인을 재개해 스테이블코인에 최대 연 5%를 제공합니다.",
      "ja": "Binance EarnはUSDCとUSDTのSimple Earnフレキシブル商品キャンペーンを再開し、ステーブルコインで最大年率5%を提供します。",
      "ru": "Binance Earn возобновила кампанию Simple Earn Flexible Products по USDC и USDT с доходностью до 5% годовых на стейблкоины.",
      "fa": "Binance Earn کمپین Simple Earn Flexible Products برای USDC و USDT را از سر گرفت و روی استیبل‌کوین تا ۵٪ APR می‌دهد."
    }
  },
  {
    "id": "binance-2026-11-22-bstocks-collateral",
    "exchange": "binance",
    "date": "2026-11-22",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2124386301432696952",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance adds 7 bStocks as collateral assets",
      "zh": "币安新增 7 个 bStocks 作为抵押资产",
      "fr": "Binance ajoute 7 bStocks comme actifs de collatéral",
      "pt": "A Binance adiciona 7 bStocks como ativos de colateral",
      "ko": "바이낸스, bStocks 7개를 담보 자산으로 추가",
      "ja": "Binance、bStocks 7つを担保資産に追加",
      "ru": "Binance добавила 7 bStocks как залоговые активы",
      "fa": "بایننس ۷ دارایی bStocks را به‌عنوان وثیقه اضافه کرد"
    },
    "summary": {
      "en": "Binance added 7 bStocks tokenized securities as collateral assets.",
      "zh": "币安新增 7 个 bStocks 代币化证券作为抵押资产。",
      "fr": "Binance a ajouté 7 titres tokenisés bStocks comme actifs de collatéral.",
      "pt": "A Binance adicionou 7 valores mobiliários tokenizados bStocks como ativos de colateral.",
      "ko": "바이낸스는 토큰화 증권 bStocks 7개를 담보 자산으로 추가했습니다.",
      "ja": "Binanceはトークン化証券のbStocks 7つを担保資産に追加しました。",
      "ru": "Binance добавила 7 токенизированных бумаг bStocks как залоговые активы.",
      "fa": "بایننس ۷ اوراق بهادار توکنیزه‌شده bStocks را به‌عنوان دارایی وثیقه اضافه کرد."
    }
  },
  {
    "id": "binance-2026-11-22-velodrome-merge-aero",
    "exchange": "binance",
    "date": "2026-11-22",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2124386314758087081",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "Binance completes VELODROME merge into AERO",
      "zh": "币安完成 VELODROME 合并至 AERO",
      "fr": "Binance achève la fusion de VELODROME dans AERO",
      "pt": "A Binance conclui a fusão de VELODROME em AERO",
      "ko": "바이낸스, VELODROME의 AERO 병합을 완료",
      "ja": "Binance、VELODROMEのAEROへのマージを完了",
      "ru": "Binance завершила слияние VELODROME в AERO",
      "fa": "بایننس ادغام VELODROME در AERO را کامل کرد"
    },
    "summary": {
      "en": "Binance completed the Velodrome Finance (VELODROME) token merge to Aerodrome (AERO) and the AERO contract swap.",
      "zh": "币安已完成 Velodrome Finance（VELODROME）代币合并至 Aerodrome（AERO）及 AERO 合约置换。",
      "fr": "Binance a achevé la fusion du jeton Velodrome Finance (VELODROME) vers Aerodrome (AERO) et l’échange de contrat AERO.",
      "pt": "A Binance concluiu a fusão do token Velodrome Finance (VELODROME) para Aerodrome (AERO) e a troca de contrato da AERO.",
      "ko": "바이낸스는 Velodrome Finance(VELODROME) 토큰을 Aerodrome(AERO)으로 병합하고 AERO 계약 스왑을 완료했습니다.",
      "ja": "BinanceはVelodrome Finance（VELODROME）トークンのAerodrome（AERO）へのマージとAEROコントラクトのスワップを完了しました。",
      "ru": "Binance завершила слияние токена Velodrome Finance (VELODROME) в Aerodrome (AERO) и своп контракта AERO.",
      "fa": "بایننس ادغام توکن Velodrome Finance (VELODROME) به Aerodrome (AERO) و تعویض قرارداد AERO را کامل کرد."
    }
  },
  {
    "id": "okx-2026-11-17-jct-perps",
    "exchange": "okx",
    "date": "2026-11-17",
    "category": "listing",
    "sourceUrl": "https://x.com/okx/status/2122378161329447256",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX lists JCTUSDT perpetual futures",
      "zh": "OKX 上线 JCTUSDT 永续合约",
      "fr": "OKX cote les contrats à terme perpétuels JCTUSDT",
      "pt": "A OKX lista os futuros perpétuos JCTUSDT",
      "ko": "OKX, JCTUSDT 무기한 선물 상장",
      "ja": "OKX、JCTUSDTの無期限先物を上場",
      "ru": "OKX листинговала бессрочные фьючерсы JCTUSDT",
      "fa": "OKX معاملات آتی دائمی JCTUSDT را فهرست کرد"
    },
    "summary": {
      "en": "OKX launched global JCTUSDT perpetual futures for Janction (JCT), a Layer-2 network providing AI services.",
      "zh": "OKX 上线 Janction（JCT）的 JCTUSDT 全球永续合约，JCT 是提供 AI 服务的二层网络。",
      "fr": "OKX a lancé les contrats à terme perpétuels JCTUSDT mondiaux pour Janction (JCT), un réseau de couche 2 qui fournit des services d’IA.",
      "pt": "A OKX lançou futuros perpétuos JCTUSDT globais para a Janction (JCT), uma rede de camada 2 que fornece serviços de IA.",
      "ko": "OKX는 AI 서비스를 제공하는 레이어 2 네트워크 Janction(JCT)의 글로벌 JCTUSDT 무기한 선물을 출시했습니다.",
      "ja": "OKXは、AIサービスを提供するレイヤー2ネットワークJanction（JCT）のグローバルなJCTUSDT無期限先物を開始しました。",
      "ru": "OKX запустила глобальные бессрочные фьючерсы JCTUSDT на Janction (JCT), сеть второго уровня, которая предоставляет ИИ-сервисы.",
      "fa": "OKX معاملات آتی دائمی جهانی JCTUSDT را برای Janction (JCT) راه‌اندازی کرد؛ JCT یک شبکه لایه ۲ است که خدمات هوش مصنوعی ارائه می‌دهد."
    }
  },
  {
    "id": "okx-2026-11-18-anthropic-ipo-carnival",
    "exchange": "okx",
    "date": "2026-11-18",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2122925275407126769",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX Anthropic IPO Carnival offers 250,000 USDT",
      "zh": "OKX Anthropic IPO 嘉年华奖池 250,000 USDT",
      "fr": "L’Anthropic IPO Carnival d’OKX offre 250 000 USDT",
      "pt": "O Anthropic IPO Carnival da OKX oferece 250.000 USDT",
      "ko": "OKX Anthropic IPO 카니발, 250,000 USDT 제공",
      "ja": "OKXのAnthropic IPOカーニバルは250,000 USDT",
      "ru": "Anthropic IPO Carnival на OKX: 250 000 USDT",
      "fa": "کارناوال Anthropic IPO در OKX ۲۵۰٬۰۰۰ USDT می‌دهد"
    },
    "summary": {
      "en": "OKX's Anthropic IPO Carnival offers 250,000 USDT in rewards across a pre-IPO trading competition and special Outcomes events, in eligible regions only.",
      "zh": "OKX 推出 Anthropic IPO 嘉年华，通过 IPO 前交易大赛和 Outcomes 专题活动发放共 250,000 USDT 奖励，仅限合格地区。",
      "fr": "L’Anthropic IPO Carnival d’OKX offre 250 000 USDT de récompenses entre une compétition de trading pré-IPO et des événements Outcomes spéciaux, uniquement dans les régions éligibles.",
      "pt": "O Anthropic IPO Carnival da OKX oferece 250.000 USDT em recompensas entre uma competição de trading pré-IPO e eventos especiais de Outcomes, apenas em regiões elegíveis.",
      "ko": "OKX의 Anthropic IPO 카니발은 상장 전 거래 대회와 특별 Outcomes 이벤트로 250,000 USDT 보상을 제공하며, 자격 있는 지역에서만 진행됩니다.",
      "ja": "OKXのAnthropic IPOカーニバルは、上場前の取引コンテストと特別なOutcomesイベントで250,000 USDTの報酬を提供し、対象地域のみです。",
      "ru": "Anthropic IPO Carnival на OKX раздаёт 250 000 USDT через пред-IPO соревнование по торговле и специальные события Outcomes, только в подходящих регионах.",
      "fa": "کارناوال Anthropic IPO در OKX در یک مسابقه معامله پیش از IPO و رویدادهای ویژه Outcomes در مجموع ۲۵۰٬۰۰۰ USDT پاداش می‌دهد و فقط در مناطق واجد شرایط است."
    }
  },
  {
    "id": "okx-2026-11-18-morpho-stock-token-collateral",
    "exchange": "okx",
    "date": "2026-11-18",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2122994388804706438",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX brings boosted stock-token collateral rates with Morpho on X Layer",
      "zh": "OKX 联合 Morpho 在 X Layer 推出股票代币抵押借贷",
      "fr": "OKX relève les taux de collatéral des jetons d’actions avec Morpho sur X Layer",
      "pt": "A OKX traz taxas de colateral ampliadas para tokens de ações com a Morpho na X Layer",
      "ko": "OKX, X Layer에서 Morpho와 함께 주식 토큰 담보율 상향",
      "ja": "OKX、X LayerでMorphoとともに株式トークンの担保率を引き上げ",
      "ru": "OKX с Morpho на X Layer повысила ставки залога для токенов акций",
      "fa": "OKX با Morpho روی X Layer نرخ وثیقه توکن سهام را بالا برد"
    },
    "summary": {
      "en": "Through a partnership with Morpho on X Layer, users can deposit xStocks tokenized stocks as collateral to borrow USDC, with boosted collateral rates and a vault curated by Gauntlet.",
      "zh": "OKX 与 Morpho 合作，在 X Layer 上可用 xStocks 代币化股票作抵押借入 USDC，抵押率提升，金库由 Gauntlet 管理。",
      "fr": "Grâce à un partenariat avec Morpho sur X Layer, les utilisateurs peuvent déposer des actions tokenisées xStocks comme collatéral pour emprunter des USDC, avec des taux de collatéral relevés et un coffre sélectionné par Gauntlet.",
      "pt": "Por uma parceria com a Morpho na X Layer, usuários podem depositar ações tokenizadas xStocks como colateral para tomar USDC emprestado, com taxas de colateral ampliadas e um cofre curado pela Gauntlet.",
      "ko": "X Layer에서 Morpho와의 제휴를 통해 사용자는 xStocks 토큰화 주식을 담보로 예치해 USDC를 빌릴 수 있으며, 담보율이 상향되고 금고는 Gauntlet이 큐레이션합니다.",
      "ja": "X LayerでのMorphoとの提携により、ユーザーはxStocksのトークン化株式を担保に預けてUSDCを借りられ、担保率が引き上げられ、ボルトはGauntletがキュレーションします。",
      "ru": "В партнёрстве с Morpho на X Layer пользователи могут внести токенизированные акции xStocks как залог и занять USDC, с повышенными ставками залога и хранилищем, которое курирует Gauntlet.",
      "fa": "با همکاری Morpho روی X Layer، کاربران می‌توانند سهام توکنیزه‌شده xStocks را به‌عنوان وثیقه بسپارند و USDC قرض بگیرند، با نرخ وثیقه بالاتر و خزانه‌ای که Gauntlet آن را گزینش می‌کند."
    }
  },
  {
    "id": "okx-2026-11-18-x-drops-tao-europe",
    "exchange": "okx",
    "date": "2026-11-18",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2123038568478122259",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX X Drops in Europe shares 1,050 TAO",
      "zh": "OKX 欧洲站 X Drops 瓜分 1,050 TAO",
      "fr": "X Drops d’OKX en Europe partage 1 050 TAO",
      "pt": "O X Drops da OKX na Europa reparte 1.050 TAO",
      "ko": "OKX 유럽 X Drops, 1,050 TAO 배분",
      "ja": "OKX欧州のX Dropsで1,050 TAOを分配",
      "ru": "X Drops OKX в Европе: 1 050 TAO",
      "fa": "X Drops مربوط به OKX در اروپا ۱٬۰۵۰ TAO را تقسیم می‌کند"
    },
    "summary": {
      "en": "From November 18 to 22, OKX Europe users trading TAO, ZEC, HYPE, LINK, SUI, NEAR, UNI, AERO, LIT or ENA can share 1,050 TAO, with a 3x multiplier on TAO trades.",
      "zh": "11 月 18 日至 22 日，OKX 欧洲用户交易 TAO、ZEC、HYPE、LINK、SUI、NEAR、UNI、AERO、LIT 或 ENA 可瓜分 1,050 TAO，TAO 交易享 3 倍加成。",
      "fr": "Du 18 au 22 novembre, les utilisateurs d’OKX Europe qui négocient TAO, ZEC, HYPE, LINK, SUI, NEAR, UNI, AERO, LIT ou ENA peuvent se partager 1 050 TAO, avec un multiplicateur de 3x sur les transactions TAO.",
      "pt": "De 18 a 22 de novembro, usuários da OKX Europa que negociarem TAO, ZEC, HYPE, LINK, SUI, NEAR, UNI, AERO, LIT ou ENA podem dividir 1.050 TAO, com multiplicador de 3x nas negociações de TAO.",
      "ko": "11월 18일부터 22일까지 TAO, ZEC, HYPE, LINK, SUI, NEAR, UNI, AERO, LIT 또는 ENA를 거래하는 OKX 유럽 사용자는 1,050 TAO를 나눌 수 있으며, TAO 거래는 3배입니다.",
      "ja": "11月18日から22日まで、TAO、ZEC、HYPE、LINK、SUI、NEAR、UNI、AERO、LITまたはENAを取引するOKX欧州のユーザーは1,050 TAOを分け合え、TAO取引は3倍です。",
      "ru": "С 18 по 22 ноября пользователи OKX Europe, торгующие TAO, ZEC, HYPE, LINK, SUI, NEAR, UNI, AERO, LIT или ENA, могут разделить 1 050 TAO, с множителем 3x на сделки TAO.",
      "fa": "از ۱۸ تا ۲۲ نوامبر، کاربران OKX اروپا که TAO، ZEC، HYPE، LINK، SUI، NEAR، UNI، AERO، LIT یا ENA معامله کنند می‌توانند ۱٬۰۵۰ TAO را تقسیم کنند و معامله TAO ضریب ۳ برابر دارد."
    },
    "startsAt": "2026-11-18",
    "endsAt": "2026-11-22"
  },
  {
    "id": "okx-2026-11-19-europe-usdt-to-usdc-bonus",
    "exchange": "okx",
    "date": "2026-11-19",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2123144215173501150",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX Europe offers 8% bonus for USDT transfers converted to USDC",
      "zh": "OKX 欧洲：转入 USDT 免费换 USDC 享 8% 奖励",
      "fr": "OKX Europe offre un bonus de 8 % pour les transferts d’USDT convertis en USDC",
      "pt": "A OKX Europa oferece bônus de 8% para transferências de USDT convertidas em USDC",
      "ko": "OKX 유럽, USDT를 이체해 USDC로 바꾸면 8% 보너스",
      "ja": "OKX欧州、USDTを送金してUSDCに換えると8%ボーナス",
      "ru": "OKX Europe: бонус 8% за перевод USDT с конвертацией в USDC",
      "fa": "OKX اروپا برای انتقال USDT و تبدیل به USDC پاداش ۸٪ می‌دهد"
    },
    "summary": {
      "en": "OKX invited European users holding USDT elsewhere to transfer it to OKX, convert to USDC for free, and receive an 8% bonus up to €3,500.",
      "zh": "OKX 邀请在其他平台持有 USDT 的欧洲用户转入 OKX，免费兑换为 USDC，并获最高 3,500 欧元的 8% 奖励。",
      "fr": "OKX a invité les utilisateurs européens qui détiennent de l’USDT ailleurs à le transférer vers OKX, à le convertir gratuitement en USDC et à recevoir un bonus de 8 % jusqu’à 3 500 €.",
      "pt": "A OKX convidou usuários europeus que têm USDT em outro lugar a transferi-lo para a OKX, converter em USDC de graça e receber um bônus de 8% de até € 3.500.",
      "ko": "OKX는 다른 곳에 USDT를 둔 유럽 사용자에게 이를 OKX로 이체하고 무료로 USDC로 바꾼 뒤 최대 €3,500의 8% 보너스를 받으라고 초대했습니다.",
      "ja": "OKXは、他でUSDTを持つ欧州のユーザーに、OKXへ送金し、無料でUSDCに換えて、最大3,500ユーロの8%ボーナスを受け取るよう呼びかけました。",
      "ru": "OKX пригласила европейских пользователей, которые держат USDT на других площадках, перевести его на OKX, бесплатно конвертировать в USDC и получить бонус 8% до €3 500.",
      "fa": "OKX از کاربران اروپایی که جای دیگر USDT دارند دعوت کرد آن را به OKX منتقل کنند، رایگان به USDC تبدیل کنند و پاداش ۸٪ تا ۳٬۵۰۰ یورو بگیرند."
    }
  },
  {
    "id": "okx-2026-11-20-anthropic-tokenized-stocks",
    "exchange": "okx",
    "date": "2026-11-20",
    "category": "listing",
    "sourceUrl": "https://x.com/okx/status/2123458816637333812",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX lists Anthropic tokenized stocks, global perps and X-Perps",
      "zh": "OKX 上线 Anthropic 代币化股票、全球永续与 X-Perps",
      "fr": "OKX cote les actions tokenisées, les perpétuels mondiaux et les X-Perps Anthropic",
      "pt": "A OKX lista ações tokenizadas, perpétuos globais e X-Perps da Anthropic",
      "ko": "OKX, Anthropic 토큰화 주식·글로벌 무기한·X-Perps 상장",
      "ja": "OKX、Anthropicのトークン化株式、グローバル無期限、X-Perpsを上場",
      "ru": "OKX листинговала токенизированные акции Anthropic, глобальные бессрочные контракты и X-Perps",
      "fa": "OKX سهام توکنیزه‌شده، پرپچوال جهانی و X-Perps مربوط به Anthropic را فهرست کرد"
    },
    "summary": {
      "en": "OKX made Anthropic tokenized stocks, global perps and X-Perps in Europe live, available in eligible regions.",
      "zh": "OKX 上线 Anthropic 代币化股票、全球永续合约以及欧洲 X-Perps，仅限合格地区。",
      "fr": "OKX a rendu disponibles les actions tokenisées Anthropic, les perpétuels mondiaux et les X-Perps en Europe, dans les régions éligibles.",
      "pt": "A OKX colocou no ar as ações tokenizadas da Anthropic, os perpétuos globais e os X-Perps na Europa, disponíveis em regiões elegíveis.",
      "ko": "OKX는 Anthropic 토큰화 주식, 글로벌 무기한 계약, 유럽 X-Perps를 개시했으며 자격 있는 지역에서 이용할 수 있습니다.",
      "ja": "OKXはAnthropicのトークン化株式、グローバル無期限契約、欧州のX-Perpsを開始し、対象地域で利用できます。",
      "ru": "OKX запустила токенизированные акции Anthropic, глобальные бессрочные контракты и X-Perps в Европе; доступно в подходящих регионах.",
      "fa": "OKX سهام توکنیزه‌شده Anthropic، پرپچوال جهانی و X-Perps اروپا را فعال کرد و در مناطق واجد شرایط در دسترس است."
    }
  },
  {
    "id": "okx-2026-11-20-europe-8pct-apr-deposit",
    "exchange": "okx",
    "date": "2026-11-20",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2123708112381300937",
    "checkedAt": "2026-11-23",
    "title": {
      "en": "OKX Europe offers 8% APR on eligible crypto deposits",
      "zh": "OKX 欧洲：存入合格加密资产享 8% 年化",
      "fr": "OKX Europe offre 8 % d’APR sur les dépôts crypto éligibles",
      "pt": "A OKX Europa oferece 8% de APR em depósitos de cripto elegíveis",
      "ko": "OKX 유럽, 자격 있는 암호화폐 입금에 연 8%",
      "ja": "OKX欧州、対象の暗号資産入金に年率8%",
      "ru": "OKX Europe: 8% годовых на подходящие криптодепозиты",
      "fa": "OKX اروپا برای واریز رمزارز واجد شرایط APR ۸٪ می‌دهد"
    },
    "summary": {
      "en": "OKX offers 8% APR, paid over three months, on deposits of eligible crypto such as BTC, SOL, ETH and XRP, live in France, Spain, Italy, Poland, Sweden and Belgium until December 10.",
      "zh": "OKX 对存入 BTC、SOL、ETH、XRP 等合格加密资产提供 8% 年化，分三个月发放，在法国、西班牙、意大利、波兰、瑞典和比利时开放至 12 月 10 日。",
      "fr": "OKX offre 8 % d’APR, versés sur trois mois, sur les dépôts de crypto éligibles comme BTC, SOL, ETH et XRP, en France, en Espagne, en Italie, en Pologne, en Suède et en Belgique jusqu’au 10 décembre.",
      "pt": "A OKX oferece 8% de APR, pagos ao longo de três meses, sobre depósitos de cripto elegíveis como BTC, SOL, ETH e XRP, ativo na França, Espanha, Itália, Polônia, Suécia e Bélgica até 10 de dezembro.",
      "ko": "OKX는 BTC, SOL, ETH, XRP 등 자격 있는 암호화폐 입금에 연 8%를 석 달에 걸쳐 지급하며, 프랑스, 스페인, 이탈리아, 폴란드, 스웨덴, 벨기에에서 12월 10일까지 진행됩니다.",
      "ja": "OKXはBTC、SOL、ETH、XRPなどの対象暗号資産の入金に年率8%を3か月にわたって支払い、フランス、スペイン、イタリア、ポーランド、スウェーデン、ベルギーで12月10日まで実施します。",
      "ru": "OKX даёт 8% годовых, с выплатой в течение трёх месяцев, на депозиты подходящих криптоактивов, таких как BTC, SOL, ETH и XRP, во Франции, Испании, Италии, Польше, Швеции и Бельгии до 10 декабря.",
      "fa": "OKX برای واریز رمزارز واجد شرایط مانند BTC، SOL، ETH و XRP نرخ سالانه ۸٪ می‌دهد که در سه ماه پرداخت می‌شود و تا ۱۰ دسامبر در فرانسه، اسپانیا، ایتالیا، لهستان، سوئد و بلژیک فعال است."
    },
    "endsAt": "2026-12-10"
  },
  {
    "id": "backpack-2026-11-15-ios-widgets",
    "exchange": "backpack",
    "date": "2026-11-15",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2121950512778215816",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Backpack adds iOS Home Screen widgets",
      "zh": "Backpack 推出 iOS 主屏幕小组件",
      "fr": "Backpack ajoute des widgets d’écran d’accueil iOS",
      "pt": "Backpack adiciona widgets da Tela de Início no iOS",
      "ko": "Backpack, iOS 홈 화면 위젯 추가",
      "ja": "Backpack、iOSホーム画面ウィジェットを追加",
      "ru": "Backpack добавила виджеты домашнего экрана iOS",
      "fa": "Backpack ویجت‌های صفحه اصلی iOS را اضافه کرد"
    },
    "summary": {
      "en": "Backpack introduced Home Screen widgets for iOS, showing prices, markets, and upcoming earnings.",
      "zh": "Backpack 推出 iOS 主屏幕小组件，可查看价格、市场和即将发布的财报。",
      "fr": "Backpack a présenté des widgets d’écran d’accueil pour iOS, qui affichent les prix, les marchés et les prochaines publications de résultats.",
      "pt": "A Backpack apresentou widgets da Tela de Início para iOS, mostrando preços, mercados e as próximas divulgações de resultados.",
      "ko": "Backpack은 가격, 시장, 예정된 실적을 보여주는 iOS 홈 화면 위젯을 도입했습니다.",
      "ja": "Backpackは、価格、市場、今後の決算を表示するiOSのホーム画面ウィジェットを導入しました。",
      "ru": "Backpack представила виджеты домашнего экрана для iOS: цены, рынки и ближайшие отчёты о прибыли.",
      "fa": "Backpack ویجت‌های صفحه اصلی iOS را معرفی کرد که قیمت‌ها، بازارها و گزارش‌های سود پیش رو را نشان می‌دهند."
    }
  },
  {
    "id": "binance-2026-11-14-zk-por-proof",
    "exchange": "binance",
    "date": "2026-11-14",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2121557669618339988",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance says its Proof of Reserves ZK proof is now ready",
      "zh": "币安称储备证明的零知识证明已生成",
      "fr": "Binance indique que la preuve ZK de ses réserves est prête",
      "pt": "Binance diz que a prova ZK das reservas já está pronta",
      "ko": "바이낸스, 준비금 증명의 ZK 증명이 준비됐다고 밝혀",
      "ja": "Binance、準備金証明のZK証明が用意できたと発表",
      "ru": "Binance сообщила, что ZK-доказательство резервов готово",
      "fa": "بایننس می‌گوید اثبات ZK ذخایر آماده است"
    },
    "summary": {
      "en": "Binance said the zero-knowledge proof has now been generated, so users can independently verify that assets on Binance are backed at a minimum of 1:1.",
      "zh": "币安表示零知识证明现已生成，用户可独立验证其在币安的资产至少获得 1:1 储备支持。",
      "fr": "Binance a indiqué que la preuve à connaissance nulle a désormais été générée, afin que les utilisateurs puissent vérifier de façon indépendante que les actifs sur Binance sont couverts au minimum à 1:1.",
      "pt": "A Binance informou que a prova de conhecimento zero já foi gerada, para que os usuários possam verificar de forma independente que os ativos na Binance têm lastro de no mínimo 1:1.",
      "ko": "바이낸스는 영지식 증명이 생성되어, 사용자가 바이낸스 자산이 최소 1:1로 준비금 지원을 받는지 독립적으로 검증할 수 있다고 밝혔습니다.",
      "ja": "Binanceはゼロ知識証明が生成され、ユーザーがBinance上の資産が最低1:1で裏付けられていることを独自に検証できると述べました。",
      "ru": "Binance сообщила, что доказательство с нулевым разглашением уже сформировано, поэтому пользователи могут независимо проверить, что активы на Binance обеспечены как минимум 1:1.",
      "fa": "بایننس اعلام کرد اثبات دانش صفر اکنون تولید شده است تا کاربران به‌طور مستقل بررسی کنند که دارایی‌ها در بایننس حداقل با نسبت ۱:۱ پشتیبانی می‌شوند."
    }
  },
  {
    "id": "binance-2026-11-14-bstocks-fiat-purchase",
    "exchange": "binance",
    "date": "2026-11-14",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2121529493953319379",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance Convert and Buy/Sell add fiat purchases of bStocks",
      "zh": "币安闪兑与买卖现已支持法币购买 bStocks",
      "fr": "Convert et Buy/Sell de Binance ajoutent l’achat de bStocks en fiat",
      "pt": "Convert e Buy/Sell da Binance passam a aceitar bStocks em fiat",
      "ko": "바이낸스 Convert·Buy/Sell, bStocks 법정화폐 구매 지원",
      "ja": "BinanceのConvertとBuy/SellでbStocksを法定通貨購入",
      "ru": "Binance Convert и Buy/Sell добавили покупку bStocks за фиат",
      "fa": "Convert و Buy/Sell بایننس خرید bStocks با فیات را اضافه کرد"
    },
    "summary": {
      "en": "Binance said Convert and Buy/Sell now support fiat purchases of bStocks, offering tokenized stock exposure with up to 49 local currencies via fiat balance, card, Apple Pay, or Google Pay. These products are not direct share ownership. Regional restrictions may apply.",
      "zh": "币安表示，闪兑与买卖功能现已支持用法币购买 bStocks，最多可用 49 种当地货币，通过法币余额、银行卡、Apple Pay 或 Google Pay 获得代币化股票敞口。这些产品不是直接持股。可能适用地区限制。",
      "fr": "Binance a indiqué que Convert et Buy/Sell prennent désormais en charge l’achat de bStocks en monnaie fiduciaire, avec une exposition à des actions tokenisées dans jusqu’à 49 devises locales, via solde fiat, carte, Apple Pay ou Google Pay. Ces produits ne constituent pas une détention directe d’actions. Des restrictions régionales peuvent s’appliquer.",
      "pt": "A Binance informou que Convert e Buy/Sell agora aceitam compras de bStocks em moeda fiduciária, com exposição a ações tokenizadas em até 49 moedas locais, via saldo fiat, cartão, Apple Pay ou Google Pay. Esses produtos não são propriedade direta de ações. Restrições regionais podem se aplicar.",
      "ko": "바이낸스는 Convert와 Buy/Sell에서 bStocks를 법정화폐로 살 수 있게 되어, 법정화폐 잔액, 카드, Apple Pay 또는 Google Pay로 최대 49개 현지 통화를 통해 토큰화 주식 노출을 제공한다고 밝혔습니다. 이 상품은 주식을 직접 보유하는 것이 아닙니다. 지역 제한이 적용될 수 있습니다.",
      "ja": "Binanceは、ConvertとBuy/SellがbStocksの法定通貨購入に対応し、法定通貨残高、カード、Apple PayまたはGoogle Payで最大49の現地通貨によるトークン化株式のエクスポージャーを提供すると述べました。これらの商品は株式の直接保有ではありません。地域制限が適用される場合があります。",
      "ru": "Binance сообщила, что Convert и Buy/Sell теперь поддерживают покупку bStocks за фиат: экспозиция на токенизированные акции доступна до 49 местных валют через фиатный баланс, карту, Apple Pay или Google Pay. Эти продукты не являются прямым владением акциями. Могут действовать региональные ограничения.",
      "fa": "بایننس اعلام کرد Convert و Buy/Sell اکنون خرید bStocks با پول فیات را پشتیبانی می‌کنند و با حداکثر ۴۹ ارز محلی، از طریق موجودی فیات، کارت، Apple Pay یا Google Pay معرض سهام توکنیزه‌شده می‌دهند. این محصولات مالکیت مستقیم سهام نیستند. محدودیت منطقه‌ای ممکن است اعمال شود."
    }
  },
  {
    "id": "binance-2026-11-14-withdrawals-87-networks",
    "exchange": "binance",
    "date": "2026-11-14",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2121452596171010552",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance reopened withdrawals on 87 networks",
      "zh": "币安本周重新开放 87 个网络的提现",
      "fr": "Binance a rouvert les retraits sur 87 réseaux",
      "pt": "Binance reabriu saques em 87 redes",
      "ko": "바이낸스, 87개 네트워크 출금 재개",
      "ja": "Binance、87ネットワークの出金を再開",
      "ru": "Binance снова открыла выводы в 87 сетях",
      "fa": "بایننس برداشت را در ۸۷ شبکه دوباره باز کرد"
    },
    "summary": {
      "en": "Binance said it reopened withdrawals for 87 networks this week and aims to reopen withdrawals for all remaining networks and assets by the end of next week.",
      "zh": "币安称本周已重新开放 87 个网络的提现，并计划在下周结束前开放所有剩余网络与资产的提现。",
      "fr": "Binance a indiqué avoir rouvert cette semaine les retraits pour 87 réseaux et viser la réouverture des retraits pour tous les réseaux et actifs restants d’ici la fin de la semaine prochaine.",
      "pt": "A Binance informou que reabriu nesta semana os saques de 87 redes e pretende reabrir os saques de todas as redes e ativos restantes até o fim da próxima semana.",
      "ko": "바이낸스는 이번 주 87개 네트워크의 출금을 다시 열었으며, 다음 주 말까지 남은 모든 네트워크와 자산의 출금을 재개하는 것을 목표로 한다고 밝혔습니다.",
      "ja": "Binanceは今週87のネットワークの出金を再開し、来週末までに残るすべてのネットワークと資産の出金再開を目指すと述べました。",
      "ru": "Binance сообщила, что на этой неделе снова открыла выводы для 87 сетей и планирует до конца следующей недели открыть выводы по всем оставшимся сетям и активам.",
      "fa": "بایننس اعلام کرد این هفته برداشت ۸۷ شبکه را دوباره باز کرده و قصد دارد تا پایان هفته بعد برداشت همه شبکه‌ها و دارایی‌های باقی‌مانده را باز کند."
    }
  },
  {
    "id": "binance-2026-11-13-bstock-dividends-ibm-apple",
    "exchange": "binance",
    "date": "2026-11-13",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2121227224225341827",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance distributes IBM and Apple bStock dividends",
      "zh": "币安发放 IBM 与苹果 bStock 股息",
      "fr": "Binance distribue les dividendes des bStocks IBM et Apple",
      "pt": "Binance distribui dividendos de bStocks da IBM e da Apple",
      "ko": "바이낸스, IBM·Apple bStock 배당 지급",
      "ja": "Binance、IBMとAppleのbStock配当を配布",
      "ru": "Binance распределила дивиденды bStock IBM и Apple",
      "fa": "بایننس سود سهام bStock شرکت IBM و اپل را توزیع کرد"
    },
    "summary": {
      "en": "Binance said IBM bStock (IBMB) dividends of $1.69 per share were credited to Spot Wallets for holders before 10 Nov 2026, distributed as additional IBMB. Apple bStock (AAPLB) dividends of $0.27 per share were later credited for holders before 12 Nov 2026, distributed as additional AAPLB.",
      "zh": "币安表示，在 2026 年 11 月 10 日前持有 IBM bStock（IBMB）的用户，每股 1.69 美元股息已发放至现货钱包，并以额外 IBMB 形式到账；随后，在 2026 年 11 月 12 日前持有苹果 bStock（AAPLB）的用户，每股 0.27 美元股息亦已以额外 AAPLB 形式到账。",
      "fr": "Binance a indiqué que les dividendes d’IBM bStock (IBMB), de 1,69 $ par action, ont été crédités sur les portefeuilles Spot des détenteurs avant le 10 novembre 2026, sous forme d’IBMB supplémentaires. Les dividendes d’Apple bStock (AAPLB), de 0,27 $ par action, ont ensuite été crédités aux détenteurs avant le 12 novembre 2026, sous forme d’AAPLB supplémentaires.",
      "pt": "A Binance informou que os dividendos de IBM bStock (IBMB), de US$ 1,69 por ação, foram creditados nas carteiras Spot de quem detinha o ativo antes de 10 de novembro de 2026, na forma de IBMB adicional. Os dividendos de Apple bStock (AAPLB), de US$ 0,27 por ação, foram creditados depois a quem detinha o ativo antes de 12 de novembro de 2026, na forma de AAPLB adicional.",
      "ko": "바이낸스는 2026년 11월 10일 이전에 IBM bStock(IBMB)을 보유한 사용자에게 주당 $1.69 배당이 현물 지갑에 추가 IBMB로 입금되었고, 이후 2026년 11월 12일 이전에 Apple bStock(AAPLB)을 보유한 사용자에게 주당 $0.27 배당이 추가 AAPLB로 입금되었다고 밝혔습니다.",
      "ja": "Binanceは、2026年11月10日より前にIBM bStock（IBMB）を保有していたユーザーの現物ウォレットに、1株あたり1.69ドルの配当が追加のIBMBとして入金され、その後、2026年11月12日より前にApple bStock（AAPLB）を保有していたユーザーには1株あたり0.27ドルの配当が追加のAAPLBとして入金されたと述べました。",
      "ru": "Binance сообщила, что дивиденды IBM bStock (IBMB) в размере $1,69 на акцию зачислены на спотовые кошельки держателей до 10 ноября 2026 года в виде дополнительных IBMB. Позже дивиденды Apple bStock (AAPLB) в размере $0,27 на акцию зачислены держателям до 12 ноября 2026 года в виде дополнительных AAPLB.",
      "fa": "بایننس اعلام کرد سود سهام IBM bStock (IBMB) به مبلغ ۱٫۶۹ دلار برای هر سهم، برای دارندگان پیش از ۱۰ نوامبر ۲۰۲۶ به کیف‌های اسپات و به‌صورت IBMB اضافه واریز شده است. سپس سود سهام Apple bStock (AAPLB) به مبلغ ۰٫۲۷ دلار برای هر سهم، برای دارندگان پیش از ۱۲ نوامبر ۲۰۲۶ به‌صورت AAPLB اضافه واریز شد."
    }
  },
  {
    "id": "binance-2026-11-13-lite-loan-fee-discount",
    "exchange": "binance",
    "date": "2026-11-13",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2120940493060137215",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance Lite Loan returns with a 50% fee cut",
      "zh": "币安 Lite Loan 回归，服务费再减半",
      "fr": "Binance Lite Loan revient avec 50 % de réduction sur les frais",
      "pt": "Binance Lite Loan volta com corte de 50% na taxa",
      "ko": "바이낸스 Lite Loan 복귀, 수수료 50% 인하",
      "ja": "Binance Lite Loanが復帰、手数料50%引き",
      "ru": "Binance Lite Loan вернулся со скидкой 50% на комиссию",
      "fa": "Lite Loan بایننس با تخفیف ۵۰٪ کارمزد بازگشت"
    },
    "summary": {
      "en": "Binance said Lite Loan is back with a 50% service-fee discount: users can borrow up to 1,000 USDT against BTC, with no price-triggered liquidation for 30 days, while the BTC keeps earning Simple Earn rewards. The flat fee is 1%, or 0.5% during the campaign. Terms and eligibility may apply.",
      "zh": "币安表示 Lite Loan 已回归并提供服务费五折：用户可以 BTC 抵押借入最多 1,000 USDT，30 天内不会因价格触发清算，抵押的 BTC 仍可获得简单赚币收益。常规服务费为 1%，活动期间为 0.5%。条款与资格可能适用。",
      "fr": "Binance a indiqué que Lite Loan est de retour avec une remise de 50 % sur les frais de service : les utilisateurs peuvent emprunter jusqu’à 1 000 USDT contre du BTC, sans liquidation déclenchée par le prix pendant 30 jours, tandis que le BTC continue de générer des récompenses Simple Earn. Les frais forfaitaires sont de 1 %, ou de 0,5 % pendant la campagne. Des conditions et une éligibilité peuvent s’appliquer.",
      "pt": "A Binance informou que o Lite Loan voltou com 50% de desconto na taxa de serviço: usuários podem tomar até 1.000 USDT emprestados com garantia em BTC, sem liquidação disparada por preço por 30 dias, enquanto o BTC continua rendendo no Simple Earn. A taxa fixa é de 1%, ou 0,5% durante a campanha. Termos e elegibilidade podem se aplicar.",
      "ko": "바이낸스는 Lite Loan이 서비스 수수료 50% 할인으로 돌아왔다고 밝혔습니다. 사용자는 BTC를 담보로 최대 1,000 USDT를 빌릴 수 있고, 30일 동안 가격으로 청산되지 않으며 담보 BTC는 Simple Earn 보상을 계속 받습니다. 정액 수수료는 1%이고 캠페인 기간에는 0.5%입니다. 약관과 자격이 적용될 수 있습니다.",
      "ja": "Binanceは、Lite Loanがサービス手数料50%割引で戻ったと述べました。ユーザーはBTCを担保に最大1,000 USDTを借りられ、30日間は価格による清算がなく、担保のBTCはSimple Earnの報酬を受け続けます。定額手数料は1%で、キャンペーン期間中は0.5%です。規約と参加条件が適用される場合があります。",
      "ru": "Binance сообщила, что Lite Loan вернулся со скидкой 50% на сервисный сбор: можно занять до 1 000 USDT под BTC, без ликвидации по цене в течение 30 дней, при этом BTC продолжает приносить награды Simple Earn. Фиксированная комиссия — 1%, или 0,5% во время акции. Могут действовать условия и критерии участия.",
      "fa": "بایننس اعلام کرد Lite Loan با تخفیف ۵۰٪ کارمزد خدمات بازگشته است: کاربران می‌توانند در برابر BTC تا ۱٬۰۰۰ USDT وام بگیرند، ۳۰ روز به‌خاطر قیمت لیکویید نمی‌شوند و BTC وثیقه همچنان پاداش Simple Earn می‌گیرد. کارمزد ثابت ۱٪ است و در دوره کمپین ۰٫۵٪. شرایط و واجد بودن ممکن است اعمال شود."
    }
  },
  {
    "id": "binance-2026-11-13-incident-coverage-complete",
    "exchange": "binance",
    "date": "2026-11-13",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2120921979226329504",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance says it has completed coverage of incident assets",
      "zh": "币安称已完成对安全事件受影响资产的覆盖",
      "fr": "Binance indique avoir achevé la couverture des actifs de l’incident",
      "pt": "Binance diz ter concluído a cobertura dos ativos do incidente",
      "ko": "바이낸스, 사고 영향 자산의 보전을 완료했다고 밝혀",
      "ja": "Binance、事案の影響資産の補償を完了したと発表",
      "ru": "Binance сообщила о полном покрытии активов инцидента",
      "fa": "بایننس می‌گوید پوشش دارایی‌های حادثه را کامل کرده است"
    },
    "summary": {
      "en": "Binance said it has completed coverage of assets impacted in the security incident and published a new Proof of Reserves snapshot. It added that once the zero-knowledge proof was generated, users would be able to independently verify that their assets are backed at a minimum of 1:1.",
      "zh": "币安称已完成对安全事件中受影响资产的覆盖，并发布了新的储备证明快照。同时表示，待零知识证明生成后，用户可独立验证其资产至少获得 1:1 储备支持。",
      "fr": "Binance a indiqué avoir achevé la couverture des actifs touchés par l’incident de sécurité et avoir publié un nouvel instantané de preuve de réserves. Elle a ajouté qu’une fois la preuve à connaissance nulle générée, les utilisateurs pourraient vérifier de façon indépendante que leurs actifs sont couverts au minimum à 1:1.",
      "pt": "A Binance informou que concluiu a cobertura dos ativos afetados no incidente de segurança e publicou um novo snapshot de Prova de Reservas. Acrescentou que, depois de gerada a prova de conhecimento zero, os usuários poderiam verificar de forma independente que seus ativos têm lastro de no mínimo 1:1.",
      "ko": "바이낸스는 보안 사고에서 영향을 받은 자산의 보전을 완료하고 새 준비금 증명 스냅샷을 공개했다고 밝혔습니다. 영지식 증명이 생성되면 사용자가 자신의 자산이 최소 1:1로 준비금 지원을 받는지 독립적으로 검증할 수 있게 된다고 덧붙였습니다.",
      "ja": "Binanceは、セキュリティ事案で影響を受けた資産の補償を完了し、新しいProof of Reservesのスナップショットを公開したと述べました。ゼロ知識証明が生成されれば、ユーザーは自分の資産が最低1:1で裏付けられていることを独自に検証できるようになると付け加えました。",
      "ru": "Binance сообщила, что завершила покрытие активов, затронутых инцидентом безопасности, и опубликовала новый снимок Proof of Reserves. Также указала, что после формирования доказательства с нулевым разглашением пользователи смогут независимо проверить, что их активы обеспечены как минимум 1:1.",
      "fa": "بایننس اعلام کرد پوشش دارایی‌های آسیب‌دیده در حادثه امنیتی را کامل کرده و تصویر جدیدی از اثبات ذخایر منتشر کرده است. همچنین گفت پس از تولید اثبات دانش صفر، کاربران می‌توانند به‌طور مستقل بررسی کنند که دارایی‌هایشان حداقل با نسبت ۱:۱ پشتیبانی می‌شود."
    }
  },
  {
    "id": "backpack-2026-11-12-anthropic-mystery-box",
    "exchange": "backpack",
    "date": "2026-11-12",
    "category": "promotion",
    "sourceUrl": "https://x.com/Backpack/status/2120825087230443886",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Backpack offers an Anthropic stock mystery box for new users",
      "zh": "Backpack 面向新用户推出 Anthropic 股票盲盒",
      "fr": "Backpack propose une mystery box d’actions Anthropic aux nouveaux utilisateurs",
      "pt": "Backpack oferece uma mystery box de ações da Anthropic a novos usuários",
      "ko": "Backpack, 신규 사용자에 Anthropic 주식 미스터리 박스 제공",
      "ja": "Backpack、新規ユーザー向けにAnthropic株のミステリーボックス",
      "ru": "Backpack предлагает новым пользователям mystery box акций Anthropic",
      "fa": "Backpack برای کاربران جدید جعبه مرموز سهام Anthropic می‌دهد"
    },
    "summary": {
      "en": "Backpack said Anthropic is coming to the platform on day one. New users who deposit $500 by Nov 16 and trade $500 in stocks can earn an $ANT stock mystery box as early as IPO day. Terms and eligibility may apply.",
      "zh": "Backpack 表示 Anthropic 将于上市首日登陆平台。新用户在 11 月 16 日前存入 500 美元并完成 500 美元股票交易，最早可在 IPO 当日获得 $ANT 股票盲盒。条款与资格可能适用。",
      "fr": "Backpack a indiqué qu’Anthropic arrivera sur la plateforme dès le premier jour. Les nouveaux utilisateurs qui déposent 500 $ au plus tard le 16 novembre et négocient 500 $ d’actions peuvent obtenir une mystery box d’actions $ANT dès le jour de l’introduction. Des conditions et une éligibilité peuvent s’appliquer.",
      "pt": "A Backpack informou que a Anthropic chegará à plataforma no primeiro dia. Novos usuários que depositarem US$ 500 até 16 de novembro e negociarem US$ 500 em ações podem ganhar uma mystery box de ações $ANT já no dia do IPO. Termos e elegibilidade podem se aplicar.",
      "ko": "Backpack은 Anthropic이 상장 첫날 플랫폼에 온다고 밝혔습니다. 11월 16일까지 500달러를 입금하고 주식 500달러를 거래한 신규 사용자는 이르면 IPO 당일에 $ANT 주식 미스터리 박스를 받을 수 있습니다. 약관과 자격이 적용될 수 있습니다.",
      "ja": "Backpackは、Anthropicが初日にプラットフォームへ来ると述べました。11月16日までに500ドルを入金し、株式を500ドル取引した新規ユーザーは、早ければIPO当日に$ANT株のミステリーボックスを獲得できます。規約と参加条件が適用される場合があります。",
      "ru": "Backpack сообщила, что Anthropic появится на платформе в первый день. Новые пользователи, которые внесут $500 до 16 ноября и совершат сделки с акциями на $500, могут получить mystery box акций $ANT уже в день IPO. Могут действовать условия и критерии участия.",
      "fa": "Backpack اعلام کرد Anthropic از روز نخست به پلتفرم می‌آید. کاربران جدیدی که تا ۱۶ نوامبر ۵۰۰ دلار واریز کنند و ۵۰۰ دلار سهام معامله کنند، می‌توانند از همان روز IPO جعبه مرموز سهام $ANT بگیرند. شرایط و واجد بودن ممکن است اعمال شود."
    }
  },
  {
    "id": "backpack-2026-11-12-minna-bank-mou",
    "exchange": "backpack",
    "date": "2026-11-12",
    "category": "other",
    "sourceUrl": "https://x.com/Backpack/status/2120798292187725971",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Backpack signs MOU with Japan's Minna Bank",
      "zh": "Backpack 与日本 Minna Bank 签署合作备忘录",
      "fr": "Backpack signe un protocole d’accord avec Minna Bank au Japon",
      "pt": "Backpack assina memorando de entendimento com o Minna Bank do Japão",
      "ko": "Backpack, 일본 Minna Bank과 양해각서 체결",
      "ja": "Backpack、日本のMinna Bankと覚書を締結",
      "ru": "Backpack подписала меморандум с японским Minna Bank",
      "fa": "Backpack با Minna Bank ژاپن تفاهم‌نامه امضا کرد"
    },
    "summary": {
      "en": "Backpack said it signed a memorandum of understanding with Minna Bank, a digital bank under Fukuoka Financial Group (FFG), one of Japan's largest regional banking groups. The partnership will explore connecting digital banking with crypto-asset services in Japan. Minna Bank's release refers to an agreement with Trek Labs Japan.",
      "zh": "Backpack 表示已与福冈金融集团（FFG，日本大型地方银行集团之一）旗下数字银行 Minna Bank 签署合作备忘录，探索在日本将数字银行与加密资产服务连接。Minna Bank 的新闻稿称该协议对象为 Trek Labs Japan。",
      "fr": "Backpack a indiqué avoir signé un protocole d’accord avec Minna Bank, banque numérique du Fukuoka Financial Group (FFG), l’un des plus grands groupes bancaires régionaux du Japon. Le partenariat explorera le lien entre banque numérique et services d’actifs crypto au Japon. Le communiqué de Minna Bank évoque un accord avec Trek Labs Japan.",
      "pt": "A Backpack informou que assinou um memorando de entendimento com o Minna Bank, banco digital do Fukuoka Financial Group (FFG), um dos maiores grupos bancários regionais do Japão. A parceria vai explorar a conexão entre banco digital e serviços de criptoativos no Japão. O comunicado do Minna Bank refere um acordo com a Trek Labs Japan.",
      "ko": "Backpack은 일본의 대형 지방 은행 그룹 중 하나인 후쿠오카 파이낸셜 그룹(FFG) 산하 디지털 은행 Minna Bank과 양해각서를 체결했다고 밝혔습니다. 파트너십은 일본에서 디지털 뱅킹과 암호자산 서비스를 연결하는 방안을 탐색합니다. Minna Bank 보도자료는 상대를 Trek Labs Japan으로 적고 있습니다.",
      "ja": "Backpackは、日本の大手地方銀行グループの一つ、福岡フィナンシャルグループ（FFG）傘下のデジタル銀行Minna Bankと覚書を結んだと述べました。提携では、日本でデジタルバンキングと暗号資産サービスをつなぐことを探ります。Minna Bankの発表は、合意相手をTrek Labs Japanとしています。",
      "ru": "Backpack сообщила, что подписала меморандум о взаимопонимании с Minna Bank, цифровым банком Fukuoka Financial Group (FFG), одной из крупнейших региональных банковских групп Японии. Партнёрство изучит связь цифрового банкинга и услуг криптоактивов в Японии. В релизе Minna Bank соглашение указано с Trek Labs Japan.",
      "fa": "Backpack اعلام کرد با Minna Bank، بانک دیجیتال زیرمجموعه Fukuoka Financial Group (FFG)، یکی از بزرگ‌ترین گروه‌های بانک منطقه‌ای ژاپن، تفاهم‌نامه امضا کرده است. این همکاری اتصال بانکداری دیجیتال و خدمات دارایی رمزارزی در ژاپن را بررسی می‌کند. بیانیه Minna Bank طرف توافق را Trek Labs Japan می‌نامد."
    }
  },
  {
    "id": "backpack-2026-11-12-perps-open",
    "exchange": "backpack",
    "date": "2026-11-12",
    "category": "promotion",
    "sourceUrl": "https://x.com/Backpack/status/2120752234359320743",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Backpack launches Perps Open with $75,000 in rewards",
      "zh": "Backpack 推出 Perps Open，奖金池 7.5 万美元",
      "fr": "Backpack lance Perps Open avec 75 000 $ de récompenses",
      "pt": "Backpack lança o Perps Open com US$ 75.000 em recompensas",
      "ko": "Backpack, 보상 $75,000의 Perps Open 시작",
      "ja": "Backpack、報酬75,000ドルのPerps Openを開始",
      "ru": "Backpack запустила Perps Open с наградами на $75 000",
      "fa": "Backpack، Perps Open را با ۷۵٬۰۰۰ دلار پاداش آغاز کرد"
    },
    "summary": {
      "en": "Backpack said The Perps Open is live. Users can trade crypto and equity perps to share $75,000 in rewards, with daily rewards plus two weekly rounds, split half for the top 20 and half for everyone else. Terms and eligibility may apply.",
      "zh": "Backpack 表示 Perps Open 已上线。用户交易加密与股票永续合约即可分享 7.5 万美元奖励，包含每日奖励和两轮每周竞赛，奖金一半给予前 20 名，一半分给其余参与者。条款与资格可能适用。",
      "fr": "Backpack a indiqué que The Perps Open est en ligne. Les utilisateurs peuvent négocier des perpétuels crypto et actions pour se partager 75 000 $ de récompenses, avec des récompenses quotidiennes et deux manches hebdomadaires, pour moitié aux 20 premiers et pour moitié aux autres participants. Des conditions et une éligibilité peuvent s’appliquer.",
      "pt": "A Backpack informou que o Perps Open está no ar. Usuários podem negociar perpétuos de cripto e de ações para dividir US$ 75.000 em recompensas, com prêmios diários e duas rodadas semanais: metade para os 20 primeiros e metade para os demais. Termos e elegibilidade podem se aplicar.",
      "ko": "Backpack은 Perps Open이 시작됐다고 밝혔습니다. 사용자는 암호화폐와 주식 무기한 계약을 거래해 $75,000 보상을 나눌 수 있으며, 일일 보상과 주간 라운드 두 번이 있고 상금의 절반은 상위 20명, 절반은 나머지 참가자에게 갑니다. 약관과 자격이 적용될 수 있습니다.",
      "ja": "BackpackはThe Perps Openが開始したと述べました。ユーザーは暗号資産と株式の無期限契約を取引して75,000ドルの報酬を分け合い、毎日の報酬と週次ラウンド2回があり、賞金の半分は上位20名、半分はその他の参加者に配分されます。規約と参加条件が適用される場合があります。",
      "ru": "Backpack сообщила, что The Perps Open запущен. Пользователи могут торговать бессрочными контрактами на криптоактивы и акции и делить $75 000 наград: ежедневные награды и два недельных раунда, половина — топ-20, половина — остальным. Могут действовать условия и критерии участия.",
      "fa": "Backpack اعلام کرد The Perps Open فعال است. کاربران با معامله پرپچوال رمزارز و سهام ۷۵٬۰۰۰ دلار پاداش را تقسیم می‌کنند؛ پاداش روزانه و دو دور هفتگی دارد، نیمی برای ۲۰ نفر برتر و نیمی برای بقیه شرکت‌کنندگان. شرایط و واجد بودن ممکن است اعمال شود."
    }
  },
  {
    "id": "okx-2026-11-12-anthropic-xperps-europe",
    "exchange": "okx",
    "date": "2026-11-12",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2120871789220032983",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Anthropic pre-IPO X-Perps are tradable 24/7 in Europe on OKX",
      "zh": "OKX 欧洲已可 24/7 交易 Anthropic 上市前 X-Perps",
      "fr": "Les X-Perps pré-IPO d’Anthropic se négocient 24 h/24, 7 j/7 en Europe sur OKX",
      "pt": "X-Perps pré-IPO da Anthropic negociáveis 24/7 na Europa na OKX",
      "ko": "OKX 유럽에서 Anthropic 상장 전 X-Perps를 24/7 거래",
      "ja": "OKX欧州でAnthropicの上場前X-Perpsを24時間年中無休で取引",
      "ru": "Пред-IPO X-Perps Anthropic торгуются 24/7 в Европе на OKX",
      "fa": "X-Perps پیش از عرضه Anthropic در اروپا روی OKX به‌صورت ۲۴/۷ قابل معامله است"
    },
    "summary": {
      "en": "OKX said Anthropic is now tradable 24/7 in Europe via pre-IPO X-Perps with up to 10x leverage, and promoted a €50 voucher with 3x leverage. Pre-IPO X-Perps are leveraged derivatives, not shares; leverage can amplify losses and cause liquidation. Capital is at risk. Regional restrictions and terms apply.",
      "zh": "OKX 表示，Anthropic 现已可通过上市前 X-Perps 在欧洲全天候交易，最高 10 倍杠杆，并提供带 3 倍杠杆的 50 欧元券。上市前 X-Perps 是杠杆衍生品，不是股票；杠杆可能放大亏损并导致强平。本金面临风险。地区限制与条款适用。",
      "fr": "OKX a indiqué qu’Anthropic est désormais négociable 24 h/24, 7 j/7 en Europe via des X-Perps pré-introduction, avec un levier jusqu’à 10x, et a mis en avant un bon de 50 € avec un levier de 3x. Les X-Perps pré-IPO sont des dérivés à effet de levier, pas des actions ; le levier peut amplifier les pertes et entraîner une liquidation. Le capital est exposé au risque. Des restrictions régionales et des conditions s’appliquent.",
      "pt": "A OKX informou que a Anthropic já pode ser negociada 24/7 na Europa via X-Perps pré-IPO com alavancagem de até 10x, e promoveu um voucher de € 50 com alavancagem de 3x. Os X-Perps pré-IPO são derivativos alavancados, não ações; a alavancagem pode ampliar perdas e causar liquidação. O capital está em risco. Restrições regionais e termos se aplicam.",
      "ko": "OKX는 Anthropic을 상장 전 X-Perps로 유럽에서 24/7 거래할 수 있으며 최대 10배 레버리지가 가능하고, 3배 레버리지의 €50 바우처를 홍보했다고 밝혔습니다. 상장 전 X-Perps는 주식이 아닌 레버리지 파생상품이며, 레버리지는 손실을 키우고 청산을 일으킬 수 있습니다. 원금 손실 위험이 있습니다. 지역 제한과 약관이 적용됩니다.",
      "ja": "OKXは、Anthropicが上場前X-Perpsで欧州において24時間年中無休で取引でき、最大10倍のレバレッジがあり、3倍レバレッジ付きの50ユーロ券を案内したと述べました。上場前X-Perpsは株式ではなくレバレッジ付きデリバティブです。レバレッジは損失を拡大し、清算を招くことがあります。元本はリスクにさらされます。地域制限と規約が適用されます。",
      "ru": "OKX сообщила, что Anthropic теперь торгуется 24/7 в Европе через пред-IPO X-Perps с плечом до 10x, и продвигала ваучер на €50 с плечом 3x. Пред-IPO X-Perps — это производные с плечом, а не акции; плечо может увеличить убытки и привести к ликвидации. Капитал под риском. Действуют региональные ограничения и условия.",
      "fa": "OKX اعلام کرد Anthropic اکنون در اروپا از راه X-Perps پیش از عرضه، به‌صورت ۲۴/۷ و با اهرم تا ۱۰ برابر قابل معامله است و یک کوپن ۵۰ یورویی با اهرم ۳ برابر را تبلیغ کرده است. X-Perps پیش از عرضه مشتقه اهرمی است، نه سهم؛ اهرم می‌تواند زیان را بزرگ کند و به لیکویید شدن بینجامد. سرمایه در معرض ریسک است. محدودیت منطقه‌ای و شرایط اعمال می‌شود."
    }
  },
  {
    "id": "binance-2026-11-12-ai-pro",
    "exchange": "binance",
    "date": "2026-11-12",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2120880359277478161",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance highlights AI Pro for strategy backtesting and automation",
      "zh": "币安介绍 AI Pro：可用自然语言回测并自动执行策略",
      "fr": "Binance présente AI Pro pour le backtest et l’automatisation de stratégies",
      "pt": "Binance destaca o AI Pro para backtest e automação de estratégias",
      "ko": "바이낸스, 전략 백테스트와 자동화용 AI Pro 소개",
      "ja": "Binance、戦略のバックテストと自動化のAI Proを紹介",
      "ru": "Binance представила AI Pro для бэктеста и автоматизации стратегий",
      "fa": "بایننس AI Pro را برای بک‌تست و خودکارسازی راهبرد معرفی کرد"
    },
    "summary": {
      "en": "Binance said users can describe a strategy in plain language with Binance AI Pro, backtest it and try it on paper, then approve it to run 24/7. Users decide when it goes live.",
      "zh": "币安表示，用户可通过 Binance AI Pro 用自然语言描述策略，进行回测和模拟交易，确认后再让策略全天候运行。是否上线由用户决定。",
      "fr": "Binance a indiqué que les utilisateurs peuvent décrire une stratégie en langage courant avec Binance AI Pro, la tester sur l’historique et en simulation, puis l’approuver pour qu’elle tourne 24 h/24, 7 j/7. C’est l’utilisateur qui décide du passage en réel.",
      "pt": "A Binance informou que usuários podem descrever uma estratégia em linguagem simples com o Binance AI Pro, fazer o backtest e testá-la em paper trading, depois aprová-la para rodar 24/7. O usuário decide quando ela entra em operação.",
      "ko": "바이낸스는 사용자가 Binance AI Pro로 전략을 일상 언어로 설명하고, 백테스트와 모의 거래를 한 뒤 승인하면 24/7 실행할 수 있다고 밝혔습니다. 실제 적용 시점은 사용자가 정합니다.",
      "ja": "Binanceは、ユーザーがBinance AI Proで戦略を平易な言葉で記述し、バックテストとペーパートレードを試したうえで承認すると、24時間年中無休で実行できると述べました。稼働を始めるかはユーザーが決めます。",
      "ru": "Binance сообщила, что с Binance AI Pro можно описать стратегию обычным языком, прогнать бэктест и бумажную торговлю, а затем одобрить круглосуточный запуск. Когда стратегия выйдет в реальную торговлю, решает пользователь.",
      "fa": "بایننس اعلام کرد کاربران می‌توانند با Binance AI Pro راهبرد را به زبان ساده شرح دهند، آن را بک‌تست و معامله کاغذی کنند و سپس برای اجرای ۲۴/۷ تأیید کنند. زمان فعال‌شدن را خود کاربر تعیین می‌کند."
    }
  },
  {
    "id": "backpack-2026-11-11-stock-limit-orders-live",
    "exchange": "backpack",
    "date": "2026-11-11",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2120502133250478413",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Stock limit orders are now live on Backpack",
      "zh": "Backpack 股票限价单现已上线",
      "fr": "Les ordres limites sur actions sont disponibles sur Backpack",
      "pt": "Ordens limitadas de ações já estão ativas na Backpack",
      "ko": "Backpack에서 주식 지정가 주문 시작",
      "ja": "Backpackで株式の指値注文が利用可能に",
      "ru": "Лимитные ордера на акции доступны на Backpack",
      "fa": "سفارش‌های محدود سهام در Backpack فعال شد"
    },
    "summary": {
      "en": "Backpack said limit orders for stocks are now live, letting users set their price and trade with zero fees.",
      "zh": "Backpack 表示股票限价单现已上线，用户可自行设定价格，并享受零手续费交易。",
      "fr": "Backpack a indiqué que les ordres limites sur actions sont désormais disponibles : les utilisateurs fixent leur prix et négocient sans frais.",
      "pt": "A Backpack informou que as ordens limitadas de ações já estão ativas, permitindo que usuários definam o preço e negociem com taxa zero.",
      "ko": "Backpack은 주식 지정가 주문이 시작되어 사용자가 가격을 직접 정하고 수수료 없이 거래할 수 있다고 밝혔습니다.",
      "ja": "Backpackは、株式の指値注文が利用可能になり、ユーザーが価格を自分で設定して手数料ゼロで取引できると述べました。",
      "ru": "Backpack сообщила, что лимитные ордера на акции уже доступны: пользователи задают свою цену и торгуют без комиссии.",
      "fa": "Backpack اعلام کرد سفارش محدود سهام اکنون فعال است و کاربران قیمت خود را تعیین می‌کنند و با کارمزد صفر معامله می‌کنند."
    }
  },
  {
    "id": "okx-2026-11-11-okxice-tsv-nov23",
    "exchange": "okx",
    "date": "2026-11-11",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2120502060428792047",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "OKXICE Tokenized Securities Venue to go live on November 23",
      "zh": "OKXICE 代币化证券交易场所将于 11 月 23 日上线",
      "fr": "OKXICE, lieu de titres tokenisés, ouvrira le 23 novembre",
      "pt": "OKXICE, local de títulos tokenizados, entra no ar em 23 de novembro",
      "ko": "OKXICE 토큰화 증권 거래소, 11월 23일 개장",
      "ja": "OKXICEトークン化証券会場が11月23日に開始",
      "ru": "Площадка токенизированных бумаг OKXICE откроется 23 ноября",
      "fa": "محل اوراق بهادار توکنیزه‌شده OKXICE در ۲۳ نوامبر فعال می‌شود"
    },
    "summary": {
      "en": "OKX said the OKXICE Tokenized Securities Venue will bring America's capital markets onchain on November 23, with real shares backed 1:1, held in the user's own wallet and tradeable 24/7. An official OKX blog said eligible U.S. customers would be able to trade digital securities around the clock in the OKX app, with more than 70 assets expected at launch, and that access requires eligibility, identity verification, and a CeDeFi Wallet. Terms and eligibility apply.",
      "zh": "OKX 表示，OKXICE 代币化证券交易场所将于 11 月 23 日把美国资本市场带到链上，提供 1:1 支持的真实股份，由用户自行持有于自己的钱包并可 24/7 交易。官方博客称，符合条件的美国用户届时可在 OKX 应用中全天候交易数字证券，上线时预计超过 70 项资产，开通需满足资格、完成身份验证并启用 CeDeFi 钱包。条款与资格适用。",
      "fr": "OKX a indiqué que l’OKXICE Tokenized Securities Venue amènera les marchés de capitaux américains sur la chaîne le 23 novembre, avec de vraies actions couvertes à 1:1, détenues dans le propre portefeuille de l’utilisateur et négociables 24 h/24, 7 j/7. Un blog officiel d’OKX a précisé que les clients américains éligibles pourraient négocier des titres numériques en continu dans l’application OKX, avec plus de 70 actifs attendus au lancement, et que l’accès exige l’éligibilité, une vérification d’identité et un portefeuille CeDeFi. Conditions et éligibilité applicables.",
      "pt": "A OKX informou que o OKXICE Tokenized Securities Venue levará os mercados de capitais dos EUA para a cadeia em 23 de novembro, com ações reais lastreadas 1:1, mantidas na própria carteira do usuário e negociáveis 24/7. Um blog oficial da OKX disse que clientes dos EUA elegíveis poderão negociar títulos digitais o tempo todo no app da OKX, com mais de 70 ativos previstos no lançamento, e que o acesso exige elegibilidade, verificação de identidade e uma CeDeFi Wallet. Termos e elegibilidade se aplicam.",
      "ko": "OKX는 OKXICE 토큰화 증권 거래소가 11월 23일 미국 자본시장을 온체인으로 가져오며, 1:1로 뒷받침되는 실제 주식을 사용자 본인 지갑에 두고 24/7 거래할 수 있다고 밝혔습니다. OKX 공식 블로그는 적격 미국 고객이 OKX 앱에서 디지털 증권을 상시 거래할 수 있고, 출시 때 70개 이상의 자산이 예상되며, 이용에는 자격, 신원 확인, CeDeFi Wallet이 필요하다고 했습니다. 약관과 자격이 적용됩니다.",
      "ja": "OKXは、OKXICE Tokenized Securities Venueが11月23日に米国の資本市場をオンチェーンにし、1:1で裏付けられた実株をユーザー自身のウォレットで保有して24時間年中無休で取引できると述べました。OKX公式ブログは、対象となる米国の顧客がOKXアプリでデジタル証券を常時取引でき、開始時に70を超える資産が見込まれ、利用には適格性、本人確認、CeDeFi Walletが必要だとしました。規約と参加条件が適用されます。",
      "ru": "OKX сообщила, что OKXICE Tokenized Securities Venue 23 ноября выведет рынки капитала США в ончейн: реальные акции с обеспечением 1:1, в собственном кошельке пользователя и с торговлей 24/7. Официальный блог OKX сообщил, что подходящие клиенты из США смогут круглосуточно торговать цифровыми ценными бумагами в приложении OKX, на старте ожидается более 70 активов, а доступ требует соответствия критериям, проверки личности и CeDeFi Wallet. Действуют условия и критерии участия.",
      "fa": "OKX اعلام کرد محل اوراق بهادار توکنیزه‌شده OKXICE در ۲۳ نوامبر بازارهای سرمایه آمریکا را روی زنجیره می‌آورد؛ سهام واقعی با پشتوانه ۱:۱، در کیف خود کاربر و قابل معامله ۲۴/۷. وبلاگ رسمی OKX گفت مشتریان واجد شرایط آمریکا می‌توانند در اپ OKX به‌صورت شبانه‌روزی اوراق دیجیتال معامله کنند، در آغاز بیش از ۷۰ دارایی انتظار می‌رود و دسترسی نیازمند واجد بودن، تأیید هویت و کیف CeDeFi است. شرایط و واجد بودن اعمال می‌شود."
    }
  },
  {
    "id": "okx-2026-11-11-flash-earn-night",
    "exchange": "okx",
    "date": "2026-11-11",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2120403650782912800",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "NIGHT is live on OKX Flash Earn Lite",
      "zh": "NIGHT 已在 OKX Flash Earn Lite 上线",
      "fr": "NIGHT est disponible sur OKX Flash Earn Lite",
      "pt": "NIGHT está no OKX Flash Earn Lite",
      "ko": "NIGHT, OKX Flash Earn Lite에 출시",
      "ja": "NIGHTがOKX Flash Earn Liteで開始",
      "ru": "NIGHT доступен в OKX Flash Earn Lite",
      "fa": "NIGHT در OKX Flash Earn Lite فعال شد"
    },
    "summary": {
      "en": "OKX said $NIGHT from Midnight Network is now live on Flash Earn Lite. Users who subscribe in-app may share a 12,500,000 NIGHT prize pool. The post did not state an end time and said to join before it ends. Terms and regional eligibility may apply.",
      "zh": "OKX 表示 Midnight Network 的 $NIGHT 已在 Flash Earn Lite 上线。在应用内申购即有机会分享 1,250 万枚 NIGHT 奖池。原帖未给出结束时间，并提醒在结束前参与。条款与地区资格可能适用。",
      "fr": "OKX a indiqué que $NIGHT de Midnight Network est désormais disponible sur Flash Earn Lite. Les utilisateurs qui souscrivent dans l’application peuvent se partager un pool de 12 500 000 NIGHT. La publication n’indiquait pas d’heure de fin et invitait à participer avant la clôture. Des conditions et une éligibilité régionale peuvent s’appliquer.",
      "pt": "A OKX informou que $NIGHT da Midnight Network já está no Flash Earn Lite. Usuários que assinarem no app podem dividir um prêmio de 12.500.000 NIGHT. A publicação não informou o horário de término e pediu para participar antes do fim. Termos e elegibilidade regional podem se aplicar.",
      "ko": "OKX는 Midnight Network의 $NIGHT가 Flash Earn Lite에 출시됐다고 밝혔습니다. 앱에서 신청한 사용자는 12,500,000 NIGHT 상금 풀을 나눌 수 있습니다. 게시물은 종료 시각을 밝히지 않았고 끝나기 전에 참여하라고 했습니다. 약관과 지역 자격이 적용될 수 있습니다.",
      "ja": "OKXは、Midnight Networkの$NIGHTがFlash Earn Liteで開始したと述べました。アプリ内で申し込むユーザーは12,500,000 NIGHTの賞金プールを分け合うことができます。投稿は終了時刻を示さず、終了前に参加するよう案内しました。規約と地域の参加条件が適用される場合があります。",
      "ru": "OKX сообщила, что $NIGHT от Midnight Network уже доступен в Flash Earn Lite. Пользователи, оформившие подписку в приложении, могут разделить призовой пул в 12 500 000 NIGHT. В посте не указано время окончания, и сказано присоединиться до его завершения. Могут действовать условия и региональные ограничения.",
      "fa": "OKX اعلام کرد $NIGHT از Midnight Network اکنون در Flash Earn Lite فعال است. کاربرانی که در اپ اشتراک کنند می‌توانند استخر جایزه ۱۲٬۵۰۰٬۰۰۰ NIGHT را تقسیم کنند. پست زمان پایان را نگفته و خواسته پیش از پایان بپیوندند. شرایط و واجد بودن منطقه‌ای ممکن است اعمال شود."
    }
  },
  {
    "id": "backpack-2026-11-10-anthropic-day-one",
    "exchange": "backpack",
    "date": "2026-11-10",
    "category": "listing",
    "sourceUrl": "https://x.com/Backpack/status/2120151114767298681",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Anthropic to trade on Backpack from day one, with zero fees",
      "zh": "Backpack 将于上市首日上线 Anthropic，交易零手续费",
      "fr": "Anthropic négociable sur Backpack dès le premier jour, sans frais",
      "pt": "Anthropic na Backpack desde o primeiro dia, com taxa zero",
      "ko": "Anthropic, Backpack에서 첫날부터 수수료 없이 거래",
      "ja": "AnthropicをBackpackで初日から手数料ゼロで取引",
      "ru": "Anthropic на Backpack с первого дня и без комиссии",
      "fa": "Anthropic از روز نخست در Backpack با کارمزد صفر معامله می‌شود"
    },
    "summary": {
      "en": "Backpack said Anthropic ($ANT) will be available to trade on the platform from day one, with day-one access and zero trading fees.",
      "zh": "Backpack 表示 Anthropic（$ANT）将自上市首日起可在平台交易，提供首日交易准入，并收取零交易手续费。",
      "fr": "Backpack a indiqué qu’Anthropic ($ANT) sera négociable sur la plateforme dès le premier jour, avec un accès le jour même et des frais de trading nuls.",
      "pt": "A Backpack informou que a Anthropic ($ANT) poderá ser negociada na plataforma desde o primeiro dia, com acesso no dia da estreia e taxa de negociação zero.",
      "ko": "Backpack은 Anthropic($ANT)을 첫날부터 플랫폼에서 거래할 수 있고, 첫날 접근과 거래 수수료 0을 제공한다고 밝혔습니다.",
      "ja": "Backpackは、Anthropic（$ANT）を初日からプラットフォームで取引でき、初日のアクセスと取引手数料ゼロを提供すると述べました。",
      "ru": "Backpack сообщила, что Anthropic ($ANT) будет доступна для торговли на платформе с первого дня, с доступом в день старта и нулевой торговой комиссией.",
      "fa": "Backpack اعلام کرد Anthropic ($ANT) از روز نخست در پلتفرم قابل معامله است، با دسترسی روز اول و کارمزد معامله صفر."
    }
  },
  {
    "id": "binance-2026-11-10-mexc-fincen",
    "exchange": "binance",
    "date": "2026-11-10",
    "category": "regulatory",
    "sourceUrl": "https://x.com/binance/status/2120109138256560437",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance tightens compliance after FinCEN designates MEXC",
      "zh": "继 FinCEN 将 MEXC 列为主要洗钱担忧后，币安加强合规措施",
      "fr": "Binance renforce la conformité après la désignation de MEXC par le FinCEN",
      "pt": "Binance reforça a conformidade após o FinCEN designar a MEXC",
      "ko": "FinCEN의 MEXC 지정 이후 바이낸스, 준수 조치 강화",
      "ja": "FinCENがMEXCを指定したあと、Binanceがコンプライアンスを強化",
      "ru": "Binance усилила комплаенс после обозначения MEXC со стороны FinCEN",
      "fa": "بایننس پس از تعیین MEXC توسط FinCEN کنترل انطباق را سخت‌تر کرد"
    },
    "summary": {
      "en": "Following FinCEN's designation of MEXC as a Primary Money Laundering Concern, Binance said it is applying enhanced compliance measures. Effective immediately, users should not send funds to, receive funds from, or otherwise transact through Binance involving MEXC, MEXC Global, MEXC affiliates or related entities. Requests to send funds to MEXC addresses will be rejected. Impacted funds and accounts may be temporarily restricted during review, and such activity may breach Binance's Terms of Use.",
      "zh": "在 FinCEN 将 MEXC 指定为主要洗钱担忧对象后，币安表示已加强合规措施。即日起，用户不应通过币安向 MEXC、MEXC Global、其关联方或相关实体转出、接收或以其他方式交易资金。向 MEXC 地址转账的请求将被拒绝。审查期间受影响资金和账户可能被暂时限制，此类行为可能违反币安使用条款。",
      "fr": "Après la désignation de MEXC par le FinCEN comme Primary Money Laundering Concern, Binance a indiqué appliquer des mesures de conformité renforcées. Avec effet immédiat, les utilisateurs ne doivent pas envoyer de fonds vers, recevoir de fonds de, ni autrement effectuer via Binance des transactions impliquant MEXC, MEXC Global, ses affiliés ou des entités liées. Les demandes d’envoi vers des adresses MEXC seront rejetées. Les fonds et comptes concernés peuvent être temporairement restreints pendant l’examen, et une telle activité peut enfreindre les conditions d’utilisation de Binance.",
      "pt": "Após o FinCEN designar a MEXC como Primary Money Laundering Concern, a Binance informou que aplica medidas de conformidade reforçadas. Com efeito imediato, usuários não devem enviar fundos para, receber fundos de, nem de outro modo transacionar pela Binance envolvendo MEXC, MEXC Global, afiliadas da MEXC ou entidades relacionadas. Pedidos de envio para endereços da MEXC serão recusados. Fundos e contas afetados podem ser temporariamente restritos durante a análise, e essa atividade pode violar os Termos de Uso da Binance.",
      "ko": "FinCEN이 MEXC를 Primary Money Laundering Concern으로 지정한 뒤, 바이낸스는 강화된 준수 조치를 적용한다고 밝혔습니다. 즉시 효력이 있으며, 사용자는 바이낸스를 통해 MEXC, MEXC Global, MEXC 계열사 또는 관련 주체와 자금을 보내거나 받거나 그 밖의 거래를 해서는 안 됩니다. MEXC 주소로 자금을 보내는 요청은 거부됩니다. 검토 중 영향받은 자금과 계정은 일시 제한될 수 있으며, 이러한 활동은 바이낸스 이용약관을 위반할 수 있습니다.",
      "ja": "FinCENがMEXCをPrimary Money Laundering Concernに指定したことを受け、Binanceは強化したコンプライアンス措置を適用すると述べました。即時に効力があり、ユーザーはBinanceを通じてMEXC、MEXC Global、MEXCの関連会社または関係主体との資金の送付、受取、その他の取引をすべきではありません。MEXCアドレスへの送金依頼は拒否されます。審査中、影響を受けた資金と口座は一時的に制限されることがあり、そのような行為はBinanceの利用規約に違反する可能性があります。",
      "ru": "После того как FinCEN обозначил MEXC как Primary Money Laundering Concern, Binance сообщила, что применяет усиленные меры комплаенса. С немедленным эффектом пользователям не следует отправлять средства на, получать средства от или иным образом проводить через Binance операции с MEXC, MEXC Global, аффилированными или связанными лицами MEXC. Запросы на отправку средств на адреса MEXC будут отклонены. Затронутые средства и счета могут быть временно ограничены на время проверки, и такая активность может нарушать Условия использования Binance.",
      "fa": "پس از آنکه FinCEN، MEXC را Primary Money Laundering Concern تعیین کرد، بایننس اعلام کرد تدابیر انطباق تقویت‌شده اعمال می‌کند. از همین لحظه، کاربران نباید از طریق بایننس به MEXC، MEXC Global، وابستگان MEXC یا نهادهای مرتبط وجه بفرستند، از آنها وجه بگیرند یا به شکل دیگری معامله کنند. درخواست ارسال وجه به نشانی‌های MEXC رد می‌شود. وجوه و حساب‌های تحت تأثیر ممکن است در دوره بررسی موقتاً محدود شوند و چنین فعالیتی می‌تواند شرایط استفاده بایننس را نقض کند."
    }
  },
  {
    "id": "binance-2026-11-10-ios-worse-query",
    "exchange": "binance",
    "date": "2026-11-10",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2120093246399430770",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance warns of an iOS vulnerability that can expose wallet secrets",
      "zh": "币安提醒 iOS 漏洞可能导致钱包密钥泄露",
      "fr": "Binance alerte sur une faille iOS pouvant exposer les secrets de portefeuille",
      "pt": "Binance alerta para falha no iOS que pode expor segredos da carteira",
      "ko": "바이낸스, 지갑 비밀을 노출할 수 있는 iOS 취약점 경고",
      "ja": "Binance、ウォレット秘密が漏れる可能性のあるiOSの脆弱性を警告",
      "ru": "Binance предупредила об уязвимости iOS, которая может раскрыть секреты кошелька",
      "fa": "بایننس درباره آسیب‌پذیری iOS که می‌تواند راز کیف را افشا کند هشدار داد"
    },
    "summary": {
      "en": "Binance said a vulnerability (worse_query) affecting iOS 26.7.1, 27.0.1, and 27.2 can let malicious apps read local files from other apps, putting seed phrases, private keys, and login credentials at risk. It said this is an iOS-level issue, not unique to Binance, and advised deleting apps from untrusted sources, updating iOS and apps, and, if a breach is suspected, moving funds to a new wallet on a clean device and resetting login sessions.",
      "zh": "币安称，影响 iOS 26.7.1、27.0.1 和 27.2 的漏洞（worse_query）可能让恶意应用读取其他应用的本地文件，从而危及助记词、私钥和登录凭证。币安强调这是 iOS 系统层面的问题，并非币安独有，并建议删除来自不可信来源的应用、更新 iOS 与应用；若怀疑已遭入侵，应将资金转到在干净设备上新建的钱包，并重置所有登录会话。",
      "fr": "Binance a indiqué qu’une vulnérabilité (worse_query) touchant iOS 26.7.1, 27.0.1 et 27.2 peut permettre à des applications malveillantes de lire les fichiers locaux d’autres applications, mettant en risque les phrases mnémoniques, les clés privées et les identifiants de connexion. Binance a précisé qu’il s’agit d’un problème au niveau d’iOS, non propre à Binance, et a conseillé de supprimer les applications de sources non fiables, de mettre à jour iOS et les applications et, en cas de suspicion d’intrusion, de déplacer les fonds vers un nouveau portefeuille sur un appareil sain et de réinitialiser les sessions de connexion.",
      "pt": "A Binance informou que uma vulnerabilidade (worse_query) que afeta o iOS 26.7.1, 27.0.1 e 27.2 pode permitir que apps maliciosos leiam arquivos locais de outros apps, colocando em risco frases-semente, chaves privadas e credenciais de login. Disse que é um problema no nível do iOS, não exclusivo da Binance, e orientou a excluir apps de fontes não confiáveis, atualizar o iOS e os apps e, se houver suspeita de invasão, mover os fundos para uma nova carteira em um dispositivo limpo e redefinir as sessões de login.",
      "ko": "바이낸스는 iOS 26.7.1, 27.0.1, 27.2에 영향을 주는 취약점(worse_query)이 악성 앱이 다른 앱의 로컬 파일을 읽게 해 시드 구문, 개인 키, 로그인 자격 증명을 위험에 빠뜨릴 수 있다고 밝혔습니다. 이는 바이낸스만의 문제가 아닌 iOS 수준의 문제라고 했으며, 신뢰할 수 없는 출처의 앱을 삭제하고 iOS와 앱을 업데이트하고, 침해가 의심되면 깨끗한 기기에서 새 지갑으로 자금을 옮기고 로그인 세션을 재설정하라고 안내했습니다.",
      "ja": "Binanceは、iOS 26.7.1、27.0.1、27.2に影響する脆弱性（worse_query）により、悪意のあるアプリが他のアプリのローカルファイルを読み、シードフレーズ、秘密鍵、ログイン資格情報が危険にさらされる可能性があると述べました。これはBinance固有ではなくiOSレベルの問題だとし、信頼できない提供元のアプリを削除すること、iOSとアプリを更新すること、侵害が疑われる場合はクリーンな端末で新しいウォレットへ資金を移し、ログインセッションをリセットすることを勧めました。",
      "ru": "Binance сообщила, что уязвимость (worse_query), затрагивающая iOS 26.7.1, 27.0.1 и 27.2, может позволить вредоносным приложениям читать локальные файлы других приложений и поставить под угрозу сид-фразы, приватные ключи и данные для входа. Binance указала, что это проблема уровня iOS, а не только Binance, и посоветовала удалить приложения из ненадёжных источников, обновить iOS и приложения, а при подозрении на взлом перевести средства в новый кошелёк на чистом устройстве и сбросить сессии входа.",
      "fa": "بایننس اعلام کرد آسیب‌پذیری (worse_query) که iOS 26.7.1، 27.0.1 و 27.2 را تحت تأثیر قرار می‌دهد می‌تواند به اپ‌های مخرب اجازه دهد فایل‌های محلی اپ‌های دیگر را بخوانند و عبارت بازیابی، کلید خصوصی و اطلاعات ورود را به خطر بیندازند. بایننس گفت این مشکل در سطح iOS است و منحصر به بایننس نیست و توصیه کرد اپ‌های منابع نامطمئن حذف شوند، iOS و اپ‌ها به‌روز شوند و اگر نفوذ مشکوک است، وجوه به کیف تازه روی دستگاه تمیز منتقل و نشست‌های ورود بازنشانی شوند."
    }
  },
  {
    "id": "binance-2026-11-10-community-appreciation-r3",
    "exchange": "binance",
    "date": "2026-11-10",
    "category": "promotion",
    "sourceUrl": "https://x.com/binance/status/2120062789536403922",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance Community Appreciation Campaign round 3 adds yield rewards",
      "zh": "币安社区回馈活动第 3 轮加码赚币收益",
      "fr": "Le tour 3 de Community Appreciation chez Binance ajoute des rendements",
      "pt": "A rodada 3 da campanha Community Appreciation da Binance acrescenta rendimentos",
      "ko": "바이낸스 커뮤니티 감사 캠페인 3라운드, 수익 보상 추가",
      "ja": "Binanceコミュニティ感謝キャンペーン第3回が利回り報酬を追加",
      "ru": "3-й раунд кампании Community Appreciation Binance добавляет доходность",
      "fa": "دور سوم کمپین قدردانی جامعه بایننس پاداش بازده اضافه می‌کند"
    },
    "summary": {
      "en": "Binance announced round 3 of its Community Appreciation Campaign: USD1 at up to 10% APR across all Binance accounts with no individual reward cap, USDe at up to 10% APR, and KGST Flexible Earn at up to 15% APR. A later official post said the USD1 reward pool had been expanded and the campaign extended, with variable APR and no lock-up. Terms and eligibility apply.",
      "zh": "币安公布社区回馈活动第 3 轮：所有币安账户持有 USD1 最高可享 10% 年化且无个人奖励上限，USDe 最高 10% 年化，KGST 活期赚币最高 15% 年化。随后官方称 USD1 奖励池已扩大、活动已延期，年化为浮动且无需锁仓。条款与资格适用。",
      "fr": "Binance a annoncé le tour 3 de sa campagne Community Appreciation : USD1 jusqu’à 10 % d’APR sur tous les comptes Binance sans plafond de récompense individuel, USDe jusqu’à 10 % d’APR et KGST Flexible Earn jusqu’à 15 % d’APR. Une publication officielle ultérieure a indiqué que le pool de récompenses USD1 avait été élargi et la campagne prolongée, avec un APR variable et sans blocage. Conditions et éligibilité applicables.",
      "pt": "A Binance anunciou a rodada 3 da campanha Community Appreciation: USD1 com até 10% de APR em todas as contas Binance sem teto individual de recompensa, USDe com até 10% de APR e KGST Flexible Earn com até 15% de APR. Uma publicação oficial posterior informou que o pool de recompensas de USD1 foi ampliado e a campanha prorrogada, com APR variável e sem bloqueio. Termos e elegibilidade se aplicam.",
      "ko": "바이낸스는 커뮤니티 감사 캠페인 3라운드를 발표했습니다. 모든 바이낸스 계정에서 USD1은 개인 보상 한도 없이 최대 10% APR, USDe는 최대 10% APR, KGST Flexible Earn은 최대 15% APR입니다. 이후 공식 게시물은 USD1 보상 풀이 확대되고 캠페인이 연장되었으며 APR은 변동이고 락업이 없다고 했습니다. 약관과 자격이 적용됩니다.",
      "ja": "Binanceはコミュニティ感謝キャンペーン第3回を発表しました。すべてのBinance口座のUSD1は個人の報酬上限なしで最大10% APR、USDeは最大10% APR、KGST Flexible Earnは最大15% APRです。その後の公式投稿は、USD1の報酬プールが拡大されキャンペーンが延長され、APRは変動でロックアップはないとしました。規約と参加条件が適用されます。",
      "ru": "Binance объявила 3-й раунд кампании Community Appreciation: USD1 до 10% годовых на всех счетах Binance без личного потолка награды, USDe до 10% годовых и KGST Flexible Earn до 15% годовых. Более поздний официальный пост сообщил, что пул наград USD1 расширен, а кампания продлена, с плавающей ставкой и без блокировки. Действуют условия и критерии участия.",
      "fa": "بایننس دور سوم کمپین قدردانی جامعه را اعلام کرد: USD1 تا ۱۰٪ APR در همه حساب‌های بایننس بدون سقف پاداش فردی، USDe تا ۱۰٪ APR و KGST Flexible Earn تا ۱۵٪ APR. پست رسمی بعدی گفت استخر پاداش USD1 بزرگ‌تر شده و کمپین تمدید شده، با APR متغیر و بدون قفل. شرایط و واجد بودن اعمال می‌شود."
    }
  },
  {
    "id": "okx-2026-11-10-europe-deposit-apr",
    "exchange": "okx",
    "date": "2026-11-10",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2120170824384811266",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "OKX offers 8% APR on eligible European crypto deposits",
      "zh": "OKX 在部分欧洲国家推出存款 8% 年化活动",
      "fr": "OKX offre 8 % d’APR sur des dépôts crypto éligibles en Europe",
      "pt": "OKX oferece 8% de APR em depósitos cripto elegíveis na Europa",
      "ko": "OKX, 적격 유럽 암호화폐 입금에 8% APR",
      "ja": "OKX、対象となる欧州の暗号資産入金に8% APR",
      "ru": "OKX предлагает 8% годовых на подходящие криптодепозиты в Европе",
      "fa": "OKX برای واریز رمزارز واجد شرایط در اروپا ۸٪ APR می‌دهد"
    },
    "summary": {
      "en": "OKX said users in France, Spain, Italy, Poland, Sweden, and Belgium can earn 8% APR, paid over three months, when they deposit eligible crypto such as BTC, SOL, ETH, XRP and more, until 10 December. Terms and eligibility apply; crypto is volatile.",
      "zh": "OKX 表示，法国、西班牙、意大利、波兰、瑞典和比利时的用户存入 BTC、SOL、ETH、XRP 等符合条件的加密资产，可获得分三个月发放的 8% 年化收益，活动截至 12 月 10 日。条款与资格适用；加密资产价格波动大。",
      "fr": "OKX a indiqué que les utilisateurs en France, en Espagne, en Italie, en Pologne, en Suède et en Belgique peuvent obtenir 8 % d’APR, versés sur trois mois, en déposant des cryptomonnaies éligibles telles que BTC, SOL, ETH, XRP et d’autres, jusqu’au 10 décembre. Conditions et éligibilité applicables ; les cryptomonnaies sont volatiles.",
      "pt": "A OKX informou que usuários na França, Espanha, Itália, Polônia, Suécia e Bélgica podem obter 8% de APR, pagos ao longo de três meses, ao depositar criptoativos elegíveis como BTC, SOL, ETH, XRP e outros, até 10 de dezembro. Termos e elegibilidade se aplicam; criptoativos têm preço volátil.",
      "ko": "OKX는 프랑스, 스페인, 이탈리아, 폴란드, 스웨덴, 벨기에 사용자가 BTC, SOL, ETH, XRP 등 적격 암호화폐를 입금하면 12월 10일까지 3개월에 걸쳐 지급되는 8% APR을 얻을 수 있다고 밝혔습니다. 약관과 자격이 적용되며, 암호화폐는 가격 변동이 큽니다.",
      "ja": "OKXは、フランス、スペイン、イタリア、ポーランド、スウェーデン、ベルギーのユーザーがBTC、SOL、ETH、XRPなどの対象暗号資産を入金すると、12月10日まで、3か月にわたって支払われる8% APRを得られると述べました。規約と参加条件が適用されます。暗号資産は価格変動が大きいです。",
      "ru": "OKX сообщила, что пользователи во Франции, Испании, Италии, Польше, Швеции и Бельгии могут получить 8% годовых, выплачиваемых в течение трёх месяцев, внеся подходящие криптоактивы, такие как BTC, SOL, ETH, XRP и другие, до 10 декабря. Действуют условия и критерии участия; криптоактивы волатильны.",
      "fa": "OKX اعلام کرد کاربران فرانسه، اسپانیا، ایتالیا، لهستان، سوئد و بلژیک با واریز رمزارز واجد شرایط مانند BTC، SOL، ETH، XRP و موارد دیگر تا ۱۰ دسامبر می‌توانند ۸٪ APR بگیرند که طی سه ماه پرداخت می‌شود. شرایط و واجد بودن اعمال می‌شود؛ رمزارز نوسان قیمت دارد."
    }
  },
  {
    "id": "binance-2026-11-09-withdrawals-alpha-networks",
    "exchange": "binance",
    "date": "2026-11-09",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2119655363385659500",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "Binance re-enables Alpha withdrawals on BSC, ETH, Base and Arbitrum",
      "zh": "币安重新开放 Alpha 在 BSC、ETH、Base 与 Arbitrum 的提现",
      "fr": "Binance rétablit les retraits Alpha sur BSC, ETH, Base et Arbitrum",
      "pt": "Binance reativa saques de Alpha em BSC, ETH, Base e Arbitrum",
      "ko": "바이낸스, BSC·ETH·Base·Arbitrum에서 Alpha 출금 재개",
      "ja": "Binance、BSC・ETH・Base・ArbitrumでAlphaの出金を再開",
      "ru": "Binance снова открыла выводы Alpha в BSC, ETH, Base и Arbitrum",
      "fa": "بایننس برداشت Alpha را در BSC، ETH، Base و Arbitrum دوباره فعال کرد"
    },
    "summary": {
      "en": "In a 9 Nov withdrawal update, Binance said newly re-enabled networks for Alpha were BSC, ETH, Base, and Arbitrum. It also listed assets already enabled on ETH and SOL networks, plus HYPE and APT, and said further networks and assets would be restored in phases after security checks.",
      "zh": "在 11 月 9 日的提现更新中，币安称已为 Alpha 重新开放 BSC、ETH、Base 和 Arbitrum 网络提现，并列出已在 ETH 与 SOL 网络恢复的资产以及 HYPE 与 APT；更多网络与资产将在安全检查完成后分阶段恢复。",
      "fr": "Dans une mise à jour des retraits du 9 novembre, Binance a indiqué que les réseaux nouvellement rouverts pour Alpha étaient BSC, ETH, Base et Arbitrum. Binance a aussi énuméré des actifs déjà rouverts sur les réseaux ETH et SOL, ainsi que HYPE et APT, et a précisé que d’autres réseaux et actifs seraient rétablis par étapes après les contrôles de sécurité.",
      "pt": "Em uma atualização de saques de 9 de novembro, a Binance informou que as redes recém-reativadas para Alpha eram BSC, ETH, Base e Arbitrum. Também listou ativos já habilitados nas redes ETH e SOL, além de HYPE e APT, e disse que mais redes e ativos seriam restaurados em fases após as verificações de segurança.",
      "ko": "11월 9일 출금 업데이트에서 바이낸스는 Alpha에 새로 다시 연 네트워크가 BSC, ETH, Base, Arbitrum이라고 밝혔습니다. ETH와 SOL 네트워크에서 이미 열린 자산과 HYPE, APT도 나열했으며, 더 많은 네트워크와 자산은 보안 점검 뒤 단계적으로 복구된다고 했습니다.",
      "ja": "11月9日の出金更新で、BinanceはAlphaについて新たに再開したネットワークはBSC、ETH、Base、Arbitrumだと述べました。ETHとSOLのネットワークですでに有効な資産に加えHYPEとAPTも挙げ、さらに多くのネットワークと資産はセキュリティ確認のあと段階的に復旧するとしました。",
      "ru": "В обновлении о выводах от 9 ноября Binance сообщила, что для Alpha заново открыты сети BSC, ETH, Base и Arbitrum. Также перечислены активы, уже доступные в сетях ETH и SOL, плюс HYPE и APT; дальнейшие сети и активы восстановят поэтапно после проверок безопасности.",
      "fa": "در به‌روزرسانی برداشت ۹ نوامبر، بایننس اعلام کرد شبکه‌های تازه‌بازشده برای Alpha عبارت‌اند از BSC، ETH، Base و Arbitrum. همچنین دارایی‌هایی را که از قبل روی شبکه‌های ETH و SOL فعال بودند به‌علاوه HYPE و APT فهرست کرد و گفت شبکه‌ها و دارایی‌های بیشتر پس از بررسی‌های امنیتی مرحله‌ای بازیابی می‌شوند."
    }
  },
  {
    "id": "okx-2026-11-09-asset-protection",
    "exchange": "okx",
    "date": "2026-11-09",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2119749527489884284",
    "checkedAt": "2026-11-16",
    "title": {
      "en": "OKX outlines its custody and asset-protection controls",
      "zh": "OKX 说明其托管与资产保护机制",
      "fr": "OKX décrit sa conservation et ses contrôles de protection des actifs",
      "pt": "OKX descreve a custódia e os controles de proteção de ativos",
      "ko": "OKX, 수탁과 자산 보호 통제를 설명",
      "ja": "OKX、カストディと資産保護の管理を説明",
      "ru": "OKX описала кастоди и меры защиты активов",
      "fa": "OKX نگهداری و کنترل‌های حفاظت از دارایی را شرح داد"
    },
    "summary": {
      "en": "In the wake of major industry exploits, OKX said it was sharing how its custody model, controls over asset movements, threat detection, response capabilities, and OKX Shield help protect user assets.",
      "zh": "在业内发生多起重大攻击之后，OKX 表示将说明其托管模式、资产流动控制、威胁检测、应急能力以及 OKX Shield 如何保护用户资产。",
      "fr": "Après plusieurs exploits majeurs dans le secteur, OKX a indiqué qu’elle présentait comment son modèle de conservation, ses contrôles des mouvements d’actifs, la détection des menaces, ses capacités de réponse et OKX Shield aident à protéger les actifs des utilisateurs.",
      "pt": "Após grandes explorações no setor, a OKX informou que estava mostrando como seu modelo de custódia, os controles de movimentação de ativos, a detecção de ameaças, a capacidade de resposta e o OKX Shield ajudam a proteger os ativos dos usuários.",
      "ko": "업계의 대형 공격 이후 OKX는 수탁 모델, 자산 이동 통제, 위협 탐지, 대응 능력, OKX Shield가 사용자 자산을 어떻게 보호하는지 공유한다고 밝혔습니다.",
      "ja": "業界で大きな攻撃が起きたあと、OKXはカストディモデル、資産移動の管理、脅威検知、対応能力、OKX Shieldがユーザー資産の保護にどう役立つかを共有すると述べました。",
      "ru": "После крупных отраслевых взломов OKX сообщила, что рассказывает, как модель кастоди, контроль движения активов, обнаружение угроз, возможности реагирования и OKX Shield помогают защищать активы пользователей.",
      "fa": "پس از سوءاستفاده‌های بزرگ در صنعت، OKX اعلام کرد توضیح می‌دهد مدل نگهداری، کنترل جابه‌جایی دارایی، کشف تهدید، توان پاسخ و OKX Shield چگونه از دارایی کاربران محافظت می‌کنند."
    }
  },
  {
    "id": "binance-2026-11-08-withdrawals-hype-apt",
    "exchange": "binance",
    "date": "2026-11-08",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2119352231732580574",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance re-enables HYPE and APT withdrawals",
      "zh": "币安重新开放 HYPE 与 APT 提现",
      "fr": "Binance rétablit les retraits de HYPE et d’APT",
      "pt": "Binance reativa saques de HYPE e APT",
      "ko": "바이낸스, HYPE·APT 출금 재개",
      "ja": "Binance、HYPEとAPTの出金を再開",
      "ru": "Binance снова открыла выводы HYPE и APT",
      "fa": "بایننس برداشت HYPE و APT را دوباره فعال کرد"
    },
    "summary": {
      "en": "In a continued phased recovery after the late-October security incident, Binance said withdrawals were re-enabled for HYPE and APT. It also listed many ETH- and SOL-network assets already restored earlier in the week and said more networks and assets would reopen after security checks.",
      "zh": "在 10 月底安全事件后的分阶段恢复中，币安称已重新开放 HYPE 与 APT 提现，并列出本周早些时候已恢复的大量 ETH 与 SOL 网络资产；更多网络与资产将在安全检查完成后继续开放。",
      "fr": "Dans la poursuite du rétablissement par étapes après l’incident de sécurité de fin octobre, Binance a indiqué que les retraits de HYPE et d’APT étaient de nouveau ouverts. Binance a aussi énuméré de nombreux actifs des réseaux ETH et SOL déjà rétablis plus tôt dans la semaine, et a précisé que d’autres réseaux et actifs rouvriraient après les contrôles de sécurité.",
      "pt": "Na continuidade da recuperação em fases após o incidente de segurança do fim de outubro, a Binance informou que os saques de HYPE e APT foram reativados. Também listou muitos ativos das redes ETH e SOL já restaurados no início da semana e disse que mais redes e ativos reabririam após as verificações de segurança.",
      "ko": "10월 말 보안 사고 이후 단계적 복구가 이어지는 가운데, 바이낸스는 HYPE와 APT 출금을 다시 열었다고 밝혔습니다. 주 초에 이미 복구된 ETH·SOL 네트워크 자산도 다수 나열했으며, 더 많은 네트워크와 자산은 보안 점검 뒤에 다시 열린다고 했습니다.",
      "ja": "10月末のセキュリティ事案後の段階的な復旧の続きとして、BinanceはHYPEとAPTの出金を再び有効にしたと述べました。週の早い時点ですでに復旧していたETHおよびSOLネットワークの多くの資産も挙げ、さらに多くのネットワークと資産はセキュリティ確認のあと再開するとしました。",
      "ru": "В продолжение поэтапного восстановления после инцидента безопасности в конце октября Binance сообщила, что выводы HYPE и APT снова открыты. Также перечислены многие активы сетей ETH и SOL, восстановленные ранее на этой неделе; другие сети и активы откроют после проверок безопасности.",
      "fa": "در ادامه بازیابی مرحله‌ای پس از حادثه امنیتی اواخر اکتبر، بایننس اعلام کرد برداشت HYPE و APT دوباره باز شده است. همچنین بسیاری از دارایی‌های شبکه‌های ETH و SOL را که اوایل همین هفته بازیابی شده بودند فهرست کرد و گفت شبکه‌ها و دارایی‌های بیشتر پس از بررسی‌های امنیتی بازگشایی می‌شوند."
    }
  },
  {
    "id": "okx-2026-11-08-shield-dashboard",
    "exchange": "okx",
    "date": "2026-11-08",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2119339394247151725",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX Shield shows security controls with up to $500,000 protection",
      "zh": "OKX Shield 集中展示安全控制，最高 50 万美元保障",
      "fr": "OKX Shield affiche les contrôles, jusqu’à 500 000 $ de protection",
      "pt": "OKX Shield mostra controles com até US$ 500.000 de proteção",
      "ko": "OKX Shield, 보안 제어와 최대 $500,000 보호를 표시",
      "ja": "OKX Shield、セキュリティ制御と最大500,000ドルの保護を表示",
      "ru": "OKX Shield показывает защиту с покрытием до $500 000",
      "fa": "OKX Shield کنترل‌های امنیتی را با پوشش تا ۵۰۰٬۰۰۰ دلار نشان می‌دهد"
    },
    "summary": {
      "en": "OKX said OKX Shield puts security controls and protection status in one view, with up to $500,000 in added account protection against qualifying unauthorized account takeovers. Users can activate it at okx.com/shield. Terms and eligibility apply.",
      "zh": "OKX 表示 OKX Shield 将安全控制与保障状态集中展示，对符合条件的未授权账户接管提供最高 50 万美元额外账户保障，可在 okx.com/shield 开通。条款与资格适用。",
      "fr": "OKX a indiqué qu’OKX Shield rassemble les contrôles de sécurité et le statut de protection dans une seule vue, avec jusqu’à 500 000 $ de protection supplémentaire du compte contre les prises de contrôle non autorisées éligibles. L’activation se fait sur okx.com/shield. Conditions et éligibilité applicables.",
      "pt": "A OKX informou que o OKX Shield reúne controles de segurança e o status de proteção em uma única visão, com até US$ 500.000 de proteção adicional da conta contra tomadas de conta não autorizadas elegíveis. A ativação é em okx.com/shield. Termos e elegibilidade se aplicam.",
      "ko": "OKX는 OKX Shield가 보안 제어와 보호 상태를 한 화면에 모으며, 요건을 충족하는 무단 계정 탈취에 대해 최대 $500,000의 추가 계정 보호를 제공한다고 밝혔습니다. okx.com/shield에서 활성화할 수 있습니다. 약관과 자격이 적용됩니다.",
      "ja": "OKXは、OKX Shieldがセキュリティ制御と保護状況を一つの画面にまとめ、条件を満たす不正なアカウント乗っ取りに対して最大500,000ドルの追加アカウント保護を提供すると述べました。okx.com/shieldで有効にできます。規約と参加条件が適用されます。",
      "ru": "OKX сообщила, что OKX Shield собирает средства безопасности и статус защиты в одном окне и даёт до $500 000 дополнительной защиты счёта от подходящих случаев несанкционированного захвата аккаунта. Включить можно на okx.com/shield. Действуют условия и критерии участия.",
      "fa": "OKX اعلام کرد OKX Shield کنترل‌های امنیتی و وضعیت پوشش را در یک نما جمع می‌کند و در برابر تصاحب غیرمجاز واجد شرایط حساب، تا ۵۰۰٬۰۰۰ دلار حفاظت اضافه حساب می‌دهد. فعال‌سازی در okx.com/shield است. شرایط و واجد بودن اعمال می‌شود."
    }
  },
  {
    "id": "backpack-2026-11-07-deposit-mystery-box",
    "exchange": "backpack",
    "date": "2026-11-07",
    "category": "promotion",
    "sourceUrl": "https://x.com/Backpack/status/2119003520691314744",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Backpack offers USD yield plus Deposit Mystery Boxes",
      "zh": "Backpack 推出美元收益与入金盲盒活动",
      "fr": "Backpack propose un rendement en USD et des Deposit Mystery Boxes",
      "pt": "Backpack oferece rendimento em USD e Deposit Mystery Boxes",
      "ko": "Backpack, 달러 수익과 입금 미스터리 박스 제공",
      "ja": "Backpack、米ドル利回りと入金ミステリーボックスを提供",
      "ru": "Backpack предлагает доходность в USD и Deposit Mystery Boxes",
      "fa": "Backpack بازده دلار و جعبه‌های مرموز واریز ارائه می‌دهد"
    },
    "summary": {
      "en": "Backpack said USD balances can earn up to 6.91% APY while still serving as trading collateral. Users who opt in and deposit by 2026-11-08, and keep funds on Backpack through 2026-11-22, can unlock up to 12 Deposit Mystery Boxes, each containing a real US stock. An earlier campaign post listed a lower illustrative APY of 3.64%. Terms and regional eligibility may apply.",
      "zh": "Backpack 表示，美元余额最高可赚约 6.91% 年化收益，同时仍可作为交易抵押品。用户在 2026-11-08 前选择加入并存入资金，并在 Backpack 上保留至 2026-11-22，最多可解锁 12 个入金盲盒，每个含真实美股。更早的活动帖曾给出约 3.64% 的示例年化。条款与地区资格可能适用。",
      "fr": "Backpack a indiqué que les soldes en USD peuvent rapporter jusqu’à 6,91 % d’APY tout en servant encore de collatéral de trading. Les utilisateurs qui adhèrent et déposent au plus tard le 8 novembre 2026, et conservent les fonds sur Backpack jusqu’au 22 novembre 2026, peuvent débloquer jusqu’à 12 Deposit Mystery Boxes, chacune contenant une action américaine réelle. Une publication antérieure de la campagne indiquait un APY illustratif plus bas, de 3,64 %. Des conditions et une éligibilité régionale peuvent s’appliquer.",
      "pt": "A Backpack informou que saldos em USD podem render até 6,91% de APY e continuar servindo como garantia de negociação. Usuários que aderirem e depositarem até 8 de novembro de 2026, e mantiverem os fundos na Backpack até 22 de novembro de 2026, podem desbloquear até 12 Deposit Mystery Boxes, cada uma com uma ação real dos EUA. Uma publicação anterior da campanha indicou um APY ilustrativo menor, de 3,64%. Termos e elegibilidade regional podem se aplicar.",
      "ko": "Backpack은 달러 잔액이 거래 담보로 남으면서 최대 6.91% APY를 얻을 수 있다고 밝혔습니다. 2026-11-08까지 참여를 선택하고 입금한 뒤 2026-11-22까지 자금을 Backpack에 두면, 각각 실제 미국 주식이 든 입금 미스터리 박스를 최대 12개 열 수 있습니다. 더 이른 캠페인 게시물에는 더 낮은 예시 APY인 3.64%가 적혀 있었습니다. 약관과 지역 자격이 적용될 수 있습니다.",
      "ja": "Backpackは、米ドル残高が取引の担保のまま最大6.91%のAPYを得られると述べました。2026-11-08までに参加を選んで入金し、2026-11-22まで資金をBackpackに置いた利用者は、それぞれ実物の米国株が入った入金ミステリーボックスを最大12個解除できます。より早いキャンペーン投稿では、より低い例示APYとして3.64%が示されていました。規約と地域の参加条件が適用される場合があります。",
      "ru": "Backpack сообщила, что остатки в USD могут приносить до 6,91% годовых и при этом оставаться торговым обеспечением. Пользователи, которые подключатся и внесут средства не позднее 8 ноября 2026 года и сохранят их на Backpack по 22 ноября 2026 года, могут открыть до 12 Deposit Mystery Boxes; в каждой — реальная акция США. В более раннем посте кампании был указан более низкий иллюстративный APY 3,64%. Могут действовать условия и региональные ограничения.",
      "fa": "Backpack اعلام کرد موجودی دلار می‌تواند تا ۶٫۹۱٪ بازده سالانه داشته باشد و همچنان وثیقه معامله بماند. کاربرانی که تا ۸ نوامبر ۲۰۲۶ بپیوندند و واریز کنند و وجوه را تا ۲۲ نوامبر ۲۰۲۶ در Backpack نگه دارند، می‌توانند تا ۱۲ جعبه مرموز واریز باز کنند که هر کدام یک سهم واقعی آمریکا دارد. پست پیشین کمپین بازده سالانه نمونه پایین‌تری برابر ۳٫۶۴٪ را ذکر کرده بود. شرایط و واجد بودن منطقه‌ای ممکن است اعمال شود."
    }
  },
  {
    "id": "binance-2026-11-05-signalplus-api-keys",
    "exchange": "binance",
    "date": "2026-11-05",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2118295116716589383",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance removes API keys linked to SignalPlus as a precaution",
      "zh": "币安预防性移除与 SignalPlus 关联的 API 密钥",
      "fr": "Binance retire par précaution les clés API liées à SignalPlus",
      "pt": "Binance remove por precaução chaves de API ligadas à SignalPlus",
      "ko": "바이낸스, SignalPlus 연결 API 키를 예방 차원에서 제거",
      "ja": "Binance、予防措置としてSignalPlus連携のAPIキーを削除",
      "ru": "Binance на всякий случай удалила API-ключи, связанные с SignalPlus",
      "fa": "بایننس کلیدهای API مرتبط با SignalPlus را احتیاطاً حذف کرد"
    },
    "summary": {
      "en": "After a potential security issue reported by third-party platform SignalPlus, Binance said it proactively removed all API keys linked to SignalPlus. Binance said its own systems were unaffected and user funds remained safe. Users who used SignalPlus were told to review positions and open orders in Binance directly, wait for SignalPlus to confirm resolution before rebinding keys, and enable IP whitelisting.",
      "zh": "在第三方平台 SignalPlus 报告潜在安全问题后，币安称已预防性移除所有与 SignalPlus 关联的 API 密钥，并表示自身系统未受影响、用户资金安全。曾使用 SignalPlus 的用户应直接在币安查看仓位与挂单，待 SignalPlus 确认解决后再重新绑定密钥，并启用 IP 白名单。",
      "fr": "Après un problème de sécurité potentiel signalé par la plateforme tierce SignalPlus, Binance a indiqué avoir retiré de façon proactive toutes les clés API liées à SignalPlus. Binance a précisé que ses propres systèmes n’étaient pas affectés et que les fonds des utilisateurs restaient en sécurité. Les utilisateurs de SignalPlus ont été invités à vérifier directement sur Binance leurs positions et ordres ouverts, à attendre la confirmation de résolution par SignalPlus avant de relier de nouvelles clés, et à activer la liste blanche d’adresses IP.",
      "pt": "Após um possível problema de segurança informado pela plataforma de terceiros SignalPlus, a Binance disse que removeu de forma proativa todas as chaves de API ligadas à SignalPlus. A Binance afirmou que seus próprios sistemas não foram afetados e que os fundos dos usuários permaneceram seguros. Usuários da SignalPlus foram orientados a revisar posições e ordens em aberto diretamente na Binance, aguardar a SignalPlus confirmar a resolução antes de vincular novas chaves e ativar a lista de IPs permitidos.",
      "ko": "제3자 플랫폼 SignalPlus가 잠재적 보안 문제를 보고한 뒤, 바이낸스는 SignalPlus와 연결된 모든 API 키를 선제적으로 제거했다고 밝혔습니다. 바이낸스는 자체 시스템은 영향받지 않았고 사용자 자금은 안전하다고 했습니다. SignalPlus를 사용한 이용자는 바이낸스에서 포지션과 미체결 주문을 직접 확인하고, SignalPlus가 해결을 확인한 뒤에 키를 다시 연결하며, IP 화이트리스트를 사용하라는 안내를 받았습니다.",
      "ja": "第三者プラットフォームSignalPlusが潜在的なセキュリティ問題を報告したあと、BinanceはSignalPlusに紐づくすべてのAPIキーを予防的に削除したと述べました。Binanceは自社システムは影響を受けておらず、ユーザー資金は安全だとしました。SignalPlusを使っていたユーザーには、Binance上でポジションと未約定注文を直接確認すること、SignalPlusが解決を確認してからキーを再紐付けすること、IPホワイトリストを有効にすることを案内しました。",
      "ru": "После сообщения сторонней платформы SignalPlus о возможной проблеме безопасности Binance заявила, что превентивно удалила все API-ключи, связанные с SignalPlus. Binance сообщила, что её собственные системы не затронуты и средства пользователей в безопасности. Пользователям SignalPlus рекомендовано проверить позиции и открытые ордера непосредственно в Binance, дождаться подтверждения решения от SignalPlus перед повторной привязкой ключей и включить белый список IP.",
      "fa": "پس از گزارش مشکل امنیتی احتمالی توسط پلتفرم ثالث SignalPlus، بایننس اعلام کرد همه کلیدهای API مرتبط با SignalPlus را پیشگیرانه حذف کرده است. بایننس گفت سیستم‌های خودش تحت تأثیر نبوده و وجوه کاربران امن مانده است. به کاربرانی که از SignalPlus استفاده می‌کردند گفته شد موقعیت‌ها و سفارش‌های باز را مستقیماً در بایننس بررسی کنند، تا تأیید رفع مشکل توسط SignalPlus برای اتصال دوباره کلیدها صبر کنند و فهرست سفید IP را فعال کنند."
    }
  },
  {
    "id": "binance-2026-11-04-recovery-98-percent",
    "exchange": "binance",
    "date": "2026-11-04",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2118001921252347938",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance says 98% of stolen assets are covered and expands PoR",
      "zh": "币安称已覆盖约 98% 被盗资产并扩大储备证明",
      "fr": "Binance indique que 98 % des actifs volés sont couverts et élargit la PoR",
      "pt": "Binance diz que 98% dos ativos roubados estão cobertos e amplia a PoR",
      "ko": "바이낸스, 도난 자산의 98%를 보전하고 준비금 증명을 확대",
      "ja": "Binance、盗難資産の98%を補償しPoRを拡大",
      "ru": "Binance сообщила о покрытии 98% похищенных активов и расширила PoR",
      "fa": "بایننس می‌گوید ۹۸٪ دارایی‌های سرقت‌شده پوشش داده شده و اثبات ذخایر را گسترش داد"
    },
    "summary": {
      "en": "In Recovery Update #7, Binance reported that about 98% of stolen assets from the security incident were covered, and published a new and expanded Proof of Reserves snapshot for users to verify.",
      "zh": "在恢复更新第 7 期中，币安称安全事件中约 98% 被盗资产已获覆盖，并发布新的、范围扩大的储备证明快照供用户核验。",
      "fr": "Dans la mise à jour de rétablissement n° 7, Binance a indiqué qu’environ 98 % des actifs volés lors de l’incident de sécurité étaient couverts, et a publié un nouvel instantané élargi de preuve de réserves que les utilisateurs peuvent vérifier.",
      "pt": "Na Atualização de Recuperação nº 7, a Binance informou que cerca de 98% dos ativos roubados no incidente de segurança estavam cobertos e publicou um novo snapshot ampliado de Prova de Reservas para os usuários verificarem.",
      "ko": "복구 업데이트 7호에서 바이낸스는 보안 사고로 도난당한 자산의 약 98%가 보전되었다고 밝혔고, 사용자가 확인할 수 있도록 새롭고 범위가 확대된 준비금 증명 스냅샷을 공개했습니다.",
      "ja": "復旧アップデート第7号で、Binanceはセキュリティ事案で盗まれた資産の約98%がカバーされたと報告し、ユーザーが検証できる新しい拡大版のProof of Reservesスナップショットを公開しました。",
      "ru": "В обновлении о восстановлении № 7 Binance сообщила, что покрыто около 98% активов, похищенных в ходе инцидента безопасности, и опубликовала новый расширенный снимок Proof of Reserves для проверки пользователями.",
      "fa": "در به‌روزرسانی بازیابی شماره ۷، بایننس گزارش داد حدود ۹۸٪ دارایی‌های سرقت‌شده در حادثه امنیتی پوشش داده شده و یک تصویر جدید و گسترده‌تر از اثبات ذخایر را برای بررسی کاربران منتشر کرده است."
    }
  },
  {
    "id": "okx-2026-11-04-simple-options",
    "exchange": "okx",
    "date": "2026-11-04",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2117927339988296026",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX launches Simple Options on tokenized stocks",
      "zh": "OKX 上线代币化股票简易期权",
      "fr": "OKX lance Simple Options sur actions tokenisées",
      "pt": "OKX lança Simple Options em ações tokenizadas",
      "ko": "OKX, 토큰화 주식 간이 옵션 출시",
      "ja": "OKX、トークン化株式のSimple Optionsを開始",
      "ru": "OKX запустила Simple Options на токенизированные акции",
      "fa": "OKX گزینه‌های ساده روی سهام توکنیزه‌شده را راه‌اندازی کرد"
    },
    "summary": {
      "en": "OKX introduced Simple Options on tokenized stocks with four strategies, starting from exposure to one tokenized share, and shows premium, breakeven, and potential outcomes before trading. Availability is limited to eligible jurisdictions (excluding USA and EEA per OKX follow-up). Capital is at risk.",
      "zh": "OKX 推出代币化股票简易期权，提供四种策略，起投可低至一张代币化股票的敞口，下单前可查看权利金、盈亏平衡与潜在结果。仅限符合条件的司法辖区（官方后续说明不含美国与欧洲经济区）。本金面临风险。",
      "fr": "OKX a présenté Simple Options sur actions tokenisées, avec quatre stratégies, à partir d’une exposition équivalente à une action tokenisée, et affiche la prime, le seuil de rentabilité et les résultats potentiels avant la transaction. La disponibilité est limitée aux juridictions éligibles (hors États-Unis et EEE, selon un complément d’OKX). Le capital est exposé au risque.",
      "pt": "A OKX apresentou Simple Options em ações tokenizadas, com quatro estratégias, a partir da exposição a uma ação tokenizada, e mostra prêmio, ponto de equilíbrio e resultados potenciais antes da operação. A disponibilidade limita-se a jurisdições elegíveis (excluindo EUA e EEE, segundo complemento da OKX). O capital está em risco.",
      "ko": "OKX는 토큰화 주식에 대한 Simple Options를 네 가지 전략으로 도입했으며, 토큰화 주식 1주 노출부터 시작할 수 있고 거래 전에 프리미엄, 손익분기, 잠재 결과를 보여 줍니다. 이용은 적격 관할권으로 제한됩니다(OKX 후속 설명에 따르면 미국과 유럽경제구역 제외). 원금 손실 위험이 있습니다.",
      "ja": "OKXはトークン化株式のSimple Optionsを4つの戦略で導入し、トークン化株式1株分のエクスポージャーから始められ、取引前にプレミアム、損益分岐、想定結果を表示します。利用は対象となる法域に限られます（OKXの続報では米国とEEAを除く）。元本はリスクにさらされます。",
      "ru": "OKX представила Simple Options на токенизированные акции с четырьмя стратегиями, начиная с экспозиции в размере одной токенизированной акции, и до сделки показывает премию, безубыточность и возможные результаты. Доступ ограничен подходящими юрисдикциями (по последующему уточнению OKX — без США и ЕЭЗ). Капитал под риском.",
      "fa": "OKX گزینه‌های ساده (Simple Options) روی سهام توکنیزه‌شده را با چهار راهبرد معرفی کرد؛ شروع از معرض یک سهم توکنیزه‌شده است و پیش از معامله حق بیمه، نقطه سر‌به‌سر و نتایج احتمالی را نشان می‌دهد. دسترسی به حوزه‌های قضایی واجد شرایط محدود است (طبق توضیح بعدی OKX، بدون آمریکا و منطقه اقتصادی اروپا). سرمایه در معرض ریسک است."
    }
  },
  {
    "id": "okx-2026-11-04-tradfi-copy-trading",
    "exchange": "okx",
    "date": "2026-11-04",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2117851837768282456",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX adds TradFi copy trading for equity, ETF, and commodity perps",
      "zh": "OKX 推出传统金融跟单：股票、ETF 与商品永续",
      "fr": "OKX ajoute le copy trading TradFi sur perpétuels actions, ETF et matières premières",
      "pt": "OKX adiciona copy trading TradFi em perpétuos de ações, ETF e commodities",
      "ko": "OKX, 주식·ETF·원자재 무기한의 TradFi 카피 트레이딩 추가",
      "ja": "OKX、株式・ETF・コモディティ無期限のTradFiコピートレードを追加",
      "ru": "OKX добавила копирование TradFi по бессрочным акциям, ETF и сырью",
      "fa": "OKX کپی‌تریدینگ TradFi برای پرپچوال سهام، ETF و کالا را اضافه کرد"
    },
    "summary": {
      "en": "OKX said users can follow TradFi traders and copy strategies across 40+ equity, ETF, and commodity perpetual markets. Copy trading does not guarantee profits; past results are not indicative of future performance.",
      "zh": "OKX 表示用户可跟随传统金融交易者，在 40 多个股票、ETF 与商品永续市场复制策略。跟单不保证盈利，过往表现不代表未来结果。",
      "fr": "OKX a indiqué que les utilisateurs peuvent suivre des traders TradFi et copier des stratégies sur plus de 40 marchés perpétuels d’actions, d’ETF et de matières premières. Le copy trading ne garantit pas de profits ; les résultats passés ne préjugent pas des performances futures.",
      "pt": "A OKX informou que usuários podem seguir traders TradFi e copiar estratégias em mais de 40 mercados perpétuos de ações, ETF e commodities. O copy trading não garante lucros; resultados passados não indicam desempenho futuro.",
      "ko": "OKX는 사용자가 TradFi 트레이더를 팔로우하고 40개 이상의 주식, ETF, 원자재 무기한 시장에서 전략을 복사할 수 있다고 밝혔습니다. 카피 트레이딩은 수익을 보장하지 않으며, 과거 성과가 미래 결과를 나타내지 않습니다.",
      "ja": "OKXは、ユーザーがTradFiトレーダーをフォローし、40以上の株式、ETF、コモディティの無期限市場で戦略をコピーできると述べました。コピートレードは利益を保証せず、過去の結果は将来の成績を示すものではありません。",
      "ru": "OKX сообщила, что пользователи могут следовать за трейдерами TradFi и копировать стратегии на более чем 40 бессрочных рынках акций, ETF и сырьевых товаров. Копирование сделок не гарантирует прибыль; прошлые результаты не указывают на будущие.",
      "fa": "OKX اعلام کرد کاربران می‌توانند معامله‌گران TradFi را دنبال کنند و راهبردها را در بیش از ۴۰ بازار پرپچوال سهام، ETF و کالا کپی کنند. کپی‌تریدینگ سود را تضمین نمی‌کند؛ نتایج گذشته نشان‌دهنده عملکرد آینده نیست."
    }
  },
  {
    "id": "binance-2026-11-03-initial-findings",
    "exchange": "binance",
    "date": "2026-11-03",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2117626126214504729",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance publishes initial findings on the 29 October security incident",
      "zh": "币安发布 10 月 29 日安全事件初步调查结果",
      "fr": "Binance publie les premiers constats sur l’incident du 29 octobre",
      "pt": "Binance publica conclusões iniciais sobre o incidente de 29 de outubro",
      "ko": "바이낸스, 10월 29일 보안 사고 초기 조사 결과 공개",
      "ja": "Binance、10月29日のセキュリティ事案の初期調査結果を公開",
      "ru": "Binance опубликовала предварительные выводы по инциденту 29 октября",
      "fa": "بایننس یافته‌های اولیه حادثه امنیتی ۲۹ اکتبر را منتشر کرد"
    },
    "summary": {
      "en": "Binance published an article titled “29 October Binance Security Incident: Initial Findings and Response Update,” outlining early findings and its response after the incident.",
      "zh": "币安发布题为「29 October Binance Security Incident: Initial Findings and Response Update」的文章，说明事件初步调查结果与应对措施。",
      "fr": "Binance a publié un article intitulé « 29 October Binance Security Incident: Initial Findings and Response Update », qui présente les premiers constats et la réponse après l’incident.",
      "pt": "A Binance publicou um artigo intitulado “29 October Binance Security Incident: Initial Findings and Response Update”, com as conclusões iniciais e a resposta após o incidente.",
      "ko": "바이낸스가 “29 October Binance Security Incident: Initial Findings and Response Update”라는 글을 공개해, 사고 이후의 초기 조사 결과와 대응을 설명했습니다.",
      "ja": "Binanceは「29 October Binance Security Incident: Initial Findings and Response Update」と題した記事を公開し、事案後の初期調査結果と対応を示しました。",
      "ru": "Binance опубликовала статью «29 October Binance Security Incident: Initial Findings and Response Update» с предварительными выводами и описанием мер после инцидента.",
      "fa": "بایننس مقاله‌ای با عنوان «29 October Binance Security Incident: Initial Findings and Response Update» منتشر کرد که یافته‌های اولیه و پاسخ پس از حادثه را شرح می‌دهد."
    }
  },
  {
    "id": "okx-2026-11-03-usdt-usdc-europe-bonus",
    "exchange": "okx",
    "date": "2026-11-03",
    "category": "promotion",
    "sourceUrl": "https://x.com/okx/status/2117504559190876504",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX Europe offers 8% bonus for USDT-to-USDC conversion",
      "zh": "OKX 欧洲推出 USDT 兑换 USDC 的 8% 奖励",
      "fr": "OKX Europe offre un bonus de 8 % pour convertir des USDT en USDC",
      "pt": "OKX Europa oferece bônus de 8% na conversão de USDT para USDC",
      "ko": "OKX 유럽, USDT를 USDC로 전환 시 8% 보너스",
      "ja": "OKX欧州、USDTからUSDCへの交換で8%ボーナス",
      "ru": "OKX Europe предлагает бонус 8% за конвертацию USDT в USDC",
      "fa": "OKX اروپا برای تبدیل USDT به USDC پاداش ۸٪ می‌دهد"
    },
    "summary": {
      "en": "OKX said eligible Europe users can transfer USDT to OKX, convert to USDC at 1:1, and receive an 8% bonus up to €3,500 amid Europe’s changing stablecoin landscape. Campaign terms and regional eligibility apply; crypto is volatile.",
      "zh": "OKX 表示，符合条件的欧洲用户可将 USDT 转入 OKX，按 1:1 兑换为 USDC，并获得最高 3,500 欧元的 8% 奖励，以应对欧洲稳定币环境变化。活动条款与地区资格适用；加密资产价格波动大。",
      "fr": "OKX a indiqué que les utilisateurs éligibles en Europe peuvent transférer des USDT vers OKX, les convertir en USDC au taux de 1:1 et recevoir un bonus de 8 % jusqu’à 3 500 €, dans un contexte de changement du paysage des stablecoins en Europe. Les conditions de la campagne et l’éligibilité régionale s’appliquent ; les cryptomonnaies sont volatiles.",
      "pt": "A OKX informou que usuários elegíveis na Europa podem transferir USDT para a OKX, converter em USDC a 1:1 e receber um bônus de 8% de até € 3.500, em meio às mudanças no cenário de stablecoins na Europa. Termos da campanha e elegibilidade regional se aplicam; criptoativos têm preço volátil.",
      "ko": "OKX는 적격 유럽 사용자가 USDT를 OKX로 옮기고 1:1로 USDC로 전환하면, 유럽 스테이블코인 환경 변화에 따라 최대 €3,500의 8% 보너스를 받을 수 있다고 밝혔습니다. 캠페인 약관과 지역 자격이 적용되며, 암호화폐는 가격 변동이 큽니다.",
      "ja": "OKXは、対象となる欧州のユーザーがUSDTをOKXに移し、1:1でUSDCに交換すると、欧州のステーブルコイン環境の変化に伴い最大3,500ユーロの8%ボーナスを受け取れると述べました。キャンペーン規約と地域の参加条件が適用されます。暗号資産は価格変動が大きいです。",
      "ru": "OKX сообщила, что подходящие пользователи в Европе могут перевести USDT на OKX, конвертировать в USDC по курсу 1:1 и получить бонус 8% до €3 500 на фоне изменений рынка стейблкоинов в Европе. Действуют условия акции и региональные ограничения; криптоактивы волатильны.",
      "fa": "OKX اعلام کرد کاربران واجد شرایط در اروپا می‌توانند USDT را به OKX منتقل کنند، آن را ۱:۱ به USDC تبدیل کنند و در میان تغییر فضای استیبل‌کوین اروپا تا ۳٬۵۰۰ یورو پاداش ۸٪ بگیرند. شرایط کمپین و واجد بودن منطقه‌ای اعمال می‌شود؛ رمزارز نوسان قیمت دارد."
    }
  },
  {
    "id": "binance-2026-11-02-fiat-withdrawals",
    "exchange": "binance",
    "date": "2026-11-02",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2117164969582330063",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance restores more fiat withdrawals including USD",
      "zh": "币安恢复更多法币提现（含美元）",
      "fr": "Binance rétablit d’autres retraits en fiat, dont l’USD",
      "pt": "Binance restaura mais saques fiduciários, inclusive USD",
      "ko": "바이낸스, 달러를 포함한 추가 법정화폐 출금 복구",
      "ja": "Binance、米ドルを含む法定通貨の出金をさらに再開",
      "ru": "Binance восстановила ещё больше фиатных выводов, включая USD",
      "fa": "بایننس برداشت‌های فیات بیشتری از جمله دلار را بازگرداند"
    },
    "summary": {
      "en": "Binance said fiat withdrawals were newly available for USD, AED, VND, PHP, and IDR, in addition to currencies already restored such as JPY, EUR, BRL, and others, with further updates to follow on official channels.",
      "zh": "币安称新开放美元（USD）、阿联酋迪拉姆（AED）、越南盾（VND）、菲律宾比索（PHP）与印尼盾（IDR）等法币提现，并已恢复日元、欧元、巴西雷亚尔等币种；后续更新将通过官方渠道发布。",
      "fr": "Binance a indiqué que les retraits en monnaie fiduciaire étaient de nouveau disponibles pour l’USD, l’AED, le VND, le PHP et l’IDR, en plus de devises déjà rétablies telles que le JPY, l’EUR, le BRL et d’autres. D’autres mises à jour suivront sur les canaux officiels.",
      "pt": "A Binance informou que saques fiduciários voltaram a ficar disponíveis para USD, AED, VND, PHP e IDR, além de moedas já restauradas como JPY, EUR, BRL e outras. Novas atualizações serão publicadas nos canais oficiais.",
      "ko": "바이낸스는 USD, AED, VND, PHP, IDR의 법정화폐 출금을 새로 열었다고 밝혔습니다. JPY, EUR, BRL 등 이미 복구된 통화도 있으며, 이후 업데이트는 공식 채널에서 이어집니다.",
      "ja": "Binanceは、すでに再開していたJPY、EUR、BRLなどに加え、USD、AED、VND、PHP、IDRの法定通貨出金を新たに利用できると述べました。続報は公式チャネルで発表されます。",
      "ru": "Binance сообщила, что выводы фиата вновь доступны для USD, AED, VND, PHP и IDR, в дополнение к уже восстановленным валютам, таким как JPY, EUR, BRL и другим. Дальнейшие обновления появятся в официальных каналах.",
      "fa": "بایننس اعلام کرد برداشت فیات برای USD، AED، VND، PHP و IDR تازه در دسترس است، علاوه بر ارزهایی که پیش‌تر بازگردانده شده‌اند مانند JPY، EUR، BRL و سایر موارد. به‌روزرسانی‌های بعدی در کانال‌های رسمی منتشر می‌شود."
    }
  },
  {
    "id": "binance-2026-11-02-vip-level-protection",
    "exchange": "binance",
    "date": "2026-11-02",
    "category": "product",
    "sourceUrl": "https://x.com/binance/status/2117227212516835337",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "Binance protects eligible VIP levels for 30 days",
      "zh": "币安为符合条件的 VIP 等级提供 30 天保护",
      "fr": "Binance protège les niveaux VIP éligibles pendant 30 jours",
      "pt": "Binance protege níveis VIP elegíveis por 30 dias",
      "ko": "바이낸스, 적격 VIP 등급을 30일간 보호",
      "ja": "Binance、対象VIPレベルを30日間保護",
      "ru": "Binance защищает подходящие уровни VIP на 30 дней",
      "fa": "بایننس سطح VIP واجد شرایط را ۳۰ روز محافظت می‌کند"
    },
    "summary": {
      "en": "Under Binance’s VIP Level Protection Program, eligible VIP 1–9 users receive 30 days of level protection from 2026-11-03 to 2026-12-02, enrolled automatically. The protected level is the highest VIP level reached between 2026-10-21 and 2026-10-30, and will not fall below that floor during the window.",
      "zh": "根据币安 VIP 等级保护计划，符合条件的 VIP 1–9 用户在 2026-11-03 至 2026-12-02 获得 30 天等级保护，自动纳入。保护等级为 2026-10-21 至 2026-10-30 期间达到的最高 VIP 等级，保护期内不会低于该底线。",
      "fr": "Dans le cadre du programme de protection des niveaux VIP de Binance, les utilisateurs éligibles VIP 1 à 9 bénéficient de 30 jours de protection du niveau, du 3 novembre 2026 au 2 décembre 2026, avec inscription automatique. Le niveau protégé est le plus haut niveau VIP atteint entre le 21 octobre 2026 et le 30 octobre 2026, et ne descendra pas sous ce plancher pendant la période.",
      "pt": "No Programa de Proteção de Nível VIP da Binance, usuários elegíveis de VIP 1 a 9 recebem 30 dias de proteção de nível, de 3 de novembro de 2026 a 2 de dezembro de 2026, com inscrição automática. O nível protegido é o VIP mais alto alcançado entre 21 de outubro de 2026 e 30 de outubro de 2026 e não cairá abaixo desse piso durante o período.",
      "ko": "바이낸스 VIP 등급 보호 프로그램에 따라, 적격 VIP 1–9 사용자는 2026-11-03부터 2026-12-02까지 30일간 등급 보호를 받으며 자동으로 포함됩니다. 보호 등급은 2026-10-21부터 2026-10-30 사이에 도달한 최고 VIP 등급이며, 해당 기간에는 그 하한 아래로 내려가지 않습니다.",
      "ja": "BinanceのVIPレベル保護プログラムでは、対象のVIP 1–9ユーザーが2026-11-03から2026-12-02まで30日間のレベル保護を受け、自動的に登録されます。保護されるレベルは2026-10-21から2026-10-30の間に到達した最高VIPレベルで、期間中はその下限を下回りません。",
      "ru": "По программе защиты уровней VIP Binance подходящие пользователи VIP 1–9 получают 30 дней защиты уровня с 3 ноября 2026 по 2 декабря 2026 и подключаются автоматически. Защищённый уровень — самый высокий VIP, достигнутый с 21 октября 2026 по 30 октября 2026, и в этот период он не опустится ниже этого порога.",
      "fa": "بر اساس برنامه حفاظت سطح VIP بایننس، کاربران واجد شرایط VIP ۱ تا ۹ از ۳ نوامبر ۲۰۲۶ تا ۲ دسامبر ۲۰۲۶ به مدت ۳۰ روز حفاظت سطح می‌گیرند و به‌طور خودکار ثبت می‌شوند. سطح محافظت‌شده بالاترین سطح VIP است که بین ۲۱ اکتبر ۲۰۲۶ و ۳۰ اکتبر ۲۰۲۶ به آن رسیده‌اند و در این بازه از آن کف پایین‌تر نمی‌رود."
    }
  },
  {
    "id": "okx-2026-11-02-card-us-live",
    "exchange": "okx",
    "date": "2026-11-02",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2117307784287150512",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX Card is live in the United States",
      "zh": "OKX Card 已在美国上线",
      "fr": "L’OKX Card est disponible aux États-Unis",
      "pt": "OKX Card está disponível nos Estados Unidos",
      "ko": "OKX Card, 미국에서 이용 가능",
      "ja": "OKX Cardが米国で利用可能に",
      "ru": "OKX Card доступна в США",
      "fa": "OKX Card در ایالات متحده فعال است"
    },
    "summary": {
      "en": "OKX announced that the OKX Card is live in the US. Eligible users can earn 2% cashback on eligible USDG purchases, with rates reaching 10% at the highest tier, with no FX fees and spending backed by stablecoins. Regional and product terms apply.",
      "zh": "OKX 宣布 OKX Card 已在美国上线。符合条件的用户在合资格的 USDG 消费上可获 2% 返现，最高档可达 10%，无外汇手续费，消费由稳定币支持。地区与产品条款适用。",
      "fr": "OKX a annoncé que l’OKX Card est disponible aux États-Unis. Les utilisateurs éligibles peuvent obtenir 2 % de cashback sur les achats éligibles en USDG, avec des taux allant jusqu’à 10 % au palier le plus élevé, sans frais de change, et des dépenses adossées à des stablecoins. Conditions régionales et du produit applicables.",
      "pt": "A OKX anunciou que o OKX Card está ativo nos EUA. Usuários elegíveis podem receber 2% de cashback em compras elegíveis em USDG, com taxas de até 10% no nível mais alto, sem taxas de câmbio e gastos lastreados em stablecoins. Termos regionais e do produto se aplicam.",
      "ko": "OKX는 OKX Card가 미국에서 출시되었다고 발표했습니다. 적격 사용자는 적격 USDG 결제에서 2% 캐시백을 받을 수 있고, 최고 등급은 10%에 달하며, 환전 수수료가 없고 지출은 스테이블코인으로 뒷받침됩니다. 지역 및 상품 약관이 적용됩니다.",
      "ja": "OKXはOKX Cardが米国で利用可能になったと発表しました。対象ユーザーは対象のUSDG決済で2%のキャッシュバックを受け取れ、最上位では10%に達します。為替手数料はなく、支出はステーブルコインに裏付けられます。地域および商品の規約が適用されます。",
      "ru": "OKX объявила, что OKX Card доступна в США. Подходящие пользователи могут получать 2% кэшбэка за подходящие покупки в USDG, до 10% на высшем уровне, без комиссий за конвертацию валюты; расходы обеспечены стейблкоинами. Действуют региональные и продуктовые условия.",
      "fa": "OKX اعلام کرد OKX Card در آمریکا فعال شده است. کاربران واجد شرایط می‌توانند برای خریدهای واجد شرایط با USDG ۲٪ بازگشت وجه بگیرند و در بالاترین سطح این نرخ به ۱۰٪ می‌رسد؛ کارمزد تبدیل ارز ندارد و خرج با استیبل‌کوین پشتیبانی می‌شود. شرایط منطقه و محصول اعمال می‌شود."
    }
  },
  {
    "id": "okx-2026-11-02-por-49",
    "exchange": "okx",
    "date": "2026-11-02",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2117278084759994419",
    "checkedAt": "2026-11-09",
    "title": {
      "en": "OKX publishes its 49th Proof of Reserves report",
      "zh": "OKX 发布第 49 期储备证明报告",
      "fr": "OKX publie son 49e rapport de preuve de réserves",
      "pt": "OKX publica o 49º relatório de Prova de Reservas",
      "ko": "OKX, 49번째 준비금 증명 보고서 공개",
      "ja": "OKXが第49回Proof of Reserves報告を公開",
      "ru": "OKX опубликовала 49-й отчёт Proof of Reserves",
      "fa": "OKX چهل‌ونهمین گزارش اثبات ذخایر را منتشر کرد"
    },
    "summary": {
      "en": "OKX’s 49th consecutive Proof of Reserves report, covering reserves as of 2026-11-01, showed $27.8B in primary assets, with customer assets backed at more than 1:1.",
      "zh": "OKX 第 49 期连续储备证明报告覆盖截至 2026-11-01 的储备，显示主要资产约 278 亿美元，客户资产储备超过 1:1。",
      "fr": "Le 49e rapport consécutif de preuve de réserves d’OKX, portant sur les réserves au 1er novembre 2026, indiquait 27,8 milliards de dollars d’actifs principaux, avec des actifs clients couverts à plus de 1:1.",
      "pt": "O 49º relatório consecutivo de Prova de Reservas da OKX, referente às reservas em 1º de novembro de 2026, mostrou US$ 27,8 bilhões em ativos principais, com ativos de clientes lastreados em mais de 1:1.",
      "ko": "2026-11-01 기준 준비금을 다룬 OKX의 49번째 연속 준비금 증명 보고서는 주요 자산 278억 달러를 보여 주었고, 고객 자산은 1:1을 초과해 뒷받침되었습니다.",
      "ja": "2026-11-01時点の準備金を扱うOKXの49回連続のProof of Reserves報告では、主要資産が278億ドルで、顧客資産は1:1を超えて裏付けられていました。",
      "ru": "49-й подряд отчёт OKX о Proof of Reserves по состоянию на 1 ноября 2026 показал $27,8 млрд основных активов; клиентские активы обеспечены более чем 1:1.",
      "fa": "چهل‌ونهمین گزارش پیاپی اثبات ذخایر OKX، برای ذخایر تا ۱ نوامبر ۲۰۲۶، حدود ۲۷٫۸ میلیارد دلار دارایی اصلی را نشان داد و دارایی مشتریان بیش از ۱:۱ پشتیبانی شده است."
    }
  },
  {
    "id": "binance-2026-11-01-withdrawals-resume",
    "exchange": "binance",
    "date": "2026-11-01",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2116926305254133892",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Binance resumes withdrawals in phases after the incident",
      "zh": "币安在安全事件后分阶段恢复提现",
      "fr": "Binance rétablit les retraits par étapes après l’incident",
      "pt": "Binance retoma saques em fases após o incidente",
      "ko": "바이낸스, 사고 이후 출금을 단계적으로 재개",
      "ja": "Binance、事案後に出金を段階的に再開",
      "ru": "Binance поэтапно возобновляет выводы после инцидента",
      "fa": "بایننس برداشت‌ها را پس از حادثه مرحله‌ای از سر گرفت"
    },
    "summary": {
      "en": "After the incident, Binance reported a large replenishment of affected assets. An earlier update said about 90% had been restored, covering about $6 billion of the impacted amount. Withdrawals began returning in phases on 2026-11-01 UTC. By 12:36 UTC that day, withdrawals had resumed for all 15 networks and assets in the initial phase, and volumes then stabilized. Binance also updated Proof of Reserves addresses for the new withdrawal wallets.",
      "zh": "事件之后，币安称已大规模补充受影响资产。此前更新称约恢复 90%，覆盖受影响金额约 60 亿美元。提现于 2026-11-01（UTC）起分阶段恢复。当日 12:36 UTC，首批 15 个网络与资产的提现均已恢复，随后交易量趋于稳定。币安同时更新了新提现钱包的储备证明（Proof of Reserves）地址。",
      "fr": "Après l’incident, Binance a signalé un important réapprovisionnement des actifs concernés. Une mise à jour antérieure indiquait qu’environ 90 % avaient été rétablis, couvrant environ 6 milliards de dollars du montant touché. Les retraits ont recommencé par phases le 1er novembre 2026 (UTC). À 12:36 UTC, les retraits avaient repris pour les 15 réseaux et actifs de la première phase, puis les volumes se sont stabilisés. Binance a aussi mis à jour les adresses de preuve de réserves des nouveaux portefeuilles de retrait.",
      "pt": "Após o incidente, a Binance informou uma grande reposição dos ativos afetados. Uma atualização anterior citou cerca de 90% restaurados, cobrindo cerca de US$ 6 bilhões do valor impactado. Os saques começaram a voltar em fases em 1º de novembro de 2026 (UTC). Às 12:36 UTC, os saques haviam sido retomados para as 15 redes e ativos da fase inicial, e os volumes então se estabilizaram. A Binance também atualizou os endereços de Prova de Reservas das novas carteiras de saque.",
      "ko": "사고 이후 바이낸스는 영향받은 자산을 대규모로 보충했다고 밝혔습니다. 앞선 업데이트에서는 약 90%가 복구되어 영향 금액 약 60억 달러를 충당했다고 했습니다. 출금은 2026-11-01 UTC부터 단계적으로 재개되었습니다. 같은 날 12:36 UTC 기준 1단계 15개 네트워크·자산의 출금이 모두 재개되었고, 이후 거래량은 안정되었습니다. 바이낸스는 새 출금 지갑의 준비금 증명 주소도 업데이트했습니다.",
      "ja": "事案後、Binanceは影響を受けた資産を大幅に補充したと報告しました。以前の更新では約90%が回復し、影響額の約60億ドルをカバーしたとしています。出金は2026-11-01 UTCから段階的に再開されました。同日12:36 UTCまでに、初期段階の15のネットワークと資産すべてで出金が再開し、その後出来高は安定しました。新しい出金ウォレットのProof of Reservesアドレスも更新しています。",
      "ru": "После инцидента Binance сообщила о крупном пополнении затронутых активов. В более раннем обновлении говорилось о восстановлении около 90%, что покрывало примерно $6 млрд затронутой суммы. Выводы начали возвращать поэтапно 1 ноября 2026 UTC. К 12:36 UTC выводы возобновились по всем 15 сетям и активам первой фазы, после чего объёмы стабилизировались. Binance также обновила адреса Proof of Reserves для новых кошельков вывода.",
      "fa": "پس از حادثه، بایننس از تأمین گسترده دارایی‌های تحت تأثیر خبر داد. به‌روزرسانی پیشین حدود ۹۰٪ بازیابی و پوشش حدود ۶ میلیارد دلار از مبلغ متأثر را ذکر کرده بود. برداشت‌ها از ۱ نوامبر ۲۰۲۶ به وقت UTC به‌صورت مرحله‌ای بازگشت. تا ساعت ۱۲:۳۶ UTC همان روز، برداشت برای هر ۱۵ شبکه و دارایی مرحله اول از سر گرفته شده بود و سپس حجم‌ها تثبیت شد. بایننس نشانی‌های اثبات ذخایر کیف‌پول‌های برداشت جدید را نیز به‌روز کرد."
    }
  },
  {
    "id": "binance-2026-10-30-security-incident",
    "exchange": "binance",
    "date": "2026-10-30",
    "category": "other",
    "sourceUrl": "https://x.com/binance/status/2115981055043981791",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Binance says it will cover all losses after a security incident",
      "zh": "币安称将承担安全事件的全部损失",
      "fr": "Binance couvrira toutes les pertes après un incident de sécurité",
      "pt": "Binance diz que cobrirá todas as perdas após incidente de segurança",
      "ko": "바이낸스, 보안 사고 손실을 전액 보전하겠다고 밝혀",
      "ja": "Binance、セキュリティ事案の損失を全額補償すると表明",
      "ru": "Binance заявила, что покроет все убытки после инцидента",
      "fa": "بایننس می‌گوید همه زیان‌های حادثه امنیتی را پوشش می‌دهد"
    },
    "summary": {
      "en": "Binance stated it will cover all losses after a security incident. As a precaution, deposits and withdrawals were temporarily suspended while the team ran security checks, froze funds, and worked with law enforcement.",
      "zh": "币安表示将承担此次安全事件造成的全部损失。作为预防措施，充值与提现曾暂时暂停，团队进行安全检查、冻结资金，并配合执法部门。",
      "fr": "Binance a indiqué qu’elle couvrirait toutes les pertes liées à un incident de sécurité. Par précaution, les dépôts et les retraits ont été temporairement suspendus pendant que l’équipe effectuait des contrôles de sécurité, gelait des fonds et coopérait avec les autorités.",
      "pt": "A Binance afirmou que cobrirá todas as perdas de um incidente de segurança. Por precaução, depósitos e saques foram suspensos temporariamente enquanto a equipe fazia verificações de segurança, congelava fundos e trabalhava com as autoridades.",
      "ko": "바이낸스는 보안 사고로 인한 손실을 전액 보전하겠다고 밝혔습니다. 예방 조치로 입출금이 일시 중단된 동안 보안 점검, 자금 동결, 수사 기관과의 협조가 진행되었습니다.",
      "ja": "Binanceはセキュリティ事案による損失をすべて補償すると述べました。予防措置として入出金を一時停止し、その間にセキュリティ確認、資金の凍結、法執行機関との連携を行いました。",
      "ru": "Binance заявила, что покроет все убытки после инцидента безопасности. В качестве меры предосторожности вводы и выводы временно приостановили, пока команда проводила проверки безопасности, замораживала средства и работала с правоохранительными органами.",
      "fa": "بایننس اعلام کرد همه زیان‌های یک حادثه امنیتی را پوشش می‌دهد. به‌عنوان اقدام احتیاطی، واریز و برداشت موقتاً متوقف شد تا تیم بررسی امنیتی انجام دهد، وجوه را مسدود کند و با نهادهای انتظامی همکاری کند."
    }
  },
  {
    "id": "okx-2026-10-30-operational-status",
    "exchange": "okx",
    "date": "2026-10-30",
    "category": "other",
    "sourceUrl": "https://x.com/okx/status/2115942594958028806",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "OKX says it remains secure and fully operational",
      "zh": "OKX 称平台保持安全并全面运行",
      "fr": "OKX indique rester sécurisée et pleinement opérationnelle",
      "pt": "OKX diz que permanece segura e totalmente operacional",
      "ko": "OKX, 안전하고 정상 운영 중이라고 밝혀",
      "ja": "OKX、安全で通常どおり稼働していると表明",
      "ru": "OKX заявила, что остаётся защищённой и полностью работает",
      "fa": "OKX می‌گوید امن مانده و کاملاً فعال است"
    },
    "summary": {
      "en": "OKX stated that it remains secure and fully operational while monitoring ongoing industry situations and supporting crypto users.",
      "zh": "OKX 表示，在持续关注业内情况并支持加密用户的同时，平台保持安全并全面正常运行。",
      "fr": "OKX a indiqué rester sécurisée et pleinement opérationnelle, tout en surveillant la situation en cours dans le secteur et en accompagnant les utilisateurs de crypto.",
      "pt": "A OKX afirmou que permanece segura e totalmente operacional, enquanto monitora situações em andamento no setor e apoia usuários de cripto.",
      "ko": "OKX는 업계 상황을 계속 살피고 암호화폐 이용자를 지원하는 가운데, 안전하며 정상적으로 운영되고 있다고 밝혔습니다.",
      "ja": "OKXは、業界の状況を注視し暗号資産の利用者を支援しながら、安全かつ通常どおり稼働していると述べました。",
      "ru": "OKX заявила, что остаётся защищённой и полностью работает, следя за текущей ситуацией в отрасли и поддерживая пользователей криптовалют.",
      "fa": "OKX اعلام کرد در حالی که وضعیت جاری صنعت را رصد می‌کند و از کاربران رمزارز پشتیبانی می‌کند، امن مانده و به‌طور کامل فعال است."
    }
  },
  {
    "id": "backpack-2026-10-29-sk-securities-korea",
    "exchange": "backpack",
    "date": "2026-10-29",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2115799704034566288",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Backpack partners with SK Securities on Korean equities",
      "zh": "Backpack 与 SK 证券合作，拓展韩国股票全球准入",
      "fr": "Backpack s’associe à SK Securities pour les actions coréennes",
      "pt": "Backpack faz parceria com a SK Securities em ações coreanas",
      "ko": "Backpack, SK증권과 한국 주식 글로벌 접근 협력",
      "ja": "BackpackがSK証券と提携し韓国株へのアクセスを拡大",
      "ru": "Backpack сотрудничает с SK Securities по корейским акциям",
      "fa": "همکاری Backpack و SK Securities برای دسترسی به سهام کره"
    },
    "summary": {
      "en": "Backpack and SK Securities are partnering to expand global access to Korean equities. The partnership combines SK Securities’ institutional expertise in Korea’s capital markets with Backpack’s global reach, so eligible investors can trade Korean stocks through Backpack.",
      "zh": "Backpack 与 SK 证券合作，扩大韩国股票的全球准入。该合作结合 SK 证券在韩国资本市场的机构经验与 Backpack 的全球覆盖，使符合条件的投资者可通过 Backpack 交易韩国股票。",
      "fr": "Backpack et SK Securities s’associent pour élargir l’accès mondial aux actions coréennes. Le partenariat combine l’expertise institutionnelle de SK Securities sur les marchés de capitaux coréens et la portée mondiale de Backpack, afin que les investisseurs éligibles puissent négocier des actions coréennes via Backpack.",
      "pt": "A Backpack e a SK Securities fazem parceria para ampliar o acesso global às ações coreanas. A iniciativa combina a experiência institucional da SK Securities nos mercados de capitais da Coreia com o alcance global da Backpack, para que investidores elegíveis negociem ações coreanas pela Backpack.",
      "ko": "Backpack과 SK증권이 한국 주식의 글로벌 접근을 넓히기 위해 협력합니다. SK증권의 한국 자본시장 기관 전문성과 Backpack의 글로벌 도달 범위를 결합해, 적격 투자자가 Backpack을 통해 한국 주식을 거래할 수 있게 합니다.",
      "ja": "BackpackとSK証券は、韓国株式への世界的なアクセスを広げるために提携します。韓国資本市場におけるSK証券の機関向け専門性とBackpackのグローバルな到達範囲を組み合わせ、対象となる投資家がBackpack経由で韓国株を取引できるようにします。",
      "ru": "Backpack и SK Securities сотрудничают, чтобы расширить глобальный доступ к корейским акциям. Партнёрство сочетает институциональный опыт SK Securities на рынках капитала Кореи и глобальный охват Backpack, чтобы подходящие инвесторы могли торговать корейскими акциями через Backpack.",
      "fa": "Backpack و SK Securities برای گسترش دسترسی جهانی به سهام کره همکاری می‌کنند. این همکاری تخصص نهادی SK Securities در بازارهای سرمایه کره را با دسترسی جهانی Backpack ترکیب می‌کند تا سرمایه‌گذاران واجد شرایط بتوانند سهام کره را از طریق Backpack معامله کنند."
    }
  },
  {
    "id": "backpack-2026-10-29-new-app",
    "exchange": "backpack",
    "date": "2026-10-29",
    "category": "product",
    "sourceUrl": "https://x.com/Backpack/status/2115500177939370471",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Backpack launches a redesigned mobile app",
      "zh": "Backpack 推出重新设计的移动应用",
      "fr": "Backpack lance une application mobile repensée",
      "pt": "Backpack lança um aplicativo móvel redesenhado",
      "ko": "Backpack, 재설계한 모바일 앱 출시",
      "ja": "Backpackがデザインを刷新したモバイルアプリを公開",
      "ru": "Backpack выпустил обновлённое мобильное приложение",
      "fa": "Backpack اپ موبایل بازطراحی‌شده را منتشر کرد"
    },
    "summary": {
      "en": "Backpack launched a redesigned mobile app (“Meet the new Backpack app / Feel modern finance”).",
      "zh": "Backpack 推出重新设计的移动应用（「Meet the new Backpack app / Feel modern finance」）。",
      "fr": "Backpack a lancé une application mobile repensée (« Meet the new Backpack app / Feel modern finance »).",
      "pt": "A Backpack lançou um aplicativo móvel redesenhado (“Meet the new Backpack app / Feel modern finance”).",
      "ko": "Backpack이 재설계한 모바일 앱을 출시했습니다(“Meet the new Backpack app / Feel modern finance”).",
      "ja": "Backpackはデザインを刷新したモバイルアプリを公開しました（「Meet the new Backpack app / Feel modern finance」）。",
      "ru": "Backpack выпустил обновлённое мобильное приложение («Meet the new Backpack app / Feel modern finance»).",
      "fa": "Backpack اپلیکیشن موبایل بازطراحی‌شده را منتشر کرد («Meet the new Backpack app / Feel modern finance»)."
    }
  },
  {
    "id": "backpack-2026-10-29-returning-mystery-box",
    "exchange": "backpack",
    "date": "2026-10-29",
    "category": "promotion",
    "sourceUrl": "https://x.com/Backpack/status/2115704999590474058",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Returning traders get one extra Mystery Box",
      "zh": "回归交易者可额外获得一个盲盒",
      "fr": "Traders de retour : une Mystery Box supplémentaire",
      "pt": "Traders que retornam ganham uma Mystery Box extra",
      "ko": "복귀 트레이더에게 미스터리 박스 1개 추가",
      "ja": "復帰トレーダーにミステリーボックスを1つ追加",
      "ru": "Возвращающимся трейдерам — дополнительная Mystery Box",
      "fa": "معامله‌گران بازگشتی یک Mystery Box اضافه می‌گیرند"
    },
    "summary": {
      "en": "Backpack’s returning-trader promotion has a new look and offers one extra Mystery Box to eligible returning traders. Trading $10,000 unlocks two boxes. Stock rewards are up to $1,000 per box; that figure is a rare maximum, not guaranteed. Regional and eligibility restrictions may apply.",
      "zh": "Backpack 回归交易者活动换了新外观，符合条件的回归交易者可额外获得一个盲盒。成交 10,000 美元可解锁两个盲盒。股票奖励每盒最高 1,000 美元，该金额为罕见上限，并非保证。可能适用地区与资格限制。",
      "fr": "La promotion Backpack pour les traders de retour change d’apparence et offre une Mystery Box supplémentaire aux traders éligibles qui reviennent. Un volume de 10 000 $ débloque deux boîtes. Les récompenses en actions vont jusqu’à 1 000 $ par boîte ; ce montant est un maximum rare, non garanti. Des restrictions régionales et d’éligibilité peuvent s’appliquer.",
      "pt": "A promoção da Backpack para traders que retornam tem visual novo e oferece uma Mystery Box extra a traders elegíveis. Negociar US$ 10.000 libera duas caixas. As recompensas em ações chegam a até US$ 1.000 por caixa; esse valor é um máximo raro, não garantido. Restrições regionais e de elegibilidade podem se aplicar.",
      "ko": "Backpack의 복귀 트레이더 프로모션이 새 디자인으로 제공되며, 적격 복귀 트레이더에게 미스터리 박스 1개를 추가로 줍니다. $10,000을 거래하면 박스 2개가 열립니다. 주식 보상은 박스당 최대 $1,000이며, 이는 드문 최대액으로 보장되지 않습니다. 지역 및 자격 제한이 적용될 수 있습니다.",
      "ja": "Backpackの復帰トレーダー向けプロモーションは新しい見た目になり、対象の復帰トレーダーにミステリーボックスを1つ追加します。10,000ドルの取引で2箱が解除されます。株式報酬は1箱あたり最大1,000ドルで、まれな上限であり保証されません。地域および参加条件の制限が適用される場合があります。",
      "ru": "Акция Backpack для возвращающихся трейдеров получила новый вид и даёт одну дополнительную Mystery Box подходящим участникам. Оборот $10 000 открывает две коробки. Награды акциями — до $1 000 за коробку; это редкий максимум, а не гарантия. Могут действовать региональные ограничения и условия участия.",
      "fa": "کمپین معامله‌گران بازگشتی Backpack ظاهر تازه دارد و به واجدان شرایط یک Mystery Box اضافه می‌دهد. معامله ۱۰٬۰۰۰ دلار دو جعبه را باز می‌کند. پاداش سهام تا ۱٬۰۰۰ دلار در هر جعبه است؛ این مبلغ حداکثر نادر است، نه تضمین. محدودیت منطقه و شرایط واجد بودن ممکن است اعمال شود."
    }
  },
  {
    "id": "binance-2026-10-29-predict-listing",
    "exchange": "binance",
    "date": "2026-10-29",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2115790593536532946",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Binance announced PREDICT with the Seed Tag, then postponed it",
      "zh": "币安宣布上线 PREDICT（种子标签）后推迟",
      "fr": "Binance annonce PREDICT avec Seed Tag, puis reporte la cotation",
      "pt": "Binance anuncia PREDICT com Seed Tag e depois adia a listagem",
      "ko": "바이낸스, PREDICT 시드 태그 상장을 발표한 뒤 연기",
      "ja": "Binance、PREDICTをSeed Tag付きで発表したあと上場を延期",
      "ru": "Binance объявила листинг PREDICT с Seed Tag, затем отложила его",
      "fa": "بایننس PREDICT را با برچسب Seed اعلام کرد و سپس به تعویق انداخت"
    },
    "summary": {
      "en": "Binance announced a listing of @predictdotfun (PREDICT) with the Seed Tag. A later official reply said the PREDICT listing would be postponed until further notice amid the security response.",
      "zh": "币安宣布上线 @predictdotfun（PREDICT），并加注种子标签（Seed Tag）。随后官方回复称，因安全应对，PREDICT 上线推迟至另行通知。",
      "fr": "Binance a annoncé la cotation de @predictdotfun (PREDICT) avec le Seed Tag. Une réponse officielle ultérieure a indiqué que la cotation de PREDICT était reportée jusqu’à nouvel ordre, dans le cadre de la réponse à l’incident de sécurité.",
      "pt": "A Binance anunciou a listagem de @predictdotfun (PREDICT) com a Seed Tag. Uma resposta oficial posterior disse que a listagem de PREDICT seria adiada até novo aviso, em meio à resposta de segurança.",
      "ko": "바이낸스는 @predictdotfun(PREDICT)을 시드 태그(Seed Tag)와 함께 상장한다고 발표했습니다. 이후 공식 답변에서 보안 대응 중에 PREDICT 상장을 추후 공지 시까지 연기한다고 밝혔습니다.",
      "ja": "Binanceは@predictdotfun（PREDICT）をSeed Tag付きで上場すると発表しました。その後の公式返信では、セキュリティ対応に伴いPREDICTの上場を追って通知があるまで延期するとしました。",
      "ru": "Binance объявила листинг @predictdotfun (PREDICT) с меткой Seed Tag. В более позднем официальном ответе сказано, что листинг PREDICT отложен до отдельного уведомления на фоне мер безопасности.",
      "fa": "بایننس فهرست شدن @predictdotfun (PREDICT) را با برچسب Seed اعلام کرد. پاسخ رسمی بعدی گفت به‌دلیل واکنش امنیتی، فهرست شدن PREDICT تا اطلاع بعدی به تعویق می‌افتد."
    }
  },
  {
    "id": "binance-2026-10-29-bstocks-listings",
    "exchange": "binance",
    "date": "2026-10-29",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2115790766484393987",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Binance lists five new bStocks pairs",
      "zh": "币安上线五个新 bStocks 交易对",
      "fr": "Binance ajoute cinq paires bStocks",
      "pt": "Binance lista cinco novos pares bStocks",
      "ko": "바이낸스, bStocks 거래쌍 5종 상장",
      "ja": "BinanceがbStocksを5銘柄追加",
      "ru": "Binance добавляет пять пар bStocks",
      "fa": "بایننس پنج جفت bStocks جدید فهرست کرد"
    },
    "summary": {
      "en": "New bStocks listings: APPB/USDT, BSPB/USDT, GEVB/USDT, SKDDB/USDT and SKUUB/USDT. They are available 24/7, with a 1:1 free and instant exchange for the corresponding stocks on Binance. These products are not direct share ownership. Regional restrictions apply.",
      "zh": "新上线 bStocks：APPB/USDT、BSPB/USDT、GEVB/USDT、SKDDB/USDT 和 SKUUB/USDT。支持 24/7 交易，并可在币安与对应股票 1:1 免费即时兑换。这些产品不是直接持股。适用地区限制。",
      "fr": "Nouvelles cotations bStocks : APPB/USDT, BSPB/USDT, GEVB/USDT, SKDDB/USDT et SKUUB/USDT. Accès 24h/24 et 7j/7, avec un échange gratuit et instantané 1:1 contre les actions correspondantes sur Binance. Ce n’est pas une détention directe d’actions. Des restrictions régionales s’appliquent.",
      "pt": "Novas listagens bStocks: APPB/USDT, BSPB/USDT, GEVB/USDT, SKDDB/USDT e SKUUB/USDT. Acesso 24/7, com troca gratuita e instantânea 1:1 pelas ações correspondentes na Binance. Não são propriedade direta das ações. Restrições regionais se aplicam.",
      "ko": "신규 bStocks: APPB/USDT, BSPB/USDT, GEVB/USDT, SKDDB/USDT, SKUUB/USDT. 24시간 거래가 가능하며, 바이낸스에서 해당 주식과 1:1로 무료 즉시 교환됩니다. 직접 주식 소유가 아닙니다. 지역 제한이 적용됩니다.",
      "ja": "新規bStocksはAPPB/USDT、BSPB/USDT、GEVB/USDT、SKDDB/USDT、SKUUB/USDTです。24時間取引でき、Binance上の対応する株式と1:1で無料かつ即時に交換できます。直接の株式保有ではありません。地域制限があります。",
      "ru": "Новые листинги bStocks: APPB/USDT, BSPB/USDT, GEVB/USDT, SKDDB/USDT и SKUUB/USDT. Доступ 24/7 и бесплатный мгновенный обмен 1:1 на соответствующие акции на Binance. Это не прямое владение акциями. Действуют региональные ограничения.",
      "fa": "فهرست‌های جدید bStocks: APPB/USDT، BSPB/USDT، GEVB/USDT، SKDDB/USDT و SKUUB/USDT. دسترسی ۲۴/۷ و تبدیل رایگان و فوری ۱:۱ به سهام متناظر در بایننس. این محصولات مالکیت مستقیم سهم نیستند. محدودیت منطقه‌ای اعمال می‌شود."
    }
  },
  {
    "id": "okx-2026-10-29-okxice-tradexyz",
    "exchange": "okx",
    "date": "2026-10-29",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2115791000866308182",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "OKXICE: ICE and trade.xyz advance a 24/7 U.S. retail market",
      "zh": "OKXICE：ICE 与 trade.xyz 推进美国零售 24/7 市场",
      "fr": "OKXICE : ICE et trade.xyz avancent un marché américain 24h/24",
      "pt": "Marco da OKXICE: ICE e trade.xyz avançam mercado 24/7 nos EUA",
      "ko": "OKXICE, 미국 개인용 24시간 규제 시장 모델 추진",
      "ja": "OKXICE：ICEとtrade.xyzが米国個人向け24時間市場を推進",
      "ru": "OKXICE: ICE и trade.xyz продвигают круглосуточный рынок для розницы США",
      "fa": "OKXICE: پیشبرد بازار ۲۴/۷ خرده‌فروشی آمریکا با ICE و trade.xyz"
    },
    "summary": {
      "en": "A milestone for the OKXICE joint venture: ICE and @tradexyz are advancing a new regulated, 24/7 market model for U.S. retail traders, with access through OKXICE.",
      "zh": "OKXICE 合资项目的一项进展：ICE 与 @tradexyz 正在推进面向美国零售交易者的新型受监管、全天候（24/7）市场模式，接入通过 OKXICE。",
      "fr": "Étape pour la coentreprise OKXICE : ICE et @tradexyz font avancer un nouveau modèle de marché réglementé, ouvert 24h/24, destiné aux particuliers aux États-Unis, avec un accès via OKXICE.",
      "pt": "Marco da joint venture OKXICE: a ICE e a @tradexyz avançam um novo modelo de mercado regulado, 24/7, para traders de varejo nos EUA, com acesso pela OKXICE.",
      "ko": "OKXICE 합작의 이정표입니다. ICE와 @tradexyz가 미국 개인 투자자를 위한 새로운 규제된 24시간 시장 모델을 추진하며, 접근은 OKXICE를 통합니다.",
      "ja": "OKXICE合弁の節目として、ICEと@tradexyzは米国の個人投資家向けに、規制された24時間の新しい市場モデルを進めており、アクセスはOKXICE経由です。",
      "ru": "Этап совместного предприятия OKXICE: ICE и @tradexyz развивают новую регулируемую круглосуточную модель рынка для розничных трейдеров США с доступом через OKXICE.",
      "fa": "نقطه عطف سرمایه‌گذاری مشترک OKXICE: ICE و @tradexyz مدل بازار جدیدِ تحت نظارت و ۲۴/۷ را برای معامله‌گران خرده‌فروشی آمریکا پیش می‌برند و دسترسی از طریق OKXICE است."
    }
  },
  {
    "id": "okx-2026-10-27-anthropic-xperps",
    "exchange": "okx",
    "date": "2026-10-27",
    "category": "listing",
    "sourceUrl": "https://x.com/okx/status/2114755458338533404",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Anthropic pre-IPO X-Perps are live on OKX",
      "zh": "OKX 上线 Anthropic 上市前 X-Perps",
      "fr": "X-Perps pré-IPO Anthropic en ligne sur OKX",
      "pt": "X-Perps pré-IPO da Anthropic estão ativos na OKX",
      "ko": "OKX에서 Anthropic 상장 전 X-Perps 거래 개시",
      "ja": "OKXでAnthropicの上場前X-Perpsが取引開始",
      "ru": "На OKX доступны pre-IPO X-Perps на Anthropic",
      "fa": "X-Perps پیش از عرضه عمومی Anthropic در OKX فعال است"
    },
    "summary": {
      "en": "Anthropic filed for a proposed public listing. Trading of its implied valuation is already live on OKX via pre-IPO X-Perps, long or short, with up to 10x leverage. Pre-IPO X-Perps are leveraged derivatives, not shares. Capital is at risk. Regional restrictions apply.",
      "zh": "Anthropic 已提交拟议公开上市的申请。其隐含估值已可在 OKX 通过上市前 X-Perps 交易，可做多或做空，最高 10 倍杠杆。上市前 X-Perps 是杠杆衍生品，不是股票。本金面临风险。适用地区限制。",
      "fr": "Anthropic a déposé une demande d’introduction en bourse proposée. La valorisation implicite se négocie déjà sur OKX via des X-Perps pré-IPO, en position longue ou courte, avec un effet de levier jusqu’à 10x. Les X-Perps pré-IPO sont des dérivés à effet de levier, pas des actions. Le capital est exposé au risque. Des restrictions régionales s’appliquent.",
      "pt": "A Anthropic protocolou um pedido de listagem pública proposta. A negociação de sua avaliação implícita já está ativa na OKX via X-Perps pré-IPO, em compra ou venda, com alavancagem de até 10x. X-Perps pré-IPO são derivativos alavancados, não ações. O capital está em risco. Restrições regionais se aplicam.",
      "ko": "Anthropic이 제안된 공개 상장 신청을 제출했습니다. 내재 가치 거래는 OKX의 상장 전 X-Perps로 이미 가능하며, 롱·숏과 최대 10배 레버리지를 지원합니다. 상장 전 X-Perps는 주식이 아닌 레버리지 파생상품입니다. 원금 손실 위험이 있으며 지역 제한이 적용됩니다.",
      "ja": "Anthropicは提案された公開上場の申請を提出しました。想定評価額の取引はOKXの上場前X-Perpsですでに始まっており、ロングまたはショート、最大10倍のレバレッジです。上場前X-Perpsは株式ではなく、レバレッジ付きデリバティブです。元本はリスクにさらされます。地域制限があります。",
      "ru": "Anthropic подала заявку на предполагаемое публичное размещение. Торговля подразумеваемой оценкой уже идёт на OKX через pre-IPO X-Perps: лонг или шорт, плечо до 10x. Pre-IPO X-Perps — это маржинальные деривативы, а не акции. Капитал под риском. Действуют региональные ограничения.",
      "fa": "Anthropic درخواست فهرست عمومی پیشنهادی را ثبت کرده است. معامله ارزش ضمنی آن هم‌اکنون در OKX از طریق X-Perps پیش از عرضه عمومی فعال است؛ موقعیت خرید یا فروش، با اهرم تا ۱۰ برابر. این قراردادها مشتقه اهرمی هستند، نه سهم. سرمایه در معرض ریسک است. محدودیت منطقه‌ای اعمال می‌شود."
    }
  },
  {
    "id": "binance-2026-10-26-tradfi-perps",
    "exchange": "binance",
    "date": "2026-10-26",
    "category": "listing",
    "sourceUrl": "https://x.com/binance/status/2114661132522885520",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "Binance lists four TradFi perpetual futures",
      "zh": "币安上线四只传统金融永续合约",
      "fr": "Binance ajoute quatre perpétuels TradFi",
      "pt": "Binance lista quatro futuros perpétuos TradFi",
      "ko": "바이낸스, TradFi 무기한 선물 4종 상장",
      "ja": "BinanceがTradFi無期限先物を4銘柄追加",
      "ru": "Binance добавляет четыре бессрочных контракта TradFi",
      "fa": "بایننس چهار قرارداد دائمی TradFi فهرست کرد"
    },
    "summary": {
      "en": "New TradFi perpetual futures: iShares MSCI Indonesia ETF (EIDO), EQT Corporation (EQT), STMicroelectronics NV (STM) and AbbVie Inc. (ABBV). They are available 24/7 with up to 20x leverage.",
      "zh": "新上线传统金融永续合约：iShares MSCI Indonesia ETF（EIDO）、EQT Corporation（EQT）、STMicroelectronics NV（STM）和 AbbVie Inc.（ABBV）。支持 24/7 交易，最高 20 倍杠杆。",
      "fr": "Nouveaux contrats perpétuels TradFi : iShares MSCI Indonesia ETF (EIDO), EQT Corporation (EQT), STMicroelectronics NV (STM) et AbbVie Inc. (ABBV). Disponibles 24h/24, avec un effet de levier jusqu’à 20x.",
      "pt": "Novos perpétuos TradFi: iShares MSCI Indonesia ETF (EIDO), EQT Corporation (EQT), STMicroelectronics NV (STM) e AbbVie Inc. (ABBV). Disponíveis 24/7, com alavancagem de até 20x.",
      "ko": "신규 TradFi 무기한 선물: iShares MSCI Indonesia ETF(EIDO), EQT Corporation(EQT), STMicroelectronics NV(STM), AbbVie Inc.(ABBV). 24시간 거래가 가능하며 최대 20배 레버리지입니다.",
      "ja": "新規TradFi無期限先物は、iShares MSCI Indonesia ETF（EIDO）、EQT Corporation（EQT）、STMicroelectronics NV（STM）、AbbVie Inc.（ABBV）です。24時間取引でき、レバレッジは最大20倍です。",
      "ru": "Новые бессрочные фьючерсы TradFi: iShares MSCI Indonesia ETF (EIDO), EQT Corporation (EQT), STMicroelectronics NV (STM) и AbbVie Inc. (ABBV). Доступны 24/7, плечо до 20x.",
      "fa": "قراردادهای دائمی جدید TradFi: iShares MSCI Indonesia ETF (EIDO)، EQT Corporation (EQT)، STMicroelectronics NV (STM) و AbbVie Inc. (ABBV). دسترسی ۲۴/۷ با اهرم تا ۲۰ برابر."
    }
  },
  {
    "id": "okx-2026-10-26-card-us",
    "exchange": "okx",
    "date": "2026-10-26",
    "category": "product",
    "sourceUrl": "https://x.com/okx/status/2114515105673027848",
    "checkedAt": "2026-11-02",
    "title": {
      "en": "OKX Card is coming to the US",
      "zh": "OKX Card 即将进入美国并开放提前加入",
      "fr": "L’OKX Card arrive aux États-Unis",
      "pt": "OKX Card chega aos EUA",
      "ko": "OKX Card, 미국 출시 예정",
      "ja": "OKX Cardが米国に登場予定",
      "ru": "OKX Card выходит в США",
      "fa": "OKX Card به آمریکا می‌آید"
    },
    "summary": {
      "en": "OKX said the OKX Card is coming to the United States and opened an early join / waitlist.",
      "zh": "OKX 表示 OKX Card 即将进入美国，并开放提前加入／等候名单。",
      "fr": "OKX a indiqué que l’OKX Card arrive aux États-Unis et a ouvert une inscription anticipée / liste d’attente.",
      "pt": "A OKX informou que o OKX Card chegará aos Estados Unidos e abriu uma inscrição antecipada / lista de espera.",
      "ko": "OKX는 OKX Card가 미국에 출시된다고 밝혔고, 사전 참여·대기 명단을 열었습니다.",
      "ja": "OKXはOKX Cardが米国に登場すると述べ、事前参加のウェイトリストを開きました。",
      "ru": "OKX сообщила, что OKX Card появится в США, и открыла раннюю запись в список ожидания.",
      "fa": "OKX اعلام کرد OKX Card به ایالات متحده می‌آید و پیوستن زودهنگام و فهرست انتظار را باز کرده است."
    }
  },
  {
    "id": "backpack-2026-10-21-unpack-week-4",
    "exchange": "backpack",
    "date": "2026-10-21",
    "category": "promotion",
    "sourceUrl": "https://learn.backpack.exchange/blog/unpack-real-stocks-week-4",
    "checkedAt": "2026-10-26",
    "title": {
      "en": "Unpack Real Stocks · Week 4",
      "zh": "Unpack Real Stocks 美股盲盒 · 第四周",
      "fr": "Unpack Real Stocks · Semaine 4",
      "pt": "Unpack Real Stocks · Semana 4",
      "ko": "Unpack Real Stocks · 4주 차",
      "ja": "Unpack Real Stocks · 第4週",
      "ru": "Unpack Real Stocks · Неделя 4",
      "fa": "Unpack Real Stocks · هفته چهارم"
    },
    "summary": {
      "en": "Opt in before trading. First box: $10,000 eligible volume; maximum 15 boxes. KYC and $100 closing balance required. Crypto spot and all perpetuals count; stock spot, USDT/USDC, converts, API, liquidations and market makers are excluded. Open boxes October 29–November 5. Rewards vary; $1,000 is a rare maximum, not guaranteed. Regional restrictions apply; ineligible stock recipients receive equivalent USDC. Campaign eligibility does not make Equity Perps eligible for affiliate fee sharing.",
      "zh": "交易前需报名，首个盲盒要求 10,000 美元有效成交额，最多 15 个。需 KYC 及结束时 100 美元余额。加密现货和所有永续计入；股票现货、USDT/USDC、闪兑、API、强平及做市商排除。10 月 29 日至 11 月 5 日开盒。奖励随机，1,000 美元为罕见最高额，非保底。地区限制适用；不具备股票接收资格者获等值 USDC。活动计入 Equity Perps 不代表其适用 Affiliate 手续费分享。",
      "fr": "Inscription avant trading. Première boîte : 10 000 $ de volume éligible ; 15 maximum. KYC et solde final de 100 $ requis. Crypto spot et tous perpétuels inclus ; actions spot, USDT/USDC, conversions, API, liquidations et teneurs de marché exclus. Ouverture du 29 octobre au 5 novembre. Le maximum rare de 1 000 $ n’est pas garanti. Restrictions régionales ; remplacement en USDC si actions non accessibles. Les Equity Perps restent exclus du partage affilié.",
      "pt": "Inscreva-se antes de operar. Primeira caixa: US$ 10.000 de volume elegível; máximo 15. Exige KYC e saldo final de US$ 100. Spot cripto e todos os perpétuos contam; ações spot, USDT/USDC, conversões, API, liquidações e formadores de mercado são excluídos. Abertura de 29 de outubro a 5 de novembro. US$ 1.000 é máximo raro, não garantido. Restrições regionais; substituição por USDC se inelegível para ações. Equity Perps seguem excluídos da comissão afiliada.",
      "ko": "거래 전 신청해야 합니다. 첫 상자는 적격 거래량 $10,000, 최대 15개입니다. KYC와 종료 잔액 $100이 필요합니다. 암호화폐 현물과 모든 무기한은 포함되며 주식 현물, USDT/USDC, 전환, API, 청산, 마켓메이커는 제외됩니다. 개봉은 10월 29일~11월 5일입니다. $1,000은 드문 최대액으로 보장되지 않습니다. 지역 제한이 있으며 주식 수령 불가 시 USDC로 대체됩니다. Equity Perps는 제휴 수수료 공유에서 제외됩니다.",
      "ja": "取引前に参加登録。最初の箱は対象取引高10,000ドル、最大15箱。KYCと終了時100ドルの残高が必要です。暗号資産現物と全無期限が対象、株式現物、USDT/USDC、変換、API、清算、マーケットメーカーは対象外。開封は10月29日〜11月5日。1,000ドルはまれな最高額で保証ではありません。地域制限があり株式受領不可の場合はUSDCに代替。Equity Perpsは紹介手数料共有の対象外です。",
      "ru": "Регистрация до торговли. Первая коробка: оборот $10 000, максимум 15. Нужны KYC и $100 на конец акции. Криптоспот и все бессрочные контракты учитываются; акции спот, USDT/USDC, конвертация, API, ликвидации и маркетмейкеры исключены. Открытие 29 октября–5 ноября. $1 000 — редкий максимум без гарантии. Действуют региональные ограничения; при недоступности акций замена на USDC. Equity Perps исключены из партнёрского возврата комиссий.",
      "fa": "پیش از معامله ثبت‌نام کنید. اولین جعبه: ۱۰٬۰۰۰ دلار حجم واجد شرایط؛ حداکثر ۱۵ جعبه. احراز هویت و موجودی نهایی ۱۰۰ دلار لازم است. اسپات رمزارز و همه قراردادهای دائمی شامل‌اند؛ سهام اسپات، USDT/USDC، تبدیل، API، لیکوئیدشدن و بازارسازها مستثنا هستند. بازکردن: ۲۹ اکتبر تا ۵ نوامبر. ۱٬۰۰۰ دلار حداکثر نادر است، نه تضمینی. محدودیت منطقه‌ای و جایگزینی USDC برای افراد فاقد صلاحیت دریافت سهام اعمال می‌شود. Equity Perps مشمول سهم کارمزد معرفی نیست."
    },
    "startsAt": "2026-10-21T00:00:00Z",
    "endsAt": "2026-10-27T23:59:00Z"
  },
  {
    "id": "binance-2026-10-22-bstocks-referral-exclusion",
    "exchange": "binance",
    "date": "2026-10-22",
    "category": "promotion",
    "sourceUrl": "https://www.binance.com/en/support/announcement/detail/ed8ff1366f0e4d4687eb1e105e7f61f1",
    "checkedAt": "2026-10-26",
    "title": {
      "en": "bStocks Carnival excludes referral sign-ups",
      "zh": "bStocks 活动排除推荐注册用户",
      "fr": "Carnaval bStocks : inscriptions parrainées exclues",
      "pt": "Carnaval bStocks exclui cadastros por indicação",
      "ko": "bStocks 카니발: 추천 가입 제외",
      "ja": "bStocksカーニバル：紹介登録は対象外",
      "ru": "Карнавал bStocks: реферальные регистрации исключены",
      "fa": "کارناوال bStocks: ثبت‌نام معرفی‌شده مستثناست"
    },
    "summary": {
      "en": "Not a FeeLens referral benefit: both tasks exclude referral/affiliate sign-ups. Eligible new users must register and complete KYC during the campaign and opt in. Task A: deposit at least $20 via fiat, card or P2P; limited to 5,000 users. Task B: at least $50 bStocks volume. Regional and liquidity-provider exclusions apply. Vouchers due December 4, expire 14 days after distribution. The page conflicts on prize-pool caps ($20,000 versus $50,000); no amount is promised here. bStocks are not direct share ownership; US persons are excluded.",
      "zh": "不是 FeeLens 推荐权益：两项任务均排除推荐或 Affiliate 注册用户。合格新用户需在活动期注册、完成 KYC 并报名。任务 A：法币、银行卡或 P2P 入金至少 20 美元，限前 5,000 人；任务 B：bStocks 成交至少 50 美元。适用地区及流动性提供商排除条件。奖励券最迟 12 月 4 日发放，发放后 14 日失效。公告奖池上限存在 20,000 与 50,000 美元冲突，本站不承诺金额。bStocks 不是直接持股，美国人士排除。",
      "fr": "Pas un avantage FeeLens : les deux tâches excluent les inscriptions affiliées/parrainées. Nouveaux utilisateurs éligibles : inscription et KYC pendant la campagne, puis adhésion. A : dépôt de 20 $ minimum via fiat, carte ou P2P, limité à 5 000 personnes. B : volume bStocks de 50 $ minimum. Restrictions régionales et fournisseurs de liquidité exclus. Bons avant le 4 décembre, valables 14 jours. Plafonds contradictoires de 20 000/50 000 $ : aucune somme promise. bStocks ne confèrent pas la propriété directe ; personnes américaines exclues.",
      "pt": "Não é benefício FeeLens: ambas as tarefas excluem cadastro por indicação/afiliado. Novos usuários elegíveis devem se cadastrar, fazer KYC no período e aderir. A: depósito mínimo de US$ 20 por moeda fiduciária, cartão ou P2P, limitado a 5.000 usuários. B: US$ 50 de volume bStocks. Restrições regionais e de provedores de liquidez. Vouchers até 4 de dezembro, validade de 14 dias. Limites conflitantes de US$ 20.000/50.000: nenhum valor prometido. bStocks não são propriedade direta; pessoas dos EUA excluídas.",
      "ko": "FeeLens 추천 혜택이 아닙니다. 두 과제 모두 추천·제휴 가입을 제외합니다. 적격 신규 사용자는 기간 내 가입·KYC·참여 신청이 필요합니다. A는 법정화폐·카드·P2P로 $20 이상 입금, 선착순 5,000명입니다. B는 bStocks 거래량 $50 이상입니다. 지역·유동성 공급자 제한이 있습니다. 바우처는 12월 4일까지 발급, 발급 후 14일 만료입니다. 상금 한도 $20,000/$50,000이 상충하여 금액을 보장하지 않습니다. bStocks는 직접 주식 소유가 아니며 미국인은 제외됩니다.",
      "ja": "FeeLens紹介特典ではありません。両タスクとも紹介・提携経由登録は対象外。対象新規ユーザーは期間内登録・KYC・参加申込が必要。Aは法定通貨・カード・P2Pで20ドル以上入金、先着5,000名。BはbStocks取引高50ドル以上。地域・流動性提供者の除外条件あり。券は12月4日までに配布、14日後失効。賞金上限が20,000／50,000ドルと矛盾するため金額は約束しません。bStocksは直接所有ではなく米国人は対象外。",
      "ru": "Это не бонус FeeLens: обе задачи исключают реферальные/партнёрские регистрации. Нужны новая регистрация, KYC в период акции и заявка на участие. A: депозит от $20 фиатом, картой или P2P, первые 5 000 пользователей. B: оборот bStocks от $50. Региональные ограничения, поставщики ликвидности исключены. Ваучеры до 4 декабря, срок 14 дней. В источнике конфликт лимитов $20 000/$50 000 — сумма не обещается. bStocks не дают прямого владения акциями; лица США исключены.",
      "fa": "مزیت معرفی FeeLens نیست؛ هر دو وظیفه ثبت‌نام معرفی یا همکاری را مستثنا می‌کنند. کاربر جدید واجد شرایط باید در دوره ثبت‌نام و احراز هویت کرده و شرکت را تأیید کند. A: واریز حداقل ۲۰ دلار با ارز رسمی، کارت یا P2P، محدود به ۵٬۰۰۰ نفر. B: حجم bStocks حداقل ۵۰ دلار. محدودیت منطقه و تأمین‌کنندگان نقدینگی اعمال می‌شود. کوپن تا ۴ دسامبر و اعتبار ۱۴ روز. سقف جایزه ۲۰٬۰۰۰/۵۰٬۰۰۰ دلار متناقض است؛ مبلغی وعده نمی‌دهیم. bStocks مالکیت مستقیم نیست و اشخاص آمریکایی مستثنا هستند."
    },
    "startsAt": "2026-10-22T12:00:00Z",
    "endsAt": "2026-11-15T23:59:00Z"
  },
  {
    "id": "okx-2026-10-23-tokenized-stock-schedule",
    "exchange": "okx",
    "date": "2026-10-23",
    "category": "listing",
    "sourceUrl": "https://www.okx.com/help/okx-to-list-unified-tokenized-stocks-xmara-xmcd-and-more-for-spot-trading",
    "checkedAt": "2026-10-26",
    "title": {
      "en": "OKX schedules more tokenized-stock spot pairs",
      "zh": "OKX 公布更多代币化股票现货上线时间",
      "fr": "OKX programme de nouvelles paires d’actions tokenisées",
      "pt": "OKX agenda novos pares de ações tokenizadas",
      "ko": "OKX, 토큰화 주식 현물 추가 일정 발표",
      "ja": "OKX、トークン化株式の現物追加予定",
      "ru": "OKX объявляет график новых токенизированных акций",
      "fa": "برنامه جفت‌های جدید سهام توکنی‌شده OKX"
    },
    "summary": {
      "en": "October 26 UTC: xMARA/USDT is scheduled for 07:00 and xMCD/USDT for 07:30, with more pairs October 26–27. These are price-exposure products, not ownership or shareholder voting rights. Supported regions only; unavailable to US persons or within the US. Check the announcement for each pair’s pre-open, withdrawal and trading schedule; scheduled times are not a guarantee of live availability.",
      "zh": "计划于 10 月 26 日 UTC 07:00 上线 xMARA/USDT、07:30 上线 xMCD/USDT，10 月 26–27 日另有多组。产品提供价格敞口，不代表公司所有权或股东投票权。仅限支持地区，不向美国人士或美国境内提供。各交易对预开盘、提现和交易时间以公告为准，计划时间不等于已确认可交易。",
      "fr": "Le 26 octobre UTC : xMARA/USDT prévu à 07:00, xMCD/USDT à 07:30 ; autres paires les 26–27 octobre. Exposition au prix, sans propriété ni vote d’actionnaire. Régions autorisées uniquement ; personnes américaines et territoire américain exclus. Consultez les horaires propres à chaque paire ; un calendrier ne garantit pas la disponibilité effective.",
      "pt": "Em 26 de outubro UTC: xMARA/USDT previsto às 07:00 e xMCD/USDT às 07:30; mais pares em 26–27 de outubro. Exposição ao preço, sem propriedade ou voto acionário. Apenas regiões permitidas; pessoas dos EUA e território americano excluídos. Confira horários por par; o cronograma não garante disponibilidade efetiva.",
      "ko": "10월 26일 UTC xMARA/USDT 07:00, xMCD/USDT 07:30 예정이며 26~27일 추가 거래쌍이 있습니다. 가격 노출 상품으로 소유권이나 의결권은 없습니다. 지원 지역만 가능하며 미국인·미국 내 이용은 제외됩니다. 각 거래쌍 사전 개장·출금·거래 일정을 확인하세요. 예정 시간이 실제 이용 가능을 보장하지 않습니다.",
      "ja": "10月26日UTC、xMARA/USDTは07:00、xMCD/USDTは07:30予定。26〜27日に他ペアも追加予定です。価格連動商品で、所有権や議決権ではありません。対象地域のみで、米国人・米国内は不可。各ペアの事前受付・出金・取引予定を確認してください。予定日時は利用開始の保証ではありません。",
      "ru": "26 октября UTC: xMARA/USDT запланирован на 07:00, xMCD/USDT на 07:30; другие пары — 26–27 октября. Ценовая экспозиция без права собственности или голоса. Только разрешённые регионы; лица США и территория США исключены. Проверяйте расписание каждой пары: план не гарантирует фактическую доступность.",
      "fa": "۲۶ اکتبر UTC: xMARA/USDT ساعت ۰۷:۰۰ و xMCD/USDT ساعت ۰۷:۳۰ برنامه‌ریزی شده‌اند؛ جفت‌های دیگر ۲۶–۲۷ اکتبر. محصول نمایانگر قیمت است، نه مالکیت یا حق رأی. فقط مناطق مجاز؛ اشخاص آمریکایی و داخل آمریکا مستثنا هستند. زمان هر جفت را بررسی کنید؛ برنامه به معنی تأیید دسترسی واقعی نیست."
    }
  },
  {
    "id": "backpack-2026-10-22-stock-price-band",
    "exchange": "backpack",
    "date": "2026-10-22",
    "category": "product",
    "sourceUrl": "https://docs.backpack.exchange/#changelog",
    "checkedAt": "2026-10-26",
    "title": {
      "en": "Stock API: explicit price-band rejection",
      "zh": "股票 API：明确返回价格区间拒单原因",
      "fr": "API actions : rejet explicite hors bande de prix",
      "pt": "API de ações: rejeição explícita fora da faixa",
      "ko": "주식 API: 가격 범위 밖 주문 명시적 거부",
      "ja": "株式API：価格帯外の拒否を明示",
      "ru": "API акций: явный отказ вне ценового диапазона",
      "fa": "API سهام: رد صریح سفارش خارج از محدوده"
    },
    "summary": {
      "en": "The October 22 changelog adds HTTP 400 responses for stock limit prices outside the permitted band, with the current bound in the message. Indicative quotes expose restingLimitBound. The band is measured from the last price rather than bid/ask. Orders can still expire without a quote if a bound is unavailable or the market moves. This API change does not establish campaign-volume eligibility.",
      "zh": "10 月 22 日日志新增：股票限价超出允许区间时返回 HTTP 400，并在消息中给出当前边界；指示报价增加 restingLimitBound。区间改为以最新价格而非买卖报价计算。无法获得边界或市场变动时，订单仍可能无报价到期。此 API 更新不代表成交量符合活动资格。",
      "fr": "Le journal du 22 octobre ajoute une réponse HTTP 400 pour une limite hors bande, avec la borne actuelle. Les cotations indicatives exposent restingLimitBound. La bande utilise le dernier prix, non bid/ask. Sans borne disponible ou si le marché bouge, l’ordre peut encore expirer sans cotation. Cela ne rend pas le volume API éligible aux campagnes.",
      "pt": "O changelog de 22 de outubro adiciona HTTP 400 para limites fora da faixa, com a borda atual. Cotações indicativas expõem restingLimitBound. A faixa usa o último preço, não bid/ask. Sem limite disponível ou com mudança de mercado, a ordem ainda pode expirar sem cotação. Isso não garante elegibilidade do volume API em campanhas.",
      "ko": "10월 22일 로그는 허용 범위 밖 주식 지정가에 현재 경계를 포함한 HTTP 400을 추가합니다. 지표 호가에는 restingLimitBound가 제공되며 범위는 매수·매도 호가가 아닌 최근 가격 기준입니다. 경계를 알 수 없거나 시장이 움직이면 견적 없이 만료될 수 있습니다. API 거래량의 이벤트 자격을 의미하지 않습니다.",
      "ja": "10月22日の更新で、株式指値が許容帯外の場合、現在の境界を示すHTTP 400を返します。参考価格にrestingLimitBoundを追加。帯はbid/askではなく直近価格を基準にします。境界不明や相場変動時は見積りなしで失効する場合があります。API取引高のキャンペーン適格性を意味しません。",
      "ru": "Журнал от 22 октября добавляет HTTP 400 для лимита акций вне диапазона с текущей границей. Индикативные котировки содержат restingLimitBound. Диапазон считается от последней цены, не bid/ask. При неизвестной границе или движении рынка ордер всё ещё может истечь без котировки. Это не подтверждает участие API-оборота в акциях.",
      "fa": "گزارش ۲۲ اکتبر پاسخ HTTP 400 با مرز جاری را برای قیمت محدود خارج از محدوده اضافه می‌کند. قیمت‌های راهنما restingLimitBound دارند. محدوده از آخرین قیمت است نه bid/ask. نبود مرز یا تغییر بازار همچنان ممکن است باعث انقضای بی‌قیمت شود. این تغییر به معنی شمول حجم API در کمپین نیست."
    }
  },
  {
    "id": "binance-2026-10-22-stock-options",
    "exchange": "binance",
    "date": "2026-10-22",
    "category": "product",
    "title": {
      "en": "Binance stock options: sell covered calls and cash-secured puts",
      "zh": "币安股票期权支持卖出备兑看涨与现金担保看跌"
    },
    "summary": {
      "en": "Binance now lets users sell covered calls and cash-secured puts on stock options, with low fees and physical settlement, covering 7,000+ US stocks and ETFs.",
      "zh": "币安股票期权现支持卖出备兑看涨期权和现金担保看跌期权，费用低、实物交割，覆盖 7,000 多只美股和 ETF。"
    },
    "sourceUrl": "https://x.com/binance/status/2112989799867162899"
  },
  {
    "id": "backpack-2026-10-21-referral-mystery-box",
    "exchange": "backpack",
    "date": "2026-10-21",
    "category": "promotion",
    "sourceUrl": "https://learn.backpack.exchange/blog/mystery-box-referrals",
    "checkedAt": "2026-10-26",
    "title": {
      "en": "Referral Mystery Boxes: eligibility and deadlines",
      "zh": "邀请盲盒：资格与截止时间",
      "fr": "Boîtes de parrainage : conditions et dates",
      "pt": "Caixas por indicação: condições e prazos",
      "ko": "추천 미스터리 박스: 자격과 기한",
      "ja": "紹介ミステリーボックス：条件と期限",
      "ru": "Реферальные коробки: условия и сроки",
      "fa": "جعبه معرفی: شرایط و مهلت‌ها"
    },
    "summary": {
      "en": "Invitees must register by November 3, 23:59 UTC. Within seven days: KYC, at least $500 deposited from outside Backpack and held seven days, and $5,000 traded. Perps, spot and stocks count; stablecoin swaps do not. UK, EEA and market-maker accounts excluded. Weekly checks; both parties get a box per qualifying invite, maximum five for the referrer. $1,000 is a rare maximum, not guaranteed. Use the official quest link; eligibility through our affiliate link is unconfirmed. Equity Perps remain excluded from fee sharing.",
      "zh": "受邀者须于 11 月 3 日 23:59 UTC 前注册，并在注册后七日内完成 KYC、从 Backpack 外部入金至少 500 美元且保留七日、成交 5,000 美元。永续、现货及股票计入，稳定币兑换不计。英国、欧洲经济区及做市商账户排除。每周审核，合格邀请双方各得一盒，邀请人最多五盒。1,000 美元是罕见最高奖，非保底。使用官方任务链接；本站 Affiliate 链接是否适用未确认。Equity Perps 仍不参与手续费分享。",
      "fr": "Inscription avant le 3 novembre à 23:59 UTC. Sous sept jours : KYC, dépôt externe d’au moins 500 $ conservé sept jours et volume de 5 000 $. Perpétuels, spot et actions inclus ; swaps de stablecoins exclus. Royaume-Uni, EEE et teneurs de marché exclus. Contrôle hebdomadaire ; une boîte chacun, cinq maximum pour le parrain. 1 000 $ est un maximum rare, non garanti. Utilisez le lien de quête officiel ; compatibilité de notre lien affilié non confirmée. Equity Perps exclus du partage de frais.",
      "pt": "Cadastro até 3 de novembro, 23:59 UTC. Em sete dias: KYC, depósito externo de US$ 500 mantido sete dias e volume de US$ 5.000. Perpétuos, spot e ações contam; swaps de stablecoins não. Reino Unido, EEE e formadores de mercado excluídos. Verificação semanal; uma caixa para cada parte, até cinco para quem indica. US$ 1.000 é máximo raro, não garantido. Use o link oficial da missão; compatibilidade do nosso link afiliado não confirmada. Equity Perps sem compartilhamento de taxas.",
      "ko": "11월 3일 23:59 UTC까지 가입하고 7일 내 KYC, 외부 입금 $500 이상을 7일 보유, 거래량 $5,000을 완료해야 합니다. 무기한·현물·주식은 포함, 스테이블코인 교환은 제외됩니다. 영국·EEA·마켓메이커는 제외됩니다. 매주 심사 후 양측에 한 상자, 추천인은 최대 5개입니다. $1,000은 드문 최대액으로 보장되지 않습니다. 공식 퀘스트 링크를 사용하세요. 당사 제휴 링크 적용은 미확인입니다. Equity Perps는 수수료 공유 제외입니다.",
      "ja": "11月3日23:59 UTCまでに登録し、7日以内にKYC、外部から500ドル以上入金し7日保有、5,000ドルの取引が必要です。無期限・現物・株式は対象、ステーブルコイン交換は対象外。英国・EEA・マーケットメーカーは除外。毎週審査し双方1箱、紹介者は最大5箱。1,000ドルはまれな最高額で保証ではありません。公式クエストのリンクを使用し、当サイト紹介リンクの適用は未確認です。Equity Perpsは手数料共有対象外。",
      "ru": "Регистрация до 3 ноября 23:59 UTC. За семь дней: KYC, внешний депозит от $500 с хранением семь дней и оборот $5 000. Перпетуалы, спот и акции учитываются; обмен стейблкоинов нет. Великобритания, ЕЭЗ и маркетмейкеры исключены. Проверка еженедельно, по коробке обеим сторонам, до пяти приглашающему. $1 000 — редкий максимум без гарантии. Используйте ссылку официального задания; совместимость нашей ссылки не подтверждена. Equity Perps исключены из возврата комиссий.",
      "fa": "ثبت‌نام تا ۳ نوامبر ساعت ۲۳:۵۹ UTC. طی هفت روز: احراز هویت، واریز خارجی حداقل ۵۰۰ دلار با نگهداری هفت‌روزه و حجم معامله ۵٬۰۰۰ دلار. دائمی، اسپات و سهام شامل‌اند؛ تبدیل استیبل‌کوین خیر. بریتانیا، منطقه اقتصادی اروپا و بازارسازها مستثنا هستند. بررسی هفتگی؛ یک جعبه برای هر طرف و حداکثر پنج برای معرف. ۱٬۰۰۰ دلار حداکثر نادر است، نه تضمینی. از پیوند مأموریت رسمی استفاده کنید؛ شمول پیوند ما تأیید نشده. Equity Perps از سهم کارمزد مستثناست."
    },
    "startsAt": "2026-10-21T00:00:00Z",
    "endsAt": "2026-11-17T23:59:00Z",
    "signupEndsAt": "2026-11-03T23:59:00Z"
  },
  {
    "id": "binance-2026-10-21-five-bstocks",
    "exchange": "binance",
    "date": "2026-10-21",
    "category": "listing",
    "title": {
      "en": "Binance lists five new bStocks",
      "zh": "币安上线 5 个新 bStock"
    },
    "summary": {
      "en": "Binance listed BOTB/USDT, BRKBB/USDT, KSTRB/USDT, TMFB/USDT and VSTB/USDT bStock pairs, tradable 24/7 with 1:1 free and instant exchange for the actual stocks.",
      "zh": "币安上线 BOTB/USDT、BRKBB/USDT、KSTRB/USDT、TMFB/USDT 和 VSTB/USDT bStock 交易对，支持 24/7 交易，并可与对应真实股票 1:1 免费即时兑换。"
    },
    "sourceUrl": "https://x.com/binance/status/2112877130862174252"
  },
  {
    "id": "okx-2026-10-21-axis-perpetual",
    "exchange": "okx",
    "date": "2026-10-21",
    "category": "listing",
    "title": {
      "en": "OKX lists AXISUSDT perpetual futures",
      "zh": "OKX 上线 AXISUSDT 永续合约"
    },
    "summary": {
      "en": "AXISUSDT global perpetual futures trading is now available on OKX. AXIS (@axisrobotics) builds a self-improving data engine for Physical AI.",
      "zh": "OKX 现已上线 AXISUSDT 全球永续合约交易。AXIS（@axisrobotics）致力于打造面向物理 AI 的自我改进数据引擎。"
    },
    "sourceUrl": "https://x.com/okx/status/2112929402787135747"
  },
  {
    "id": "okx-2026-10-21-eurc-order-book",
    "exchange": "okx",
    "date": "2026-10-21",
    "category": "product",
    "title": {
      "en": "OKX integrates Circle's EURC into its unified EUR order book",
      "zh": "OKX 将 Circle 的 EURC 整合进统一欧元订单簿"
    },
    "summary": {
      "en": "OKX integrated EURC by Circle into its unified EUR order book, so EEA traders can access fiat and stablecoin liquidity through one market.",
      "zh": "OKX 将 Circle 发行的 EURC 整合进统一的欧元订单簿，欧洲经济区（EEA）用户可在同一市场获取法币与稳定币流动性。"
    },
    "sourceUrl": "https://x.com/okx/status/2112902698722816275"
  },
  {
    "id": "okx-2026-10-21-shield-us",
    "exchange": "okx",
    "date": "2026-10-21",
    "category": "product",
    "title": {
      "en": "OKX Shield launches in the US with up to $500K protection",
      "zh": "OKX Shield 在美国上线，最高提供 50 万美元保障"
    },
    "summary": {
      "en": "OKX announced the US launch of OKX Shield, an account-protection program that backs eligible customers with up to $500K against qualifying unauthorized account takeovers, at no extra cost.",
      "zh": "OKX 宣布在美国推出 OKX Shield 账户保护计划，为符合条件的用户针对合格的未授权账户盗用提供最高 50 万美元保障，不额外收费。"
    },
    "sourceUrl": "https://x.com/okx/status/2112703160380711365"
  },
  {
    "id": "binance-2026-10-20-auto-order-routing",
    "exchange": "binance",
    "date": "2026-10-20",
    "category": "product",
    "title": {
      "en": "Auto Order Routing goes live on Binance Spot",
      "zh": "币安现货上线自动订单路由"
    },
    "summary": {
      "en": "Binance Spot orders are now routed via whichever path gives the better price at routing time, with no extra Binance fee for the currency conversion. It is live on eligible U, USD, USD1 and USDC-quoted pairs, with more to follow.",
      "zh": "币安现货订单现会自动选择路由时价格更优的路径成交，币安不对其中的币种转换额外收费。目前支持符合条件的 U、USD、USD1 和 USDC 计价交易对，后续将扩展。"
    },
    "sourceUrl": "https://x.com/binance/status/2112378280242258058"
  },
  {
    "id": "tokenized-uvxy",
    "exchange": "backpack",
    "date": "2026-10-17",
    "category": "listing",
    "title": {
      "en": "Backpack announces tokenized UVXY on Solana",
      "zh": "Backpack 公布 Solana 上的代币化 UVXY"
    },
    "summary": {
      "en": "The October 17 announcement adds a tokenized volatility-linked product. It is a leveraged ETF exposure, not a cash-like holding.",
      "zh": "10 月 17 日官方公布新增波动率相关代币化产品。这是杠杆 ETF 敞口，不是现金类资产。"
    },
    "sourceUrl": "https://learn.backpack.exchange/blog/tokenized-proshares-ultra-vix-short-term-futures-etf-uvxy"
  },
  {
    "id": "backpack-ai-search",
    "exchange": "backpack",
    "date": "2026-10-16",
    "category": "product",
    "title": {
      "en": "AI Search: find markets in your own words",
      "zh": "AI Search：用自然语言发现市场"
    },
    "summary": {
      "en": "Backpack’s new guide explains natural-language search across stocks, crypto, perpetuals and Earn, with follow-up filters and saved watchlists.",
      "zh": "官方新指南介绍如何用自然语言搜索股票、加密资产、永续与 Earn，并通过追问筛选和保存自选列表。"
    },
    "sourceUrl": "https://learn.backpack.exchange/articles/backpack-ai-search"
  },
  {
    "id": "okx-2026-10-16-flexible-loans",
    "exchange": "okx",
    "date": "2026-10-16",
    "category": "product",
    "title": {
      "en": "OKX introduces Flexible Loans in USDC",
      "zh": "OKX 推出 USDC 灵活借贷"
    },
    "summary": {
      "en": "OKX Flexible Loans let users borrow up to 500,000 USDC against their crypto at about 3% a year, with VIP limits up to 4.5M USDC.",
      "zh": "OKX 灵活借贷支持以加密资产抵押借入最多 50 万 USDC，年利率约 3%，VIP 额度最高 450 万 USDC。"
    },
    "sourceUrl": "https://x.com/okx/status/2111117464721371318"
  },
  {
    "id": "stock-limit-orders",
    "exchange": "backpack",
    "date": "2026-10-16",
    "category": "product",
    "title": {
      "en": "Stock API limit orders now support 24-hour expiry",
      "zh": "股票 API 限价单有效期延长至 24 小时"
    },
    "summary": {
      "en": "The October 16 API changelog extends stock limit order expiry from ten minutes to 24 hours.",
      "zh": "10 月 16 日 API 更新日志将股票限价单最长有效期从十分钟延长至 24 小时。"
    },
    "sourceUrl": "https://docs.backpack.exchange/#changelog"
  },
  {
    "id": "binance-2026-10-15-flexible-products-apr",
    "exchange": "binance",
    "date": "2026-10-15",
    "category": "promotion",
    "title": {
      "en": "Binance brings back U Flexible Products bonus APR with VIP tiers",
      "zh": "币安 U 活期产品额外年化奖励回归，VIP 分档"
    },
    "summary": {
      "en": "Binance's U Flexible Products bonus APR is back: 5% for regular users (8K U tier), 5% for VIP 1-3 (300K U tier) and 6% for VIP 4-9 (500K U tier).",
      "zh": "币安 U 活期产品额外年化奖励回归：普通用户 5%（8K U 档），VIP 1-3 为 5%（300K U 档），VIP 4-9 为 6%（500K U 档）。"
    },
    "sourceUrl": "https://x.com/binance/status/2110566347528671301"
  },
  {
    "id": "binance-2026-10-14-delist-epic-quick",
    "exchange": "binance",
    "date": "2026-10-14",
    "category": "listing",
    "title": {
      "en": "Binance to delist EPIC and QUICK on Oct 28",
      "zh": "币安将于 10 月 28 日下架 EPIC 和 QUICK"
    },
    "summary": {
      "en": "Binance announced it will delist EPIC and QUICK on 2026-10-28.",
      "zh": "币安宣布将于 2026 年 10 月 28 日下架 EPIC 和 QUICK。"
    },
    "sourceUrl": "https://x.com/binance/status/2110250033874690086"
  },
  {
    "id": "unpack-real-stocks-week-3",
    "exchange": "backpack",
    "date": "2026-10-14",
    "category": "promotion",
    "title": {
      "en": "Unpack Real Stocks · Week 3",
      "zh": "Unpack Real Stocks 美股盲盒 · 第三周"
    },
    "summary": {
      "en": "Opt in before trading. The first mystery box requires $10,000 of eligible volume. Rewards vary; $1,000 is the rare maximum, not a guaranteed payout.",
      "zh": "交易前需先报名，首个盲盒门槛为 10,000 美元有效成交额。奖励随机，1,000 美元是罕见最高奖励，不是保底。"
    },
    "sourceUrl": "https://learn.backpack.exchange/blog/unpack-real-stocks-week-3",
    "startsAt": "2026-10-14T00:00:00Z",
    "endsAt": "2026-10-20T23:59:00Z",
    "checkedAt": "2026-10-26"
  },
  {
    "id": "binance-2026-10-13-x402",
    "exchange": "binance",
    "date": "2026-10-13",
    "category": "product",
    "title": {
      "en": "Binance x402 links AI agents to on-chain payments",
      "zh": "币安推出 x402，连接 AI 代理与链上支付"
    },
    "summary": {
      "en": "Binance x402 offers programmable payments for AI agents on BNB Chain, settled through Binance Pay, using self-custodied USDT with no cards and no gas.",
      "zh": "Binance x402 为 AI 代理提供基于 BNB Chain 的可编程支付，通过 Binance Pay 结算，使用自托管 USDT，无需银行卡、无需 Gas。"
    },
    "sourceUrl": "https://x.com/binance/status/2110012238295629893"
  },
  {
    "id": "backpack-2026-10-12-nakagawa-head-of-strategy",
    "exchange": "backpack",
    "date": "2026-10-12",
    "category": "other",
    "title": {
      "en": "Daisuke Nakagawa joins Backpack Japan as Head of Strategy",
      "zh": "中川大辅加入 Backpack Japan 任战略主管"
    },
    "summary": {
      "en": "Backpack appointed Daisuke Nakagawa as Head of Strategy and Corporate Development at Backpack Japan. He previously served as COO of Kraken Japan and Binance Japan, where he led licensing efforts and exchange operations.",
      "zh": "Backpack 任命中川大辅（Daisuke Nakagawa）为 Backpack Japan 战略与企业发展主管。他曾任 Kraken Japan 和 Binance Japan 的 COO，负责牌照申请与交易所运营。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2109617491760803938"
  },
  {
    "id": "backpack-2026-10-11-google-apple-sign-in",
    "exchange": "backpack",
    "date": "2026-10-11",
    "category": "product",
    "title": {
      "en": "Backpack adds Google and Apple sign-in",
      "zh": "Backpack 支持 Google 和 Apple 账户登录"
    },
    "summary": {
      "en": "Users can now sign up for or log in to Backpack with their Google or Apple account.",
      "zh": "用户现在可以使用 Google 或 Apple 账户注册或登录 Backpack。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2109154524065886401"
  },
  {
    "id": "backpack-2026-10-07-mystery-box-10k",
    "exchange": "backpack",
    "date": "2026-10-07",
    "category": "promotion",
    "title": {
      "en": "Unpack Real Stocks: first Mystery Box now unlocks at $10K volume",
      "zh": "「开箱真股票」活动：首个神秘盒现以 1 万美元交易量解锁"
    },
    "summary": {
      "en": "In Backpack's Unpack Real Stocks campaign, the first Mystery Box now unlocks at $10K trading volume. Every box holds a real US stock reward worth up to $1,000.",
      "zh": "在 Backpack「开箱真股票」活动中，首个神秘盒现在交易量达到 1 万美元即可解锁。每个盒子内含价值最高 1,000 美元的真实美股奖励。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2107670148408922385"
  },
  {
    "id": "okx-2026-10-07-strategic-investment",
    "exchange": "okx",
    "date": "2026-10-07",
    "category": "other",
    "title": {
      "en": "OKX announces strategic investment at $25B pre-money valuation",
      "zh": "OKX 宣布获战略投资，投前估值 250 亿美元"
    },
    "summary": {
      "en": "OKX announced a strategic investment from Circle, QRT, Ripple and SC Ventures by Standard Chartered at a $25 billion pre-money valuation.",
      "zh": "OKX 宣布获得 Circle、QRT、Ripple 及渣打银行旗下 SC Ventures 的战略投资，投前估值 250 亿美元。"
    },
    "sourceUrl": "https://x.com/okx/status/2107512457447272675"
  },
  {
    "id": "okx-2026-10-07-tokenized-securities-venue",
    "exchange": "okx",
    "date": "2026-10-07",
    "category": "regulatory",
    "title": {
      "en": "OKXICE submits Tokenized Securities Venue application",
      "zh": "OKXICE 已提交代币化证券交易场所申请"
    },
    "summary": {
      "en": "OKX said the OKXICE joint venture had submitted its TSV (Tokenized Securities Venue) application, and OKXICE Co-Chair and former New York Governor Andrew Cuomo spoke at OKX Now about the venture.",
      "zh": "OKX 表示，OKXICE 合资公司已提交 TSV（代币化证券交易场所）申请；OKXICE 联席主席、前纽约州州长 Andrew Cuomo 在 OKX Now 上谈及该合资项目。"
    },
    "sourceUrl": "https://x.com/okx/status/2107848700944896154"
  },
  {
    "id": "backpack-2026-10-06-near-spot-perps",
    "exchange": "backpack",
    "date": "2026-10-06",
    "category": "listing",
    "title": {
      "en": "Backpack expands NEAR support: spot, native USDC and perps",
      "zh": "Backpack 扩展 NEAR 支持：现货、原生 USDC 及永续合约"
    },
    "summary": {
      "en": "Backpack added NEAR spot trading with native USDC support, plus NEAR perpetuals.",
      "zh": "Backpack 上线 NEAR 现货交易并支持原生 USDC，同时上线 NEAR 永续合约。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2107441617955373372"
  },
  {
    "id": "backpack-2026-10-06-vip-maker-fees",
    "exchange": "backpack",
    "date": "2026-10-06",
    "category": "fees",
    "title": {
      "en": "Backpack VIP program upgraded: maker fees as low as 0%",
      "zh": "Backpack VIP 计划升级：Maker 费率低至 0%"
    },
    "summary": {
      "en": "Backpack VIP can now be qualified through asset balance, BP staking or trading activity. Benefits include up to 6.5% APY on USD collateral, maker fees as low as 0% and zero fees on global wire transfers.",
      "zh": "Backpack VIP 现可通过资产余额、BP 质押或交易量获得资格。权益包括 USD 抵押品最高 6.5% 年化收益、Maker 费率低至 0%、全球电汇零手续费。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2107396627241775399"
  },
  {
    "id": "okx-2026-10-06-okx-money",
    "exchange": "okx",
    "date": "2026-10-06",
    "category": "product",
    "title": {
      "en": "OKX unveils OKX Money digital dollar wallet",
      "zh": "OKX 发布数字美元钱包 OKX Money"
    },
    "summary": {
      "en": "Unveiled at OKX Now, OKX Money is a digital dollar wallet to save, earn, send and spend with no conversion fees.",
      "zh": "OKX 在 OKX Now 大会上发布 OKX Money，这是一款数字美元钱包，可储蓄、赚取收益、转账和消费，且无兑换费用。"
    },
    "sourceUrl": "https://x.com/okx/status/2107335039264415876"
  },
  {
    "id": "binance-2026-10-03-lite-loan-fee",
    "exchange": "binance",
    "date": "2026-10-03",
    "category": "fees",
    "title": {
      "en": "Binance Lite Loan service fee cut 50% to 0.5%",
      "zh": "币安 Lite Loan 服务费减半至 0.5%"
    },
    "summary": {
      "en": "For a limited time, Binance Lite Loan lets users borrow up to 1,000 USDT against BTC at a 0.5% service fee (down from 1%), with no price-triggered liquidation for 30 days while the BTC keeps earning Simple Earn rewards.",
      "zh": "限时期间，币安 Lite Loan 支持以 BTC 抵押借入最多 1,000 USDT，服务费由 1% 降至 0.5%，30 天内不会因价格触发清算，抵押的 BTC 仍可获得简单赚币收益。"
    },
    "sourceUrl": "https://x.com/binance/status/2106353878174167204"
  },
  {
    "id": "backpack-2026-10-02-ai-search",
    "exchange": "backpack",
    "date": "2026-10-02",
    "category": "product",
    "title": {
      "en": "Backpack introduces AI Search",
      "zh": "Backpack 推出 AI 搜索"
    },
    "summary": {
      "en": "Backpack AI Search lets users find stocks, strategies or market conditions in plain words, with one search bar across stocks, crypto, perps and Earn.",
      "zh": "Backpack AI 搜索支持用自然语言查找股票、策略或市场状况，一个搜索栏覆盖股票、加密货币、永续合约和理财。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2105833764933029966"
  },
  {
    "id": "backpack-2026-09-29-rates-dashboard",
    "exchange": "backpack",
    "date": "2026-09-29",
    "category": "product",
    "title": {
      "en": "Backpack launches Rates dashboard and US Treasury ETF trading",
      "zh": "Backpack 推出利率看板并支持美国国债 ETF 交易"
    },
    "summary": {
      "en": "Backpack introduced a Rates dashboard to monitor live yields, inflation, the debasement trade and market-moving events, alongside trading of US Treasury ETFs.",
      "zh": "Backpack 推出利率（Rates）看板，可追踪实时收益率、通胀、货币贬值交易及影响市场的事件，并可交易美国国债 ETF。"
    },
    "sourceUrl": "https://x.com/Backpack/status/2104872721863815637"
  },
  {
    "id": "okx-2026-09-29-ai-builder-program",
    "exchange": "okx",
    "date": "2026-09-29",
    "category": "promotion",
    "title": {
      "en": "OKX AI Builder Program: earn 35% of net trading fees",
      "zh": "OKX AI Builder 计划：可获 35% 净交易手续费分成"
    },
    "summary": {
      "en": "Builders using Agent Trade Kit or their own stack can attach a Builder Code to orders and, once approved, earn 35% of net trading fees, or up to 50% for invited builders.",
      "zh": "开发者可使用 Agent Trade Kit 或自有技术栈，在订单中附加 Builder Code，审核通过后可获得 35% 的净交易手续费分成，受邀开发者最高 50%。"
    },
    "sourceUrl": "https://x.com/okx/status/2104775676331204953"
  },
  {
    "id": "binance-2026-09-24-list-hype",
    "exchange": "binance",
    "date": "2026-09-24",
    "category": "listing",
    "title": {
      "en": "Binance to list Hyperliquid (HYPE) with Seed Tag",
      "zh": "币安将上线 Hyperliquid (HYPE)，并加注种子标签"
    },
    "summary": {
      "en": "Binance announced it will list Hyperliquid (HYPE) with the Seed Tag applied.",
      "zh": "币安宣布将上线 Hyperliquid（HYPE），并为其加注种子标签（Seed Tag）。"
    },
    "sourceUrl": "https://x.com/binance/status/2103026710585438412"
  }
];
