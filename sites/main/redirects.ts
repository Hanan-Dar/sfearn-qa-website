// Old or alternative addresses that must keep working, and where they go. Rules are matched
// against the path WITHOUT a trailing slash; the first match wins. `to: null` answers 410 Gone.
// Every entry here must also be in url-contract.json (pnpm verify:urls checks both).
import type { RedirectRule } from "@site/theme/worker";

export const redirects: RedirectRule[] = [
  { from: "/home", to: "/" },
  { from: "/index", to: "/" },
  { from: "/contact-us", to: "/contact" },
  // The old site's addresses (imported by Craeft).
  { from: "/worcester-bosch-vs-vaillant-boilers-a-comprehensive-comparison", to: "/blog/worcester-bosch-vs-vaillant-boilers-a-comprehensive-comparison" },
  { from: "/ashp-beginners-guide", to: "/blog/ashp-beginners-guide" },
  { from: "/renewable-energy-systems", to: "/blog/renewable-energy-systems" },
  { from: "/bus-grant", to: "/blog/bus-grant" },
  { from: "/underfloor-heating-costs", to: "/blog/underfloor-heating-costs" },
  { from: "/how-long-does-a-boiler-service-take", to: "/blog/how-long-does-a-boiler-service-take" },
  { from: "/radiator-cold-at-top-bottom-or-middle", to: "/blog/radiator-cold-at-top-bottom-or-middle" },
  { from: "/heating-breakdown-winter-guide", to: "/blog/heating-breakdown-winter-guide" },
  { from: "/are-air-source-heat-pumps-noisy", to: "/blog/are-air-source-heat-pumps-noisy" },
  { from: "/air-conditioning-vs-air-source-heat-pumps-which-is-right-for-your-leeds-home", to: "/blog/air-conditioning-vs-air-source-heat-pumps-which-is-right-for-your-leeds-home" },
  { from: "/terms-and-conditions", to: "/blog/terms-and-conditions" },
];
