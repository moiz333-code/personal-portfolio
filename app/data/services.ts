export type ServiceDetail = {
  slug: string;
  title: string;
  summary: string;
  timeline: string;
  icon:
    | "trending-down"
    | "server"
    | "workflow"
    | "smartphone"
    | "cpu"
    | "brain"
    | "timer"
    | "bot"
    | "trophy"
    | "candlestick"
    | "gauge"
    | "zap"
    | "copy"
    | "radar"
    | "server-cog"
    | "banknote"
    | "shield-check"
    | "credit-card"
    | "bitcoin"
    | "wallet"
    | "building-2"
    | "layout-dashboard"
    | "shopping-cart"
    | "landmark"
    | "lightbulb"
    | "share-2"
    | "star"
    | "house";
  color: string;
  why: string;
  build: string[];
  ships: string[];
  stack: string[];
  next: string;
};

export const services: ServiceDetail[] = [
  {
    slug: "ai-cost-reduction",
    title: "AI Cost Reduction",
    summary:
      "The same output on a much smaller bill, plus the environment and team practice that keep it down after delivery.",
    timeline:
      "About two weeks to a measured bill and the routing that removes the obvious half. Setting up one person on their own is about a week.",
    icon: "trending-down",
    color: "#7C4DA8",
    why: "Most large AI bills are one model doing every task, called more often than anyone measured, on prompts nobody has read in months. The spend looks like scale and is usually waste. We measure first, then cut the waste without changing the output.",
    build: [
      "Measurement first: what is being spent, on which call path, for which feature.",
      "Routing so the largest model only sees the requests that actually need it.",
      "Caching on the parts of a prompt that never change.",
      "Smaller models fine-tuned or quantized for narrow tasks, run cheaper where that pays.",
      "A harness that stops re-sending context it already sent.",
      "Per-feature cost reporting so the next increase is visible before the invoice.",
    ],
    ships: [
      "A measured breakdown of current spend",
      "Routing layer with fallbacks",
      "Prompt and response caching",
      "Working environment and model access",
      "Prompting and context guide for your work",
      "Per-feature cost reporting",
    ],
    stack: [
      "Python",
      "TypeScript",
      "Quantization",
      "GPU Inference",
      "Groq",
      "Gemini",
      "Hugging Face",
      "Claude Code",
      "Cursor",
      "MCP",
      "Evals",
      "GitHub Actions",
    ],
    next: "Bring a month of usage and half an hour. We will tell you where the money is going and what we would change first.",
  },
  {
    slug: "infrastructure-cost-reduction",
    title: "Infrastructure Cost Reduction",
    summary:
      "The other half of the bill. Servers, databases and queues sized for the load you actually have, on a cost that stops being multiplied by your volume.",
    timeline:
      "About two weeks to a measured bill and the changes that remove the obvious half. Reshaping the architecture underneath is a separate estimate, usually three to four weeks.",
    icon: "server",
    color: "#2F7A62",
    why: "Most cloud bills grow with usage because of how the system was shaped, not because of how much work it does. Instances were sized for a spike that happened once. We right-size the stack to real load and keep headroom where it matters.",
    build: [
      "Measurement first: where the money goes, per service, per feature, per request.",
      "Off per-execution pricing where that is the shape of the problem.",
      "Instances right-sized against what the load actually is.",
      "Queues instead of more machines for bursty work.",
      "Managed services chosen on real connection count and working set.",
      "Connection pooling and a per-feature cost figure afterwards.",
    ],
    ships: [
      "A measured breakdown of the current bill, per service and per feature",
      "The resized and reshaped infrastructure, deployed",
      "Queue architecture where bursts were being paid for as capacity",
      "A before and after cost figure, with the load it was measured at",
      "Cost alerting and a note on what to watch as you grow",
    ],
    stack: ["AWS", "Cloudflare", "Postgres", "Redis", "Docker", "Queues"],
    next: "Bring a month of billing and half an hour. We will tell you whether the saving is a settings change or a rebuild.",
  },
  {
    slug: "workflow-agents",
    title: "Agents for Daily Work",
    summary:
      "Your CRM, your database and your internal tools reachable by AI through MCP, and agents on top of them doing the work your team does by hand.",
    timeline:
      "About two weeks for a first MCP server over one system, then about three more for one task running end to end with a review queue behind it.",
    icon: "workflow",
    color: "#2C7A7B",
    why: "Most operations teams have one job done by hand a few hundred times a day. An agent cannot take any of it over until it can reach the real systems, and pasting rows into a chat window neither scales nor keeps your data where it belongs.",
    build: [
      "MCP servers over the systems that hold the answers: databases, CRM, or internal APIs.",
      "Tools shaped around the questions people actually ask, scoped by role.",
      "An agent that runs those steps end to end, with rules staff can read and change.",
      "A confidence line: above it the agent finishes, below it a person gets the case with reasoning.",
      "Evals built from your own past cases before production.",
      "A measured before and after: cases an hour, cost per case, how many still needed a person.",
    ],
    ships: [
      "The MCP servers and their tool definitions",
      "Setup for the clients your team already uses",
      "Scoped credentials, with read and write paths kept separate",
      "The agent and the rules it applies",
      "Eval set from your own past cases",
      "Review queue for anything under the confidence line",
    ],
    stack: ["MCP", "Claude", "ChatGPT", "Postgres", "CRM", "Evals"],
    next: "Show us the one task done by hand a few hundred times a day. That is usually the first agent.",
  },
  {
    slug: "business-in-your-chat",
    title: "Your Business, Inside ChatGPT or Claude",
    summary:
      "Custom MCP servers, CLIs and small tools so you can ask your own business a question, or tell it to do something, from the assistant already on your phone.",
    timeline:
      "About a week to the first useful question answered from your phone. Two to three weeks for a set of tools that covers the things you check daily.",
    icon: "smartphone",
    color: "#3D3F8F",
    why: "Opening five tabs to answer one business question is slow. Your assistant should reach your systems directly, with scoped tools and a clear audit trail.",
    build: [
      "MCP servers and CLIs over the systems you check every day.",
      "Read tools first, then write tools with approval where it matters.",
      "Setup so ChatGPT, Claude, or your desktop client can use the same tools.",
      "Credentials scoped so support cannot touch payouts.",
      "A short guide for the questions that now have a one-line answer.",
    ],
    ships: [
      "Working tools in the assistant you already use",
      "Scoped credentials and audit log",
      "Phone and desktop setup for the people who need it",
      "A list of the daily questions that now answer in chat",
    ],
    stack: ["MCP", "Claude", "ChatGPT", "CLI", "Postgres", "APIs"],
    next: "Tell us the three questions you open five tabs to answer. That becomes the first tool set.",
  },
  {
    slug: "private-ai",
    title: "Private AI & Custom Models",
    summary: "Your own model, on your own hardware, with nothing leaving the building.",
    timeline:
      "Around four weeks to a private model answering on your own hardware, once there is one task and a set of real cases to test it against.",
    icon: "cpu",
    color: "#8C4A6B",
    why: "Some data cannot leave the building. A rented API is the wrong shape when compliance, latency, or unit cost demand a model you own and run yourself.",
    build: [
      "One clear task and a set of real cases to judge quality.",
      "Model choice and quantization sized for your hardware.",
      "Serving stack on machines you control.",
      "Eval loop so quality is measured, not assumed.",
      "Ops notes for restart, update, and failover.",
    ],
    ships: [
      "Private model answering on your hardware",
      "Eval results against your own cases",
      "Serving and monitoring setup",
      "Runbook for your team",
    ],
    stack: ["vLLM", "Ollama", "CUDA", "Quantization", "Evals", "Docker"],
    next: "Name the one task that must stay private. We scope the model and the hardware against that.",
  },
  {
    slug: "fine-tuned-small-models",
    title: "Fine-Tuned Small Models",
    summary:
      "A small model trained on your one task, which beats a large rented one at it and costs almost nothing to run afterwards.",
    timeline:
      "About three weeks to a trained model beating the hosted one on your own evals, where there is labelled history to work from. Four to five if the dataset has to be built first.",
    icon: "brain",
    color: "#17697D",
    why: "A large rented model is expensive when the job is narrow. A small model trained on your cases often wins on quality and cost for that one task.",
    build: [
      "Dataset from your labelled history, or built with you if it does not exist yet.",
      "Fine-tune of a small model on that single task.",
      "Eval set that proves it beats the hosted baseline.",
      "Serving path that keeps unit cost near zero.",
      "Fallback to a larger model only when confidence is low.",
    ],
    ships: [
      "Trained small model for your task",
      "Eval report against the hosted baseline",
      "Serving setup and fallback rules",
      "Retrain notes for the next data batch",
    ],
    stack: ["Fine-tuning", "LoRA", "Evals", "Python", "Inference"],
    next: "Share a sample of labelled cases. We will say whether fine-tuning pays before any training starts.",
  },
  {
    slug: "fast-delivery",
    title: "Fast Delivery",
    summary: "A working MVP in 7 days, and a date we beat rather than miss.",
    timeline: "7 days to a working MVP. Each slice after that gets its own date.",
    icon: "timer",
    color: "#7A8C2E",
    why: "What usually kills a small build is not the engineering. It is a week waiting on a decision, and a scope that grew while nobody was looking. We would rather put something real in front of you in a week than be right about all of it in three months.",
    build: [
      "Seven days to an MVP that runs: the path a user takes, the data behind it, deployed somewhere you can open it.",
      "One scope agreed on day one. Anything added after that moves the date.",
      "Progress you can open yourself every day.",
      "Real code in your repository, not a throwaway prototype.",
    ],
    ships: [
      "A deployed MVP at the end of week one",
      "Repository and deployment in your own accounts",
      "The written scope, and what was cut from it",
      "What the next slice would take",
      "Handover session",
    ],
    stack: ["Next.js", "Postgres", "Deploy", "Auth"],
    next: "If you can make decisions on day one, we can put a working path in front of you in a week.",
  },
  {
    slug: "ai-bots-and-agents",
    title: "AI Bots & Agent Harnesses",
    summary:
      "Support and sales bots that answer from your own documents, with the evals and the handoff that stop them inventing.",
    timeline:
      "About four weeks to a bot on one channel that answers from your docs and hands off. Each extra channel is roughly a week.",
    icon: "bot",
    color: "#D97757",
    why: "Generic chatbots guess. We ground bots in your documents, add handoff to humans, and keep a review loop so quality holds.",
    build: [
      "Knowledge base from your docs, FAQs, and product data.",
      "Agent harness with clear handoff to a person.",
      "Eval set so answers are tested before launch.",
      "Channel setup for web chat, WhatsApp, or email.",
      "Review gates so invented answers do not ship quietly.",
    ],
    ships: [
      "Live bot on one channel",
      "Documented knowledge sources",
      "Handoff rules",
      "Eval checklist for ongoing quality",
    ],
    stack: ["Claude", "MCP", "RAG", "WhatsApp", "Email", "Evals"],
    next: "Send the top 20 questions customers ask. That becomes the first bot brief.",
  },
  {
    slug: "prop-firm-platform",
    title: "Prop Firm Platform",
    summary:
      "A funded-trader firm that can sell a challenge, judge it against live equity and pay the trader who passes.",
    timeline:
      "Around eight weeks to a firm that can sell a challenge, judge it and pay a trader. The engine on its own, running rules against a platform you already have, is about four.",
    icon: "trophy",
    color: "#3E6B5A",
    why: "Most firms rent this whole thing. The rules you can write and the data you can read are whatever the vendor decided. We build the path from challenge purchase to payout as one system you own.",
    build: [
      "Challenge phases, profit targets, drawdown, and rules as rows rather than branches in code.",
      "Evaluation engine reading live equity so a breach is called when it happens.",
      "Every verdict stored with the numbers behind it.",
      "Trader portal and staff desk for accounts, stages, and re-opens.",
      "Challenge checkout and the activation path after a pass.",
      "Payout request queue tied to live equity.",
    ],
    ships: [
      "Trader portal",
      "Staff desk",
      "Challenge checkout and activation",
      "Evaluation engine and rule schema",
      "Verdict history with inputs behind each one",
      "Payout request queue",
      "Deployment, runbook and handover",
    ],
    stack: ["MT4/MT5", "Rules engines", "Postgres", "Payments", "Dashboards"],
    next: "Share your challenge rules and current stack. We scope the first version that can sell and judge.",
  },
  {
    slug: "trading-stack",
    title: "Trading Stack",
    summary:
      "MT4 and MT5 wired into your dashboards and your desk, and cTrader or Match-Trader where your firm already runs one.",
    timeline:
      "Around four weeks for the first platform wired end to end. Each platform after that is closer to two.",
    icon: "candlestick",
    color: "#4E7A28",
    why: "Trading data stuck inside a terminal does not help risk, support, or product. We wire the platform into the desks and dashboards your team already uses.",
    build: [
      "Ingest from MT4, MT5, and other platforms you already run.",
      "Live metrics and positions on your own dashboards.",
      "Staff desk views for accounts, orders, and equity.",
      "APIs so rules, risk, and payouts can read the same feed.",
      "Clear mapping so a second platform reuses the same desk.",
    ],
    ships: [
      "Live feed from the first platform",
      "Dashboards and desk screens",
      "APIs for downstream systems",
      "Runbook for reconnect and backfill",
    ],
    stack: ["MT4", "MT5", "cTrader", "Match-Trader", "Postgres", "WebSockets"],
    next: "Tell us which platforms you already run. We wire the first one end to end.",
  },
  {
    slug: "trading-evaluation-engine",
    title: "Trading Evaluation Engine",
    summary:
      "One engine that judges every account against your rules, stores the figures behind every verdict, and can re-run a whole firm without a maintenance window.",
    timeline:
      "About four weeks for the engine judging one platform's accounts end to end, against a platform you already have.",
    icon: "gauge",
    color: "#5A6B8C",
    why: "Manual review does not scale, and neither does the first engine that replaces it when database round trips become the ceiling. We build an engine that judges live, stores the proof, and can replay without downtime.",
    build: [
      "Rules as data: profit targets, drawdown, daily loss, consistency, minimum days.",
      "Live equity reads instead of nightly exports.",
      "Verdict records with the numbers used to make them.",
      "Scheduler for one account, a firm, or a date-range backfill.",
      "Throughput measured on your own data.",
    ],
    ships: [
      "Working evaluation engine",
      "Rule schema and admin screens",
      "Verdict history",
      "Backfill and replay tooling",
      "Load numbers on your data",
    ],
    stack: ["Rules engines", "Postgres", "Redis", "Queues", "MT4/MT5"],
    next: "Share the rules you judge by today. We map the engine that can re-run them at scale.",
  },
  {
    slug: "trading-automation",
    title: "Trading Automation & Algo Execution",
    summary:
      "Automation that runs inside the platform you already use: MT4, MT5, cTrader, Match-Trader, DXtrade, TradeLocker, TradingView, IronBeam, Rithmic, NinjaTrader, Tradovate or WealthCharts.",
    timeline:
      "About three weeks for automation running live on one platform. Each platform after that is closer to two, because the risk logic is already written and only the order path changes.",
    icon: "zap",
    color: "#B5483C",
    why: "Algos fail when risk logic and order paths are bolted on separately. We build automation that runs inside the platform you already use, with risk written once and reused.",
    build: [
      "Strategy and risk logic written once.",
      "Order path for the platform you already use.",
      "Guards for size, drawdown, and session windows.",
      "Logging so every order decision can be replayed.",
      "A second platform later with the same risk core.",
    ],
    ships: [
      "Live automation on one platform",
      "Risk guards and session rules",
      "Order and decision logs",
      "Ops checklist for start, stop, and pause",
    ],
    stack: ["MT4", "MT5", "cTrader", "TradingView", "Risk logic", "APIs"],
    next: "Name the platform and the strategy shape. We scope the first live path.",
  },
  {
    slug: "copy-trading",
    title: "Copy Trading & Trade Copiers",
    summary:
      "A copier that mirrors one account onto many, the reverse version that takes the other side, and the detection that catches accounts copying each other when your rules forbid it.",
    timeline:
      "About three weeks for a copier running live on one platform. Each platform after that is closer to two. Detection on its own, against a feed you already have, is about a week.",
    icon: "copy",
    color: "#56729E",
    why: "Copying without latency control, sizing rules, and reverse-copy options creates disputes. Detection matters when your challenge rules forbid mirroring.",
    build: [
      "Master-to-follower copy with sizing and slippage controls.",
      "Reverse copy where your product needs the other side.",
      "Detection against a live feed when rules forbid copying.",
      "Staff screens to pause, remap, or investigate a follower.",
      "Logs that settle a dispute in minutes.",
    ],
    ships: [
      "Live copier on one platform",
      "Reverse-copy option if needed",
      "Detection against your feed",
      "Staff controls and dispute logs",
    ],
    stack: ["MT4", "MT5", "Copy engine", "Postgres", "Alerts"],
    next: "Tell us whether you need mirror, reverse, detection, or all three. We start with the path that unblocks sales.",
  },
  {
    slug: "risk-desk",
    title: "Real-Time Risk Desk",
    summary:
      "What your firm is exposed to right now, on one screen, with the buttons to do something about it before the loss lands.",
    timeline:
      "About four weeks to a desk showing live exposure with alerts and the buttons to act on them, on a firm whose trade feed already reaches your own systems.",
    icon: "radar",
    color: "#8E2F2F",
    why: "Risk that arrives as a morning report is already late. Staff need live exposure and the buttons to act before the loss lands.",
    build: [
      "Live exposure by account, group, and firm.",
      "Alerts on thresholds you set.",
      "Action buttons: stop, flatten, pause, or flag for review.",
      "Audit trail on every risk action.",
      "Views sized for the people who watch the book all day.",
    ],
    ships: [
      "Live risk desk",
      "Alert rules",
      "Action controls with audit trail",
      "Handover for the risk team",
    ],
    stack: ["WebSockets", "Postgres", "Alerts", "Dashboards", "MT4/MT5"],
    next: "If your trade feed already reaches your systems, we can put a live desk in front of risk in about four weeks.",
  },
  {
    slug: "mt4-mt5-fleet-operations",
    title: "MT4 & MT5 Fleet Operations",
    summary:
      "Keeping a fleet of MT4 and MT5 terminals alive in production: one per account, in containers, recovering on their own.",
    timeline: "About three weeks to a fleet that recovers on its own, with the dashboard and the backfill behind it.",
    icon: "server-cog",
    color: "#45566E",
    why: "A terminal that dies silently takes the account with it. Fleets need containers, recovery, and a dashboard that shows what is alive.",
    build: [
      "One terminal per account in containers.",
      "Health checks and automatic recovery.",
      "Dashboard for fleet state and failures.",
      "Backfill when a terminal was offline.",
      "Ops steps for add, remove, and restart.",
    ],
    ships: [
      "Containerized fleet",
      "Auto-recovery",
      "Fleet dashboard",
      "Backfill tooling",
      "Ops runbook",
    ],
    stack: ["MT4", "MT5", "Docker", "Orchestration", "Monitoring"],
    next: "Tell us how many terminals you run today and where they die. That sets the fleet plan.",
  },
  {
    slug: "payout-engine",
    title: "Payout Engine",
    summary:
      "Money back out to traders: requested against live equity, approved by staff, paid, and reconciled against your own book.",
    timeline:
      "About four weeks to a payout flow traders can use and staff can approve, on a firm that already has accounts and equity.",
    icon: "banknote",
    color: "#A07A1E",
    why: "Payouts that ignore live equity create overpays and disputes. We build request, approval, payment, and reconciliation as one path.",
    build: [
      "Trader request against live equity.",
      "Staff approval queue with reason codes.",
      "Payment through the rails you already use.",
      "Reconciliation against your own book.",
      "Audit trail from request to paid.",
    ],
    ships: [
      "Trader payout request flow",
      "Staff approval desk",
      "Payment and reconciliation reports",
      "Audit history",
    ],
    stack: ["Postgres", "Payments", "Equity feed", "Dashboards"],
    next: "If accounts and equity already exist, we can put a payout flow live in about four weeks.",
  },
  {
    slug: "payments-payouts-kyc",
    title: "Payments, Payouts & KYC",
    summary:
      "Checkout on the processor you already use, money back out through a payout queue, and identity in between.",
    timeline:
      "About four weeks for checkout and payouts reading live equity. Each processor after the first is two to three weeks, including its webhooks, refunds and reconciliation file.",
    icon: "shield-check",
    color: "#B08A2E",
    why: "Checkout, payouts, and identity treated as three vendors leave gaps between pay, pass, and pay-out. We wire them as one flow.",
    build: [
      "Checkout on the processor you already use.",
      "Payout queue reading live equity where needed.",
      "KYC/identity step between purchase and access.",
      "Webhooks, refunds, and reconciliation files.",
      "Staff screens for the ordinary exceptions.",
    ],
    ships: [
      "Working checkout",
      "Payout queue",
      "Identity step wired in",
      "Webhook and reconciliation handling",
      "Staff exception screens",
    ],
    stack: ["Stripe", "PayPal", "KYC", "Webhooks", "Postgres"],
    next: "Tell us which processor and identity vendor you already use. We map the cleanest path between them.",
  },
  {
    slug: "payment-gateways",
    title: "Payment Gateways, Wired In",
    summary:
      "Stripe, Paddle, PayPal or whichever provider fits your numbers, wired into the product instead of bolted onto it.",
    timeline:
      "About two weeks for one provider wired end to end. A second provider behind it is about another week.",
    icon: "credit-card",
    color: "#1F6FA8",
    why: "Most checkouts are a copied snippet. The money arrives and the product does not know. We wire checkout, webhooks, and access in one transaction.",
    build: [
      "Provider chosen on your numbers, not habit.",
      "Checkout on your own pages with the provider's elements.",
      "Order and access created in one transaction.",
      "Webhooks handled exactly once, with replay.",
      "Subscriptions, trials, and dunning where you sell plans.",
      "Staff screens for refunds and payment lookups.",
    ],
    ships: [
      "Working checkout on your pages",
      "Webhook handling with replay and idempotency",
      "Subscription flows if you sell plans",
      "Staff screen for refunds and receipts",
      "Reconciliation report tying processor money to orders",
    ],
    stack: ["Stripe", "Paddle", "PayPal", "Webhooks", "Next.js"],
    next: "Share average order value, countries, and refund rate. We pick the provider on the numbers.",
  },
  {
    slug: "crypto-payments",
    title: "Crypto Payments",
    summary:
      "Take USDT, USDC, BTC and the rest, with the settlement and the rate traps handled rather than discovered.",
    timeline:
      "About three weeks on a provider. Four to six weeks if the sweeping and the treasury side are yours.",
    icon: "bitcoin",
    color: "#C2691E",
    why: "Crypto checkout fails when rates, confirmations, and sweeping are treated as afterthoughts. We handle settlement and the traps before they hit support.",
    build: [
      "Checkout for USDT, USDC, BTC and the assets you need.",
      "Rate lock and confirmation rules that match your risk.",
      "Settlement into the wallets or provider you choose.",
      "Sweeping and treasury flows where you own that side.",
      "Staff screens for stuck payments and refunds.",
    ],
    ships: [
      "Live crypto checkout",
      "Settlement and confirmation handling",
      "Staff tools for exceptions",
      "Ops notes for rates and sweeps",
    ],
    stack: ["USDT", "USDC", "BTC", "Webhooks", "Wallets"],
    next: "Tell us which assets and whether you own treasury. That sets three weeks or longer.",
  },
  {
    slug: "payment-gateway-build",
    title: "Your Own Payment Gateway",
    summary:
      "The gateway itself, built for you. Crypto end to end, and the card side as an orchestration layer over a licensed acquirer.",
    timeline:
      "Crypto, about eight weeks to a gateway taking live payments. The card orchestration layer is longer and starts with an acquirer conversation rather than with code.",
    icon: "wallet",
    color: "#5B4A9E",
    why: "When volume and control justify it, renting a gateway costs more than owning the rails. We build the gateway for crypto end to end, and card as orchestration over a licensed acquirer.",
    build: [
      "Crypto gateway path taking live payments.",
      "Merchant and settlement flows you control.",
      "Card orchestration over a licensed acquirer when that path is open.",
      "Admin, reporting, and reconciliation.",
      "Security and ops runbooks for production.",
    ],
    ships: [
      "Working gateway for the agreed rails",
      "Merchant and admin screens",
      "Settlement and reconciliation",
      "Production runbook",
    ],
    stack: ["Crypto", "Acquirer APIs", "Postgres", "Security", "Dashboards"],
    next: "If crypto is the first rail, we can scope an eight-week path to live payments. Cards start with the acquirer conversation.",
  },
  {
    slug: "forex-broker-platform",
    title: "Forex Broker Platform",
    summary: "Client area, staff desk and the public site for a broker.",
    timeline: "About six weeks to a client area and a desk that can see accounts.",
    icon: "building-2",
    color: "#2E78B8",
    why: "A broker needs more than a brochure site. Clients need an area that works, and staff need a desk that can see accounts without opening five tools.",
    build: [
      "Public site for the offer and onboarding path.",
      "Client area for accounts, documents, and support.",
      "Staff desk that can see and act on accounts.",
      "Hooks into the platforms and payments you already use.",
      "Permissions so support cannot touch settlement.",
    ],
    ships: [
      "Public site",
      "Client area",
      "Staff desk",
      "Handover and admin guide",
    ],
    stack: ["Next.js", "Postgres", "Auth", "Payments", "MT4/MT5"],
    next: "Share what clients and staff do today across tools. We scope the first desk and client area.",
  },
  {
    slug: "crm-admin-desks",
    title: "CRMs & Admin Desks",
    summary: "The internal screens your staff live in, built around what they actually do.",
    timeline: "About four weeks to a desk staff will open by choice.",
    icon: "layout-dashboard",
    color: "#4F7DF5",
    why: "Staff keep a spreadsheet open beside the product because the admin panel cannot answer the question in front of them. Every answer then becomes a message to an engineer.",
    build: [
      "Per-person permissions: which routes someone can open and whether they can write there.",
      "Leads from the site, ads or WhatsApp landing in the pipeline with an owner and a stage.",
      "Screens staff use all day: queues, notes, sales-to-support handoff, ticket desk.",
      "Actions that leave a record: who approved, who re-opened, who changed a price.",
      "Query cost treated as a feature so the desk stays fast under load.",
    ],
    ships: [
      "Admin desk and its permission map",
      "Pipeline with owners and stages",
      "Adapters from ads, forms and WhatsApp",
      "Audit trail on every staff action",
      "Reporting your team can edit without us",
    ],
    stack: ["Next.js", "Postgres", "Auth", "WhatsApp", "Dashboards"],
    next: "Walk us through one day in the current tool. We design the desk that replaces the pain points.",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    summary: "Catalog and checkout, plus the desk that works the orders behind them.",
    timeline: "About four weeks to catalog, checkout and an orders desk.",
    icon: "shopping-cart",
    color: "#A8434F",
    why: "The storefront is the easy half. What breaks is the order that took the money and never reached the desk, and the stock number that was right an hour ago.",
    build: [
      "Catalog with variants, stock and shipping rules, editable by whoever owns the store.",
      "Cart and checkout on your own pages, wired to the processor you already use.",
      "An orders desk that can pack, refund, retry a failed charge and surface exceptions.",
      "Order status a buyer can read without emailing.",
      "Conversion events fired on purchase so ad spend is judged on orders.",
    ],
    ships: [
      "Live catalog and checkout",
      "Orders desk",
      "Buyer order status",
      "Analytics events on purchase",
      "Edit guide for the store owner",
    ],
    stack: ["Next.js", "Shopify", "Stripe", "Postgres", "Analytics"],
    next: "Share the catalog shape and processor. We scope stock and shipping after we have seen yours.",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    summary:
      "Your online presence is the front door in an era of innovation. We build the channels, content system and paid reach that make a brand findable, trusted and ready to convert.",
    timeline:
      "About two weeks to a channel audit, voice kit and first content calendar. Paid campaigns and always-on posting run as a retained cadence after that.",
    icon: "share-2",
    color: "#0A66C2",
    why: "In a market that moves this fast, silence is a decision. Buyers search, scroll and compare before they ever book a call. A weak or inconsistent presence costs leads you never see. We treat social as growth infrastructure: clear offer, proof in public, and ads that point at pages built to convert.",
    build: [
      "Audit of current profiles, competitors and where attention already sits for your offer.",
      "Positioning and voice kit so every post sounds like one brand, not a scramble.",
      "Content system: pillars, calendar, creatives and short-form that can ship every week.",
      "Community and reputation work: replies, reviews and Trustpilot-style proof in the open.",
      "Paid social on Meta and Google when organic alone is too slow, tied to landing pages and conversion events.",
      "Reporting that tracks reach, engagement and leads, not vanity likes.",
    ],
    ships: [
      "Channel and competitor audit",
      "Brand voice and content pillars",
      "Four-week content calendar with creatives",
      "Profile setup or refresh on the networks that matter",
      "Paid campaign structure when spend is in scope",
      "Monthly reporting on reach, engagement and leads",
    ],
    stack: ["Meta Ads", "Google Ads", "LinkedIn", "X", "Instagram", "Canva", "Figma", "Trustpilot", "Analytics"],
    next: "Send the profiles you already have and the offer you want more of. We map presence, content and paid in one pass.",
  },
  {
    slug: "online-reputation-management",
    title: "Online Reputation Management",
    summary:
      "Trust is searched before it is asked. We manage reviews and public proof across Trustpilot, G2, Google, Facebook and the other surfaces buyers check first.",
    timeline:
      "About two weeks to an audit, reply playbook and review funnel. Ongoing monitoring and generation run as a retained cadence after that.",
    icon: "star",
    color: "#00B67A",
    why: "One angry review on Google or Trustpilot can cost more than a month of ads. Buyers compare stars and recent replies before they book. We treat reputation as infrastructure: right profiles claimed, reviews flowing from real customers, fast replies, and the hard cases handled before they spread.",
    build: [
      "Audit of Trustpilot, G2, Google Business, Facebook and other review surfaces that already mention the brand.",
      "Claim and clean profiles so name, NAP and branding match across the web.",
      "Review generation funnel after purchase or delivery, timed so happy customers are asked first.",
      "Reply playbook for five-star praise and for public complaints, with escalation rules for legal or safety issues.",
      "Monitoring so new reviews and mentions surface the same day, not a week later.",
      "Reporting on rating, volume, response time and the themes that keep showing up.",
    ],
    ships: [
      "Multi-platform reputation audit",
      "Claimed and aligned profiles (Trustpilot, G2, Google, Facebook and more)",
      "Review request funnel and templates",
      "Reply playbook for praise and complaints",
      "Monitoring setup for new reviews and mentions",
      "Monthly reputation report",
    ],
    stack: ["Trustpilot", "G2", "Google Reviews", "Facebook Reviews", "Yelp", "Monitoring", "CRM"],
    next: "Send the profiles and the last month of reviews. We map gaps, reply load and where new reviews should come from.",
  },
  {
    slug: "real-estate-market",
    title: "Real Estate Market",
    summary:
      "Websites, 3D presentations and architecture showcases that sell the property before the site visit, plus funnels that bring in serious, mature leads instead of tyre-kickers.",
    timeline:
      "About three to four weeks for a listing site with search, inquiry and lead qualification. A 3D walkthrough or architecture presentation is scoped per project after we see the assets.",
    icon: "house",
    color: "#5B7C99",
    why: "Buyers decide from the screen first. A slow brochure site, flat floor plans and scattered WhatsApp photos lose deals to whoever shows the space clearly. Empty form fills waste the sales team. We build the digital sales layer: findable listings, immersive 3D, architecture stories, and qualification so the desk gets serious, mature leads ready to view and buy.",
    build: [
      "Property and agency websites with listings, filters, maps and inquiry flows staff can update without a developer.",
      "3D presentations and virtual walkthroughs from plans or scans, for sales decks and the public site.",
      "Architecture showcases: portfolio sites for firms, project pages with drawings, renders and process.",
      "Developer launch pages for towers, societies and plots: amenities, availability and lead capture.",
      "Lead funnels built for serious, mature buyers: budget, timeline and intent questions before the handoff.",
      "Scoring and routing so hot leads reach sales first, and casual browsers get nurture instead of a cold call.",
      "CRM and WhatsApp handoff so every qualified inquiry lands with an owner and a stage.",
      "SEO, ads and performance so the listing page ranks and paid traffic converts to real demand.",
    ],
    ships: [
      "Live real-estate or agency site",
      "Listing desk staff can edit",
      "Qualified inquiry flow into CRM or WhatsApp",
      "Serious and mature lead capture and scoring",
      "3D / walkthrough presentation when in scope",
      "Architecture or developer project pages",
      "Handover guide for content and lead handling",
    ],
    stack: ["Next.js", "Three.js", "WebGL", "Maps", "CMS", "WhatsApp", "CRM", "Meta Ads", "Google Ads", "Cloudinary"],
    next: "Share the portfolio or inventory and whether you need listings, 3D, architecture pages or mature lead volume. We scope from the assets and sales process you already have.",
  },
  {
    slug: "company-and-banking",
    title: "Company and Banking Setup",
    summary:
      "A UK limited company or a US LLC registered, and the accounts and payment rails that make it usable.",
    timeline:
      "A UK limited company is usually days. A US LLC is a week or two. The bank account and the processor are the part that takes weeks, not the registration.",
    icon: "landmark",
    color: "#3F6B4A",
    why: "Registration is the short part. Getting a usable bank account and payment rails is what usually stalls a launch.",
    build: [
      "UK limited company or US LLC registration path.",
      "Banking and processor introductions that match the entity.",
      "Document checklist so applications do not bounce.",
      "Clear sequence so registration, bank, and payments land in order.",
    ],
    ships: [
      "Registered entity path completed",
      "Bank and processor application pack",
      "Checklist and timeline for what still depends on third parties",
    ],
    stack: ["UK Ltd", "US LLC", "Banking", "Processors"],
    next: "Tell us UK or US and what you need to collect. We map the registration and the rails after it.",
  },
  {
    slug: "any-ai-problem",
    title: "Any AI Problem",
    summary:
      "If something is slow, expensive or done by hand, bring it to a call and we will tell you whether AI is the answer.",
    timeline: "The call is half an hour. Anything that follows it gets its own estimate before it starts.",
    icon: "lightbulb",
    color: "#3A4D7A",
    why: "A lot of what gets sold as an AI problem is a process problem with an API on top. We would rather say that on a call than build the wrong thing carefully.",
    build: [
      "Half an hour on what you run now, where it is slow, and what it costs per case.",
      "A plain answer on whether AI belongs in it.",
      "Where it does belong, a first slice that can be proven in weeks.",
      "The three places the money usually hides: model spend, infrastructure, and per-user vendors.",
      "The in-house version of that vendor where volume makes it cheaper.",
    ],
    ships: [
      "A read on whether AI is the right answer",
      "Where the cost actually sits",
      "A first slice with a number attached",
      "A written estimate before anything starts",
      "An honest no when that is the answer",
    ],
    stack: ["Discovery", "AI", "Ops", "Cost review"],
    next: "Book half an hour. We do not quote before the call.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getAdjacentServices(slug: string) {
  const index = services.findIndex((service) => service.slug === slug);
  if (index < 0) return { prev: null, next: null, position: 0 };
  return {
    prev: services[(index - 1 + services.length) % services.length],
    next: services[(index + 1) % services.length],
    position: index + 1,
  };
}
