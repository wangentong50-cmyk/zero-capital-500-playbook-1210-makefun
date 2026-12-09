// The 72-Hour Zero-Capital $500 Playbook — make.fun entry.
// Angle: three fixed-price legs, each with a named platform, buyer,
// deliverable, price and send-today script; $150 + $200 + $150 = $500.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const playbook = [
  "H0-24 Upwork: filter 'Zapier', <24h old, 0-5 proposals, payment verified. Buyer: ops manager hand-copying leads. Deliverable: Typeform->Sheets->Slack+CRM automation, proven on Loom. $150 fixed, milestone funded first. Script: 'Fund the $150 milestone, I deliver today, release only when the Loom shows it working.' Your AI assistant writes the filters/webhooks.",
  "H24-48 Instagram DM 30 Shopify stores whose test cart sends no recovery email. Buyer: owner losing carts. Deliverable: Klaviyo 3-email flow. $200: $100 Stripe link now, $100 when a test order triggers it. Script: 'Your cart sent no recovery email. Flow installed tonight: $100 now, $100 on proof.'",
  "H48-72 Google Maps: pitch 20 dentists with no online booking. Deliverable: Carrd page + Calendly. $150 on delivery, nothing upfront. Script: 'Patients cannot book after hours. Live tomorrow, $150 only when you can book yourself.'",
  "Total $150+$200+$150=$500 paid on completion in 72h; a slipped leg = 30 more Shopify DMs.",
].join("\n");

// Gate from the kit rules: UTF-8 text of 1 to 1000 characters.
if (playbook.length < 1 || playbook.length > 1000) {
  throw new Error(`playbook is ${playbook.length} chars, outside 1-1000`);
}
console.log(`Gate check passed: ${playbook.length} chars.`);

// Structure: three priced legs that sum to the promised $500.
for (const leg of ["$150", "$200", "$150+$200+$150=$500"]) {
  if (!playbook.includes(leg)) throw new Error(`playbook lost leg ${leg}`);
}
console.log("Structure check passed: three legs sum to $500.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", playbook, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(playbook);
