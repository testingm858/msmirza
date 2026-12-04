/** Featured tools from SaaSToolz, linked to their live pages. */
export const saastoolzUrl = "https://saastoolz.com";

export interface LiveTool {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export const liveTools: LiveTool[] = [
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    description: "Metric or imperial, with WHO category and healthy weight range.",
    icon: "heart-pulse",
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    description: "X% of a number, percentage change and ratio between values.",
    icon: "percent",
  },
  {
    slug: "roi-calculator",
    name: "ROI Calculator",
    description: "Return on investment as a percentage and net profit figure.",
    icon: "trending-up",
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    description: "Instant length, weight, temperature and volume conversion.",
    icon: "ruler",
  },
  {
    slug: "invoice-generator",
    name: "Invoice Generator",
    description: "Logo, tax, discounts and multi-currency with PDF or PNG export.",
    icon: "receipt",
  },
];

export const toolUrl = (slug: string) => `${saastoolzUrl}/tools/${slug}`;
