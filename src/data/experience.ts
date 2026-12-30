// Source: CV. Edit freely; the timeline renders in this order.
export interface Experience {
  title: string
  company: string
  industry: string
  dates: string
  description: string
  responsibilities: string[]
  tools: string[]
  highlights?: string[]
}

export const experienceHeading = {
  eyebrow: '03 — Experience',
  title: 'Professional Experience.',
  accent: 'Experience.',
  subtitle:
    'Practical experience applying data analytics and business intelligence to real-world organizational challenges.',
}

export const experiences: Experience[] = [
  {
    title: 'ERP & BI Consultant',
    company: 'HALFWARE',
    industry: 'ERP & Business Intelligence',
    dates: 'Nov 2026 – Present',
    description: 'Implementing, configuring and customizing ERPNext solutions to meet business requirements.',
    responsibilities: [
      'Migrate, clean, import and validate data across CRM, Human Resources, Inventory and Fleet Management.',
      'Design and optimize BI dashboards, custom reports and KPIs using SQL and data analytics tools.',
      'Build approval workflows, validation rules and process automation, notably for procurement and sales.',
      'Develop modules, DocTypes, print formats and document generation with the Frappe Framework.',
      'Ensure quality through functional testing, test plans, process validation and documentation.',
    ],
    tools: ['ERPNext', 'Frappe Framework', 'SQL', 'Data Migration', 'KPIs'],
    highlights: ['ERPNext'],
  },
  {
    title: 'Part-time Lecturer',
    company: 'École Supérieure de Commerce',
    industry: 'Higher education',
    dates: 'Oct 2026 – Present',
    description: 'Leading practical sessions in Python programming and databases.',
    responsibilities: [
      'Teach data modeling, the relational model and SQL.',
      'Prepare exercises and lab materials, support students and assess their work.',
    ],
    tools: ['Python', 'SQL', 'Data Modeling'],
    highlights: ['Python programming', 'databases'],
  },
  {
    title: 'Data Science Intern',
    company: 'Directorate of Fisheries and Aquaculture of Algiers',
    industry: 'Public sector · Fisheries & Aquaculture',
    dates: 'Feb 2026 – Apr 2026',
    description:
      'Worked on five years of sardine production data across 35 fishing ports. Performed exploratory data analysis, data preprocessing and statistical analysis to identify production patterns and trends.',
    responsibilities: [
      'Collected, cleaned and prepared fisheries production datasets.',
      'Applied PCA and K-Means for statistical analysis and clustering.',
      'Developed SARIMA and LSTM forecasting models.',
      'Created a Power BI dashboard to visualize production trends and analytical findings.',
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'PCA', 'K-Means', 'SARIMA', 'LSTM', 'Power BI'],
    highlights: ['five years of sardine production data', '35 fishing ports', 'exploratory data analysis'],
  },
  {
    title: 'Database Administration Intern',
    company: 'Banque Extérieure d’Algérie (BEA)',
    industry: 'Banking · Information Systems Department',
    dates: 'Feb 2024 – May 2024',
    description:
      'Participated in database administration activities, working with Oracle and MySQL database systems.',
    responsibilities: [
      'Assisted with database administration and monitoring.',
      'Worked with Oracle and MySQL database environments.',
      'Contributed to database security and maintenance activities.',
      'Explored database capacity planning and performance management.',
    ],
    tools: ['Oracle Database', 'MySQL', 'SQL', 'Database Administration'],
    highlights: ['database administration', 'Oracle', 'MySQL'],
  },
]
