/** Credibility callouts shown under the hero card. Written as we. */
export const serviceProofs: Record<string, string> = {
  "ai-cost-reduction":
    "At Xaibridge we took one organisation's token use from ~100B to ~10B a month through routing, caching, quantization and a tighter harness, for the same output, and trained 500+ engineers and client teams on the way of working behind it.",
  "infrastructure-cost-reduction":
    "The live trade-evaluation pipeline we run costs $125.90 a month across six single-vCPU instances, a managed database and a managed cache, and it does not move when the trade count does. It handles 100,000 accounts with 0.033% of requests rejected.",
  "workflow-agents":
    "The trade-evaluation engine we delivered replaced manual review of millions of accounts: the review team went from about 1,023 people to 5, at $0.24 a user instead of $5-10.",
  "business-in-your-chat":
    "We wire MCP tools so founders and ops leads can ask their own CRM, database and desks from ChatGPT or Claude, without pasting rows into chat.",
  "private-ai":
    "We put private models on customer hardware for work that cannot leave the building, with evals against their own cases before anything goes live.",
  "fine-tuned-small-models":
    "We train small models on one narrow task so they beat a large rented model on that job and cost almost nothing to run afterwards.",
  "fast-delivery":
    "We ship a working MVP in seven days when one decision-maker is available: real code in your repo, not a throwaway prototype.",
  "ai-bots-and-agents":
    "We ship support and sales bots grounded in your own documents, with evals and human handoff so they do not invent answers.",
  "prop-firm-platform":
    "At Xaibridge we built end-to-end infrastructure for up to 15 prop-trading firms, on an architecture carrying 1M+ users. Evaluation work went from 1K to 1M+ evaluations an hour, cost per user from $5-10 to $0.24, and a review team of about 1,023 people down to 5.",
  "trading-stack":
    "We wire MT4, MT5 and other platforms into firm dashboards and desks so risk, support and product all read the same live feed.",
  "trading-evaluation-engine":
    "We build engines that judge every account against your rules, store the figures behind every verdict, and re-run a whole firm without a maintenance window.",
  "trading-automation":
    "We ship automation inside the platform you already use, with risk logic written once and reused across MT4, MT5, cTrader and the rest.",
  "copy-trading":
    "We deliver master-to-follower and reverse copy, plus detection when your rules forbid accounts copying each other.",
  "risk-desk":
    "We put live exposure on one screen with the buttons to act before the loss lands, on firms whose trade feed already reaches their own systems.",
  "mt4-mt5-fleet-operations":
    "We keep fleets of MT4 and MT5 terminals alive in production: one per account, in containers, recovering on their own.",
  "payout-engine":
    "We ship payout flows requested against live equity, approved by staff, paid, and reconciled against your own book.",
  "payments-payouts-kyc":
    "We wire checkout, payouts and identity as one path, including cases where KYC cost dropped from ~$3 a verification to ~$0.001 at high volume.",
  "payment-gateways":
    "We wire Stripe, Paddle, PayPal and similar providers into the product so order, access and webhooks land in one transaction.",
  "crypto-payments":
    "We take USDT, USDC, BTC and the rest with settlement and rate traps handled rather than discovered in support.",
  "payment-gateway-build":
    "We build the gateway itself when volume and control justify owning the rails: crypto end to end, and card as orchestration over a licensed acquirer.",
  "forex-broker-platform":
    "We deliver client areas, staff desks and public sites for brokers that need more than a brochure page.",
  "crm-admin-desks":
    "At Xaibridge these are the desks behind fintech, healthcare and operations teams, on an architecture carrying 1M+ users.",
  ecommerce:
    "We ship catalog, checkout and the orders desk behind them so stock, refunds and failed charges stay with staff instead of engineering tickets.",
  "social-media-marketing":
    "We run presence and paid for brands that need to show up where buyers already scroll: LinkedIn, Meta, X and review surfaces, with creatives and reporting tied to real leads rather than empty reach.",
  "online-reputation-management":
    "We keep Trustpilot, G2, Google and Facebook reviews under one desk: profiles claimed, review asks after delivery, and replies that protect the brand before a one-star post becomes the first thing a buyer sees.",
  "real-estate-market":
    "We ship listing sites, 3D presentations and architecture showcases so agents and developers sell the space on screen first, with funnels that hand the desk serious, mature leads instead of empty form fills.",
  "company-and-banking":
    "We handle UK limited and US LLC registration paths, then the bank and processor pack that usually stalls a launch.",
  "any-ai-problem":
    "Two years of this work at Xaibridge comes to about $102M of client cost removed on our maths: token bills, infrastructure underneath, and per-user vendors replaced by something built in house.",
};
