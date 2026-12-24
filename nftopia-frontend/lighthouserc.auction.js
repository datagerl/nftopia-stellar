/**
 * Lighthouse CI budget for the auction detail page.
 *
 * The auction detail route is a Server Component that reads the auction from
 * the GraphQL API, and its largest element is the NFT hero image. Without a
 * backend it only renders the error shell, so the main config
 * (lighthouserc.js) cannot audit it. This config runs against the
 * deterministic e2e mock backend (e2e/mock-backend.mjs), which serves one
 * active auction and a 1024x1024 hero image.
 *
 * Used by the "Lighthouse (auction detail)" job in
 * .github/workflows/nftopia-frontend-lighthouse.yml, which builds the app
 * with NEXT_PUBLIC_API_URL / NEXT_PUBLIC_GRAPHQL_URL pointing at the mock and
 * starts the mock before `lhci autorun --config=lighthouserc.auction.js`.
 *
 * Run locally:
 *   node e2e/mock-backend.mjs &
 *   NEXT_PUBLIC_API_URL=http://127.0.0.1:4321 \
 *   NEXT_PUBLIC_GRAPHQL_URL=http://127.0.0.1:4321/graphql \
 *   NEXT_PUBLIC_GRAPHQL_WS_URL=ws://127.0.0.1:4321/graphql npm run build
 *   npx lhci autorun --config=lighthouserc.auction.js
 *
 * The mock serves the image from 127.0.0.1, which the production image
 * optimizer refuses (loopback), so this measures how early the hero image is
 * discovered and painted, not the optimizer's byte savings.
 */
const { sharedBudgets } = require("./lighthouse-budgets");

const baseUrl = process.env.LHCI_BASE_URL || "http://localhost:5000";

// The auction the mock backend serves by default (e2e/mock-backend.mjs).
const MOCK_AUCTION_ID = "3f9c1b2a-4d5e-4f6a-8b7c-9d0e1f2a3b4c";

module.exports = {
  ci: {
    collect: {
      numberOfRuns: 3,
      startServerCommand: process.env.LHCI_BASE_URL ? undefined : "npm run start -- -p 5000",
      startServerReadyPattern: "Ready in",
      startServerReadyTimeout: 60_000,
      url: [`${baseUrl}/en/marketplace/auction/${MOCK_AUCTION_ID}`],
      settings: {
        preset: "desktop",
        chromeFlags: "--no-sandbox --headless=new",
      },
    },
    assert: {
      assertions: {
        ...sharedBudgets,
        // The hero image is the LCP element: it must not be lazy-loaded.
        "lcp-lazy-loaded": ["error", { minScore: 1 }],
        // ...and should be requested early (next/image `priority`).
        "prioritize-lcp-image": ["warn", { maxLength: 0 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
