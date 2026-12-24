/**
 * Lighthouse budgets shared by lighthouserc.js (landing, marketplace, NFT
 * detail) and lighthouserc.auction.js (auction detail against the e2e mock
 * backend), so both jobs hold pages to the same thresholds.
 *
 * `assertMatrix` does not merge entries — a matching entry supplies the
 * *whole* assertion set for a result — and every entry whose pattern matches is
 * applied, so each entry spreads this object and the patterns in lighthouserc.js
 * are written to be mutually exclusive.
 */
const sharedBudgets = {
  // ── Category budgets ────────────────────────────────────────────────
  "categories:performance": ["error", { minScore: 0.8 }],
  "categories:accessibility": ["error", { minScore: 0.9 }],
  "categories:best-practices": ["warn", { minScore: 0.9 }],
  "categories:seo": ["error", { minScore: 0.9 }],

  // ── Core Web Vitals budgets (field-aligned thresholds) ──────────────
  // LCP "good" is <= 2.5s and CLS "good" is <= 0.1 at the 75th
  // percentile; INP's proxy here is total blocking time (<= 200ms).
  "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
  "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
  "total-blocking-time": ["error", { maxNumericValue: 200 }],

  // ── Supporting budgets ──────────────────────────────────────────────
  "first-contentful-paint": ["warn", { maxNumericValue: 2000 }],
  interactive: ["warn", { maxNumericValue: 3500 }],
  "speed-index": ["warn", { maxNumericValue: 3400 }],
  // Oversized hero/marketplace images are a common regression here.
  "uses-responsive-images": ["warn", { maxLength: 0 }],
  "unsized-images": ["error", { maxLength: 0 }],
};

module.exports = { sharedBudgets };
