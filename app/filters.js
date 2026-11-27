// Filtering and sorting for the deal finder. Pure functions over the deals list, so the
// list view and the detail page's "more like this" rail share one rule.

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => d.was - d.price;

export function applyFilters(deals, f) {
  const q = (f.query || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.category && f.category !== "All" && d.category !== f.category) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.minDiscount && percentOff(d) < Number(f.minDiscount)) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  switch (f.sort) {
    case "discount":
      out = [...out].sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
      break;
    case "price-asc":
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case "savings":
      out = [...out].sort((a, b) => saved(b) - saved(a));
      break;
    default:
      out = [...out].sort((a, b) => percentOff(b) - percentOff(a));
  }
  return out;
}

export function totals(deals) {
  return {
    count: deals.length,
    newLows: deals.filter((d) => d.verdict === "new-low").length,
    saved: deals.reduce((s, d) => s + saved(d), 0),
    biggest: deals.reduce((m, d) => (percentOff(d) > percentOff(m) ? d : m), deals[0]),
  };
}
