// Prices and links are from the owner. Plan names and run limits are defaults; keep limits in sync with rd_reserve_run() in SQL.
export const PLANS = [
  { id: "starter", name: "Starter", price: 47, runs: 50, link: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "professional", name: "Professional", price: 57, runs: 150, link: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01" },
  { id: "firm", name: "Firm", price: 97, runs: 500, link: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
] as const;
export const FREE_RUNS = 3;
export const planFor = (id?: string | null) => PLANS.find((p) => p.id === id);
