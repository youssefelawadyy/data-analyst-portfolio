import { projects } from "./projects";

export type AnalyticalTool = {
  name: string;
  category: string;
  logo: { src: string; width: number; height: number };
  capabilities: readonly string[];
  evidence: { kind: "training"; note?: string } | { kind: "project"; projectSlugs: readonly string[]; note?: string };
};

export const toolkit: readonly AnalyticalTool[] = [
  {
    name: "Excel",
    category: "Financial & Data Analysis",
    logo: { src: "/approved/tools/excel.webp", width: 186, height: 192 },
    capabilities: ["PivotTables", "Excel formulas", "Financial KPI reporting", "Interactive dashboards"],
    evidence: { kind: "project", projectSlugs: ["drinko-financial-sales-dashboard"], note: "DRINKO was implemented in WPS Spreadsheets." },
  },
  {
    name: "SQL",
    category: "Data Querying",
    logo: { src: "/approved/tools/sql.webp", width: 367, height: 192 },
    capabilities: ["Relational data querying", "Joins", "Aggregations", "Analytical queries"],
    evidence: { kind: "training" },
  },
  {
    name: "Python",
    category: "Data Exploration",
    logo: { src: "/approved/tools/python.webp", width: 192, height: 192 },
    capabilities: ["Data preparation", "Data manipulation", "Exploratory data analysis", "Pandas and NumPy"],
    evidence: { kind: "training" },
  },
  {
    name: "Power BI",
    category: "Business Intelligence",
    logo: { src: "/approved/tools/power-bi.webp", width: 145, height: 192 },
    capabilities: ["Data modeling", "Power Query", "DAX-based reporting", "Interactive visualizations"],
    evidence: { kind: "project", projectSlugs: ["global-sales-performance-power-bi"] },
  },
  {
    name: "Tableau",
    category: "Data Visualization",
    logo: { src: "/approved/tools/tableau.webp", width: 384, height: 81 },
    capabilities: ["Visual analytics", "Customer segmentation", "Cohort analysis", "Data storytelling"],
    evidence: { kind: "project", projectSlugs: ["customer-onboarding-segmentation-tableau"] },
  },
];

export function getToolProjects(tool: AnalyticalTool) {
  const evidence = tool.evidence;
  return evidence.kind === "project"
    ? projects.filter(({ slug }) => evidence.projectSlugs.includes(slug))
    : [];
}
