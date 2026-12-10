export type Credential = {
  title: string;
  issuer: string;
  group: "analytics" | "banking";
  issueDate?: { iso: string; label: string };
  programPeriod?: string;
  description?: string;
  preview?: { src: string; alt: string; width: number; height: number };
  verificationUrl?: string;
};

export const credentials: readonly Credential[] = [
  {
    title: "Data Analyst Career Track",
    issuer: "365 Data Science",
    group: "analytics",
    issueDate: { iso: "2026-12-02", label: "December 2, 2026" },
    description: "77.5 CPE credits · 10 listed courses. Statistics, SQL, Python, Excel, Tableau, and data preparation.",
    preview: {"src": "/approved/credentials/data-analyst-career-track.webp", "width": 1920, "height": 1350, "alt": "Data Analyst Career Track transcript showing all 10 courses, with certificate ID and signatures masked."},
  },
  {
    title: "Power BI Developer Career Track",
    issuer: "365 Data Science",
    group: "analytics",
    issueDate: { iso: "2026-12-03", label: "December 3, 2026" },
    description: "63.5 CPE credits · 10 listed courses. Power Query, data modeling, DAX, KPI reporting, and presentation.",
    preview: {"src": "/approved/credentials/power-bi-developer-career-track.webp", "width": 1920, "height": 1350, "alt": "Power BI Developer Career Track transcript showing all 10 courses, with certificate ID and signatures masked."},
  },
  {
    title: "Certificate of Completion · Virtual Internship Program for University Students for LEAP 2024",
    issuer: "ALEXBANK",
    group: "banking",
    programPeriod: "August 18–September 3, 2024",
    preview: {"src": "/approved/credentials/alexbank-leap-2024.webp", "width": 827, "height": 575, "alt": "ALEXBANK certificate for the LEAP 2024 virtual internship, with signature masked."},
  },
  {
    title: "Certificate of Achievement · Rowad Summer Training Program",
    issuer: "Banque Misr",
    group: "banking",
    programPeriod: "August 13–September 7, 2023",
    preview: {"src": "/approved/credentials/banque-misr-rowad-2023.webp", "width": 943, "height": 666, "alt": "Banque Misr Rowad Summer Training Program certificate in Arabic, with signatures masked."},
  },
  {
    title: "Certificate of Completion · Future Employee for the Digital Era",
    issuer: "Commercial International Bank (CIB)",
    group: "banking",
    issueDate: { iso: "2023-08", label: "August 2023" },
    preview: {"src": "/approved/credentials/cib-digital-era-2023.webp", "width": 1080, "height": 650, "alt": "CIB certificate for the Future Employee for the Digital Era summer training program."},
  },
];
