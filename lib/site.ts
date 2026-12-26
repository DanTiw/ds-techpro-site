// Edit company details here. They are used across the whole site.
export const site = {
  name: "DS Techpro LLP",
  // PLACEHOLDER: replace with the real enquiries address before going live.
  email: "hello@example.com",
  locale: "en-IN",
  currency: "INR",
};

export const money = (n: number) =>
  new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(n);
