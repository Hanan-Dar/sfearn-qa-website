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
  // The old site's addresses (imported by Craeft).
  { from: "/martin-lewis-on-air-source-heat-pumps-the-energy-suppliers-now-offering-heat-pump-tariffs", to: "/blog/martin-lewis-on-air-source-heat-pumps-the-energy-suppliers-now-offering-heat-pump-tariffs" },
  { from: "/top-energy-saving-tips-for-christmas-2024-in-leeds", to: "/blog/top-energy-saving-tips-for-christmas-2024-in-leeds" },
  { from: "/boston-spa-beer-festival-s-fearn-plumbing-are-sponsoring-a-beer", to: "/blog/boston-spa-beer-festival-s-fearn-plumbing-are-sponsoring-a-beer" },
  { from: "/essential-boiler-questions-answered-for-leeds-residents-your-winter-survival-guide", to: "/blog/essential-boiler-questions-answered-for-leeds-residents-your-winter-survival-guide" },
  { from: "/renting-out-a-new-property-do-you-have-a-gas-safe-certificate-in-leeds", to: "/blog/renting-out-a-new-property-do-you-have-a-gas-safe-certificate-in-leeds" },
  { from: "/how-to-save-on-your-gas-and-electric-bills-in-2025", to: "/blog/how-to-save-on-your-gas-and-electric-bills-in-2025" },
  { from: "/top-reasons-why-homeowners-should-consider-an-air-source-heat-pump", to: "/blog/top-reasons-why-homeowners-should-consider-an-air-source-heat-pump" },
  { from: "/understanding-boiler-quotes-in-leeds-a-homeowners-checklist", to: "/blog/understanding-boiler-quotes-in-leeds-a-homeowners-checklist" },
  { from: "/up-skilling-our-worcester-bosch-gas-engineers", to: "/blog/up-skilling-our-worcester-bosch-gas-engineers" },
  { from: "/5-features-to-consider-for-your-luxury-bathroom-renovation", to: "/blog/5-features-to-consider-for-your-luxury-bathroom-renovation" },
  { from: "/why-choose-us-for-a-boiler-installation-near-you-in-leeds-in-2026", to: "/blog/why-choose-us-for-a-boiler-installation-near-you-in-leeds-in-2026" },
  { from: "/best-boiler-types-for-a-three-bedroom-house-in-leeds", to: "/blog/best-boiler-types-for-a-three-bedroom-house-in-leeds" },
  { from: "/smelling-gas-in-your-leeds-home-heres-what-to-do", to: "/blog/smelling-gas-in-your-leeds-home-heres-what-to-do" },
  { from: "/is-an-air-source-heat-pump-suitable-for-your-home", to: "/blog/is-an-air-source-heat-pump-suitable-for-your-home" },
  { from: "/can-air-source-heat-pumps-run-radiators", to: "/blog/can-air-source-heat-pumps-run-radiators" },
  { from: "/using-a-plunger", to: "/blog/using-a-plunger" },
  { from: "/how-to-choose-a-reliable-plumbing-and-heating-expert-for-a-new-boiler", to: "/blog/how-to-choose-a-reliable-plumbing-and-heating-expert-for-a-new-boiler" },
  { from: "/the-freezing-start-to-2026-get-a-same-day-boiler-service-in-leeds", to: "/blog/the-freezing-start-to-2026-get-a-same-day-boiler-service-in-leeds" },
  { from: "/what-are-the-average-costs-for-installing-a-new-boiler-in-leeds", to: "/blog/what-are-the-average-costs-for-installing-a-new-boiler-in-leeds" },
  { from: "/how-do-i-diagnose-common-boiler-faults-at-home", to: "/blog/how-do-i-diagnose-common-boiler-faults-at-home" },
  { from: "/connecting-underfloor-heating-with-heat-pumps-pros-and-cons", to: "/blog/connecting-underfloor-heating-with-heat-pumps-pros-and-cons" },
  { from: "/why-regular-boiler-service-and-a-carbon-monoxide-detector-are-essential-for-home-safety", to: "/blog/why-regular-boiler-service-and-a-carbon-monoxide-detector-are-essential-for-home-safety" },
  { from: "/air-source-heat-pump-benefits", to: "/blog/air-source-heat-pump-benefits" },
  { from: "/smart-thermostatic-radiator-valves-are-a-great-way-to-easily-zone-central-heating-into-rooms-or-groups-of-rooms", to: "/blog/smart-thermostatic-radiator-valves-are-a-great-way-to-easily-zone-central-heating-into-rooms-or-groups-of-rooms" },
];
