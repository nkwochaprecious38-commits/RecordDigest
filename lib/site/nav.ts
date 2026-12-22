export const PRODUCTS = [
  ["Case Intake", "/products/intake"], ["Medical Chronologies", "/products/medical-chronologies"], ["Demands", "/products/ai-demand-letter"],
  ["Case Economics", "/products/case-economics"], ["Drafting", "/products/ai-drafting"], ["AI Assistant", "/products/ai-assistant"],
  ["Record Inbox", "/products/inbox"], ["Case Communications", "/products/case-communications"],
] as const;
export const MENUS: { label: string; href?: string; items?: readonly (readonly [string, string])[] }[] = [
  { label: "Products", items: [["RecordDigest Agent", "/agent"], ...PRODUCTS, ["Mass Torts", "/mass-torts"], ["Integrations", "/integrations"]] },
  { label: "Customers", href: "/customers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", items: [["Guides", "/resources"], ["Support", "/support"], ["Security", "/security"]] },
  { label: "About", items: [["Our Company", "/about"], ["Why RecordDigest", "/why-recorddigest"], ["Careers", "/careers"]] },
];
export const FOOTER: [string, readonly (readonly [string, string])[]][] = [
  ["Products", [...PRODUCTS.slice(0, 5), ["Integrations", "/integrations"]]],
  ["Security", [["Security Standards", "/security"], ["Data Handling", "/privacy-policy"]]],
  ["Resources", [["Guides", "/resources"], ["AI Assistant", "/products/ai-assistant"], ["Mass Torts", "/mass-torts"], ["Pricing", "/pricing"]]],
  ["About Us", [["Our Company", "/about"], ["Why RecordDigest", "/why-recorddigest"], ["Careers", "/careers"]]],
  ["Customers", [["Sign In", "/login"], ["Support", "/support"], ["Get Started", "/signup"]]],
];
export const DARK_HEROES = ["/", "/products/medical-chronologies", "/products/ai-demand-letter", "/security", "/integrations", "/support", "/agent"];
