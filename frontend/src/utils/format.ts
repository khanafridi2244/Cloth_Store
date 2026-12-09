export const formatPKR = (amount: number | undefined | null): string => {
  const num = Number(amount || 0);
  return `Rs. ${num.toLocaleString("en-PK")}`;
};

export const formatMeters = (meters: number): string => {
  const val = Number(meters || 0);
  return `${val} ${val === 1 ? "meter" : "meters"}`;
};

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
