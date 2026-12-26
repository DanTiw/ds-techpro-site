// Everything here is invented for the demo.
export type Region = "North" | "South" | "West";
export type Product = "Sheet" | "Bar" | "Plate";
export type Order = { id: string; customer: string; sku: string; product: Product; region: Region; amount: number; inStock: boolean };
export type Stage = 0 | 1 | 2;
export type Job = { id: string; customer: string; sku: string; stage: Stage; fromOrder?: boolean };

export const regions: Region[] = ["North", "South", "West"];
export const products: Product[] = ["Sheet", "Bar", "Plate"];
export const skus = ["SKU-4092-AL", "SKU-2210-SS", "SKU-7715-MS"];
export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const stages = ["To pack", "On the road", "Delivered"];

export const orders: Order[] = [
  { id: "SO-10471", customer: "Vertex Fabrication", sku: "SKU-4092-AL", product: "Sheet", region: "North", amount: 840000, inStock: true },
  { id: "SO-10472", customer: "Northline Pumps", sku: "SKU-2210-SS", product: "Bar", region: "West", amount: 125000, inStock: true },
  { id: "SO-10473", customer: "Arden Valve Works", sku: "SKU-7715-MS", product: "Plate", region: "South", amount: 310000, inStock: true },
  { id: "SO-10474", customer: "Meridian Cranes", sku: "SKU-4092-AL", product: "Sheet", region: "South", amount: 1460000, inStock: true },
  { id: "SO-10475", customer: "Delta Switchgear", sku: "SKU-7715-MS", product: "Plate", region: "North", amount: 98000, inStock: false },
];

const base: Record<Product, number> = { Sheet: 960000, Bar: 520000, Plate: 380000 };
const share: Record<Region, number> = { North: 1.15, South: 0.95, West: 0.7 };
const season = [0.72, 0.78, 0.94, 1.12, 1.3, 1.22, 0.9, 0.84, 0.96, 1.08, 1.16, 0.88];

export const sales = months.flatMap((_, month) =>
  regions.flatMap((region, r) =>
    products.map((product, p) => ({
      month, region, product,
      amount: Math.round((base[product] * share[region] * season[(month + p * r) % 12]) / 5000) * 5000,
    })),
  ),
);

export const startJobs: Job[] = [
  { id: "SO-10466", customer: "Kaveri Engineering", sku: "SKU-2210-SS", stage: 0 },
  { id: "SO-10463", customer: "Harbour Boilers", sku: "SKU-7715-MS", stage: 1 },
  { id: "SO-10460", customer: "Summit Conveyors", sku: "SKU-4092-AL", stage: 2 },
];
