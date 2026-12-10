export type DashboardImage = { src: string; alt: string; caption: string; width: number; height: number };

export type Project = {
  slug: string;
  title: string;
  tool: string;
  category: string;
  summary: string;
  problem: string;
  questions: string[];
  skills: string[];
  metrics: [string, string][];
  dataset: string;
  validation: string;
  methodology: string;
  dashboard: string;
  dashboardImage?: DashboardImage;
  insights: string[];
  recommendations: string[];
  limitations: string;
  source: string;
  contribution: string;
  github: string;
  figure: { title: string; scope: string; max: number; rows: { label: string; value: number; display: string }[] };
};

export const projects: Project[] = [
  {
    "slug": "drinko-financial-sales-dashboard",
    "title": "DRINKO — Financial & Sales Performance",
    "tool": "Excel / WPS Spreadsheets",
    "category": "Commercial performance",
    "summary": "A financial reporting case study that compares recorded net sales and investigates where demand is concentrated by pack size and channel.",
    "problem": "Commercial and finance managers need to see where sales and profitability changed before deciding whether to adjust inventory or channel allocation.",
    "questions": [
      "How did recorded net sales change between comparable full years?",
      "Where was volume concentrated for the selected brand and reporting window?",
      "How should discount and distribution KPIs be interpreted?"
    ],
    "skills": [
      "Financial analysis",
      "Data validation",
      "KPI reporting",
      "Commercial performance analysis"
    ],
    "metrics": [
      [
        "88,452",
        "Commercial records"
      ],
      [
        "−5.08%",
        "Recorded net sales change, 2020 vs. 2019"
      ],
      [
        "16",
        "Brands in the extract"
      ]
    ],
    "dataset": "The 365 Data Science training extract spans January 2019 to December 2020. Each row represents monthly product/client commercial activity. The 15 source fields include recorded net sales, signed discounts and costs, and volume. Currency and volume units are undocumented.",
    "validation": "A subsequent Codex-assisted audit counted 85,944 rows where the absolute difference between gross sales plus signed discounts and recorded net sales exceeded 0.000001 source monetary units. It retained recorded net sales for comparison. The test identifies a reconciliation gap under that formula and cannot establish its cause.",
    "methodology": "Aggregate recorded net sales by calendar year for the headline comparison. In the workbook, date helpers, a PivotTable, and GETPIVOTDATA drive brand-filtered financial metrics and volume splits. YTD and LTM exclude the selected reference month.",
    "dashboardImage": {"src": "/approved/projects/drinko-financial-sales-dashboard.webp", "width": 831, "height": 685, "alt": "Pit Bull dashboard with monthly net sales and gross margin, plus volume by pack size and client type.", "caption": "Pit Bull · LTM with December 2020 as the reference month. December 2019–November 2020. Average discount −2.98% and average distribution cost −2.46%."},
    "dashboard": "The workbook combines a monthly sales and gross-margin trend, two volume breakdowns, and monthly-average discount and distribution cost cards. The saved Pit Bull LTM view uses December 2020 as its reference and includes December 2019 through November 2020.",
    "insights": [
      "Recorded net sales fell from 51.95M to 49.31M in source monetary units across all brands and full years.",
      "In the saved Pit Bull view, supermarkets accounted for 55.48% of volume and 500 mL was the leading pack size at 35.82%.",
      "Gross margin for that selected period was 45.40%, calculated from period totals. The dashboard displays a monthly margin trend."
    ],
    "recommendations": [
      "Decompose the decline by brand, size, and channel.",
      "Reconcile gross-to-net deductions with Finance and validate ratio weighting.",
      "Evaluate pack allocation and supermarket exposure alongside profitability and cost to serve."
    ],
    "limitations": "The cost cards average 12 slots. Incomplete windows and fallback zeros can affect interpretation. The gross-to-net discrepancy does not identify the underlying deductions.",
    "source": "Training dataset supplied by 365 Data Science.",
    "contribution": "Youssef implemented the PivotTable, Excel formulas, slicers, and interactive controls in WPS Spreadsheets. The subsequent Codex-assisted audit independently checked the source and saved figures.",
    "figure": {
      "title": "Recorded net sales by calendar year",
      "scope": "All brands · complete calendar years · millions in source monetary units",
      "rows": [
        {
          "label": "2019",
          "value": 51.95,
          "display": "51.95M"
        },
        {
          "label": "2020",
          "value": 49.31,
          "display": "49.31M"
        }
      ],
      "max": 60
    },
    "github": "https://github.com/youssefelawadyy/drinko-financial-sales-dashboard"
  },
  {
    "slug": "customer-onboarding-segmentation-tableau",
    "title": "Customer Segmentation & Onboarding Analysis",
    "tool": "Tableau",
    "category": "Customer analytics",
    "summary": "An onboarding analysis that measures completion across registration cohorts and identifies where an e-learning team could investigate friction.",
    "problem": "The team needs to identify weaker cohorts and understand which survey responses can inform decisions about onboarding and acquisition.",
    "questions": [
      "What share of registered learners completed onboarding?",
      "How does completion vary between paid and free learners?",
      "Which questions can the available geography and discovery responses answer?"
    ],
    "skills": [
      "Customer analytics",
      "Segmentation",
      "Cohort analysis",
      "Data visualization"
    ],
    "metrics": [
      [
        "1,713",
        "Registrations"
      ],
      [
        "75.19%",
        "Onboarding completion"
      ],
      [
        "20.85 pp",
        "Paid vs. free completion gap"
      ]
    ],
    "dataset": "The supplied training extract contains 1,713 unique registered learners across 10 fields, with registrations from January to June 2023. Payment status and completed surveys support cohort comparison. Survey response coverage varies by field.",
    "validation": "The Codex-assisted review independently checked the source counts. The supplied legend describes a larger dataset. Calculations use the actual extract, interpret literal NULL markers as missing where appropriate, and keep non-completers in the baseline denominator.",
    "methodology": "Count each registration once and divide completers by registrations within the same group. Use separate valid-response denominators for survey distributions. Keep geography response share distinct from completion rate.",
    "dashboardImage": {"src": "/approved/projects/customer-onboarding-segmentation-tableau.webp", "width": 1601, "height": 971, "alt": "Tableau dashboard with 1,713 registrations, monthly survey completion rates and country breakdown of completed surveys.", "caption": "Baseline of 1,713 registrations, including 1,288 completed surveys. The original capture includes a blue axis selection and partially clipped recommendations."},
    "dashboard": "The Tableau workbook includes a Students Onboarding dashboard and six analytical worksheets covering completion, registration cohorts, discovery, geographic response share, and learning interests.",
    "insights": [
      "1,288 of 1,713 learners completed onboarding, giving a 75.19% overall rate.",
      "Completion was 77.55% for paid learners and 56.70% for free learners. The observed difference does not establish that paying causes completion.",
      "The U.S. and India accounted for 47.75% of completed surveys. Geographic data is missing for 410 non-completers."
    ],
    "recommendations": [
      "Investigate friction among free learners and weaker registration cohorts.",
      "Define eligibility and completion before testing a targeted change.",
      "Validate acquisition signals before using self-reported channels to allocate spend."
    ],
    "limitations": "The results are observational. Missing geography and self-reported discovery limit market and channel conclusions. Filter-sensitive views need clearly labeled denominators.",
    "source": "Course-provided e-learning dataset and accompanying field legend.",
    "contribution": "Youssef presented the Tableau dashboard and analysis as a portfolio project. Component-level attribution for starter material is unavailable. The subsequent Codex-assisted review checked source counts and saved workbook structure.",
    "figure": {
      "title": "Onboarding completion by payment status",
      "scope": "January–June 2023 registrations · denominators calculated within each group",
      "rows": [
        {
          "label": "Paid learners",
          "value": 77.55,
          "display": "77.55%"
        },
        {
          "label": "Free learners",
          "value": 56.7,
          "display": "56.70%"
        }
      ],
      "max": 100
    },
    "github": "https://github.com/youssefelawadyy/customer-onboarding-segmentation-tableau"
  },
  {
    "slug": "global-sales-performance-power-bi",
    "title": "Global Sales Performance & Business Intelligence",
    "tool": "Power BI",
    "category": "Business intelligence",
    "summary": "A sales reporting case study that distinguishes orders from line items and compares unit demand across markets.",
    "problem": "Sales managers need a consistent way to compare geographic demand and activity without confusing transaction grain, extract coverage, or currency treatment.",
    "questions": [
      "Which markets account for the largest share of unit demand?",
      "How many distinct orders do the line records represent?",
      "What coverage and currency checks are needed before comparing financial performance?"
    ],
    "skills": [
      "Business intelligence",
      "Data modeling",
      "Geographic analysis",
      "Sales reporting"
    ],
    "metrics": [
      [
        "60,398",
        "Order lines"
      ],
      [
        "27,659",
        "Distinct orders"
      ],
      [
        "57.4%",
        "Unit demand in the U.S. and Australia"
      ]
    ],
    "dataset": "The supplied bicycle sales training extract includes an order-line fact table and product, customer, territory, and currency dimensions. The documented data spans six countries and December 2010 through January 2014.",
    "validation": "The Codex-assisted audit reproduced source aggregates and reviewed the original Power Query metadata and saved layouts. A concentration of 52,801 lines in 2013 calls for a coverage check before comparing activity by year.",
    "methodology": "Count distinct order identifiers separately from line records. Sum source units at line grain and join territory for market comparisons. Use unit demand for the geographic finding while the common monetary basis remains unverified.",
    "dashboardImage": {"src": "/approved/projects/global-sales-performance-power-bi.webp", "width": 1370, "height": 777, "alt": "Compact Global Sales Overview with market filters, monthly sales comparison, a world map and country breakdown.", "caption": "Alternate Executive Compact presentation. The displayed monetary KPIs, currency basis, model and refresh have not been verified against the original report. The case-study findings use the original project evidence."},
    "dashboard": "The documented original Power BI report imports five tables and presents cards, a sales trend, map, country detail, slicers, and bookmarks. The compact report is a separate version with a different embedded model. This case study follows the original report and independently calculated source metrics.",
    "insights": [
      "60,398 order lines represent 27,659 distinct orders.",
      "The United States contributed 21,344 units and Australia contributed 13,345 units, or 57.4% combined.",
      "Every source line has a quantity of one and zero discount, which limits pricing analysis."
    ],
    "recommendations": [
      "Investigate product mix and basket composition in the two largest unit markets.",
      "Confirm reporting coverage and the active date relationship before interpreting growth.",
      "Verify the monetary basis and currency treatment before comparing revenue across markets."
    ],
    "limitations": "Unit share does not measure revenue or profit. The data cannot test discount effectiveness. Parity between the original and compact Power BI models is unverified.",
    "source": "Supplied bicycle sales training extract. The provider is unverified.",
    "contribution": "Youssef presented the Power BI report as an educational portfolio project. Component-level starter material and authorship are unconfirmed. The subsequent Codex-assisted review checked source totals and saved report metadata.",
    "figure": {
      "title": "Unit demand in the two largest markets",
      "scope": "Units aggregated by sales territory · 60,398 total units across all markets",
      "rows": [
        {
          "label": "United States",
          "value": 21344,
          "display": "21,344"
        },
        {
          "label": "Australia",
          "value": 13345,
          "display": "13,345"
        }
      ],
      "max": 25000
    },
    "github": "https://github.com/youssefelawadyy/global-sales-performance-power-bi"
  }
];
