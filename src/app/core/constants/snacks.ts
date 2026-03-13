export interface Snack {
  id: string;
  name: string;
}

export const TIER_IDS = ['A+', 'A', 'B', 'C', 'F'] as const;
export type TierId = (typeof TIER_IDS)[number];

export const COSTCO_SNACKS: Snack[] = [
  { id: 'kirkland-nut-bar', name: 'Kirkland Signature Nut Bar' },
  { id: 'kirkland-trail-mix', name: 'Kirkland Trail Mix' },
  { id: 'chocolate-almonds', name: 'Chocolate Covered Almonds' },
  { id: 'organic-dried-mango', name: 'Organic Dried Mango' },
  { id: 'pb-pretzels', name: 'Peanut Butter Pretzels' },
  { id: 'greek-yogurt-bars', name: 'Kirkland Greek Yogurt Bars' },
  { id: 'sea-salt-caramel-cashews', name: 'Sea Salt Caramel Cashews' },
  { id: 'mixed-nut-butter', name: 'Mixed Nut Butter' },
  { id: 'dark-chocolate-pb-cups', name: 'Dark Chocolate Peanut Butter Cups' },
  { id: 'kirkland-cookies', name: 'Kirkland Signature Cookies' },
  { id: 'protein-bars', name: 'Kirkland Protein Bars' },
  { id: 'dried-cranberries', name: 'Dried Cranberries' },
  { id: 'almond-butter-pack', name: 'Almond Butter Squeeze Packs' },
  { id: 'cheese-crackers', name: 'Kirkland Cheese Crackers' },
  { id: 'mixed-nuts', name: 'Kirkland Mixed Nuts' },
  { id: 'fruit-nut-blend', name: 'Fruit & Nut Blend' },
  { id: 'granola-bites', name: 'Chocolate Granola Bites' },
  { id: 'kettle-corn', name: 'Kirkland Kettle Corn' },
];

function emptyTiers(): Record<string, Snack[]> {
  return TIER_IDS.reduce((acc, id) => ({ ...acc, [id]: [] }), {} as Record<string, Snack[]>);
}

export function createInitialState(): {
  pool: Snack[];
  tiers: Record<string, Snack[]>;
} {
  return {
    pool: [...COSTCO_SNACKS],
    tiers: emptyTiers(),
  };
}
