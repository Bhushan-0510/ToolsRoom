export const tools = [
  {
    id: "gst-calculator",
    name: "GST Calculator",
    description: "Add or remove GST and see the exact CGST, SGST, or IGST split in INR.",
    category: "calculators",
    route: "/tools/gst-calculator",
    component: "calculators/gst-calculator",
    keywords: ["gst", "tax", "cgst", "sgst", "igst", "india"],
    icon: "ReceiptIndianRupee",
    featured: true,
    popular: true,
    isActive: true,
    dateAdded: "2026-12-26",
    seo: {
      title: "GST Calculator — Add or Remove GST with CGST, SGST & IGST Split",
      description:
        "Calculate Indian GST in paise precision. Add or remove 5%, 18%, 40%, or custom GST rates and view exact CGST, SGST, or IGST splits locally.",
    },
    content: {
      howItWorks:
        "To add GST, tax is computed as base × (rate / 100). To remove GST from a tax-inclusive total, base is computed as total × 100 / (100 + rate). All arithmetic is performed in integer paise so CGST and SGST always sum to the exact total tax.",
      faq: [
        {
          q: "How is intra-state vs inter-state GST split?",
          a: "Intra-state supplies split the total GST equally into CGST and SGST. Inter-state supplies apply the entire tax as IGST.",
        },
        {
          q: "Are all goods taxed at 5%, 18%, or 40%?",
          a: "No. Some goods and services fall under other slabs or exemptions. Always verify the applicable HSN/SAC GST rate for your supply.",
        },
      ],
    },
  },
];
