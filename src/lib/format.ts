const CLP = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

/** 12300 -> "$12.300" */
export function formatCLP(n: number): string {
  return CLP.format(n);
}
