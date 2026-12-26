// Invented orders used by the home page demos. Weights follow from the stated sizes.
export type OpsStatus = "approval" | "hold" | "ready" | "sent";
export type OpsOrder = {
  id: string; customer: string; sku: string; item: string; qty: string; tonnes: number;
  rack: string; batch: string; value: number; status: OpsStatus; note: string;
  discount: number; overCredit: boolean; certificate: boolean;
};

export const opsOrders: OpsOrder[] = [
  { id: "SO-10482", customer: "Vertex Fabrication", sku: "SKU-4092-AL", item: "Aluminium sheet, 3 mm", qty: "120 sheets", tonnes: 3.0, rack: "B-14", batch: "#884", value: 912000, status: "approval", note: "Takes the account ₹1,40,000 over its credit limit.", discount: 2, overCredit: true, certificate: true },
  { id: "SO-10483", customer: "Northline Pumps", sku: "SKU-2210-SS", item: "Stainless bar, 40 mm", qty: "80 bars", tonnes: 4.8, rack: "C-03", batch: "#879", value: 1344000, status: "ready", note: "Picked and weighed. Waiting for a truck.", discount: 0, overCredit: false, certificate: true },
  { id: "SO-10484", customer: "Kaveri Engineering", sku: "SKU-7715-MS", item: "Mild steel plate, 10 mm", qty: "58 plates", tonnes: 14.2, rack: "Y-02", batch: "#891", value: 923000, status: "hold", note: "Mill certificate for batch #891 has not been received.", discount: 3, overCredit: false, certificate: false },
  { id: "SO-10485", customer: "Arden Valve Works", sku: "SKU-3308-BR", item: "Brass rod, 25 mm", qty: "160 rods", tonnes: 2.0, rack: "A-09", batch: "#886", value: 1240000, status: "ready", note: "Picked and weighed. Waiting for a truck.", discount: 4, overCredit: false, certificate: true },
  { id: "SO-10486", customer: "Delta Switchgear", sku: "SKU-5120-CU", item: "Copper busbar, 50 × 6 mm", qty: "140 bars", tonnes: 1.5, rack: "A-02", batch: "#882", value: 1350000, status: "approval", note: "Quoted 7% below list price. The sales limit is 5%.", discount: 7, overCredit: false, certificate: true },
  { id: "SO-10487", customer: "Meridian Cranes", sku: "SKU-6604-MS", item: "Steel channel, 200 mm", qty: "45 lengths", tonnes: 6.0, rack: "Y-05", batch: "#877", value: 372000, status: "sent", note: "Left dock 2 on Truck 04.", discount: 0, overCredit: false, certificate: true },
];

export const tonnes = (n: number) => `${n.toFixed(1)}t`;
