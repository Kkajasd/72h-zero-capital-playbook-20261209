import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = `72-HOUR $0-TO-$500 PLAYBOOK
Hour 0-2 — Pick one gig. Platform: Fiverr. Buyer: Shopify store owners with a slow product page. Deliverable: one product-page rebuild, $150, in 24h. Message 10 buyers (Fiverr + X DMs): "Your page buries the buy button. I rebuild Shopify product pages in 24h for $150, paid on delivery. Reply YES for a free mockup in 2 hours."
Hour 2-12 — Build with your AI coding assistant: paste the buyer's URL, ask for a fast mobile-first rebuild (sticky buy button, reviews above the fold), test on your phone.
Hour 12-24 — Send it to 20 more buyers. First YES = job 1 ($150). Deliver in 24h, invoice via PayPal, payment on completion.
Hour 24-48 — Deliver job 1, collect $150. Repeat to 20 new buyers; take job 2 ($150, same rebuild) and job 3 ($100: one-page site for a local gym owner on Google Maps).
Hour 48-72 — Deliver jobs 2 and 3, collect $250. Upsell each buyer: "Monthly page upkeep, $100/mo." One YES adds $100. Total: 150+150+100+100 = $500. Spent: $0.`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
