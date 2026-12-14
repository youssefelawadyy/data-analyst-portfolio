export type JourneyMilestone = {
  kind: "Academic education" | "Employment" | "Internship training" | "Professional training" | "Independent projects";
  organization: string;
  title: string;
  period: string;
  description: string;
  href?: string;
};

export const journey: readonly JourneyMilestone[] = [
  { kind: "Independent projects", organization: "Analytics portfolio", title: "Applied analytics case studies", period: "2026", description: "Explored commercial performance, customer onboarding, geographic sales demand, student conversion, and real estate sales through educational portfolio projects.", href: "#projects" },
  { kind: "Professional training", organization: "365 Data Science", title: "Data Analyst and Power BI Developer career tracks", period: "December 2026", description: "Studied analysis, visualization, Power Query, and data modeling. Applied those topics through hands-on reporting and portfolio work.", href: "#certifications" },
  { kind: "Professional training", organization: "Digital Egypt Pioneers Initiative (DEPI)", title: "SAP & ERP Consultant Trainee", period: "July–December 2026", description: "Studied enterprise systems and financial workflows, including general ledger, accounts payable, and accounts receivable in SAP FI." },
  { kind: "Academic education", organization: "Cairo University", title: "B.Sc. in Business, Financial Accounting major", period: "2021–2025", description: "Built a foundation in financial accounting and in understanding how businesses record and interpret performance." },
  { kind: "Internship training", organization: "ALEXBANK", title: "LEAP 2024 Virtual Internship", period: "August–September 2024", description: "Completed the university-student virtual program on generative AI, connecting banking with emerging technology." },
  { kind: "Employment", organization: "Couponak", title: "Online Sales Representative", period: "June 2023–August 2024", description: "Worked with customers and used segmentation and pipeline tracking to inform sales conversations." },
  { kind: "Internship training", organization: "Banque Misr", title: "Rowad Summer Training Program, Financial Sector", period: "August 13–September 7, 2023", description: "Completed the bank’s financial-sector summer training. The placement provided context for financial processes and banking operations." },
  { kind: "Internship training", organization: "Commercial International Bank (CIB)", title: "Future Employee for the Digital Era", period: "August 2023", description: "Completed the online summer training program, with exposure to digital banking and customer-facing financial products." },
];
