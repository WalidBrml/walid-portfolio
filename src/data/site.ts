// Central site configuration. Edit values here; no component changes needed.
const base = import.meta.env.BASE_URL // "/" locally, repo path on GitHub Pages

export const site = {
  name: 'Walid Bouremel',
  role: 'ERP & BI Consultant · Data Analyst',
  tagline: 'ERP & BI Consultant | Data Analyst',
  availability: 'ERP & BI Consultant at HALFWARE',
  intro:
    'I turn raw, complex business data into clear, actionable insights. I implement ERPNext solutions and build meaningful business intelligence with Python, SQL, Power BI and Tableau.',
  introHighlights: [
    'clear, actionable insights',
    'meaningful business intelligence',
    'Python',
    'SQL',
    'Power BI',
    'Tableau',
    'ERPNext',
  ],
  // Hero skill pills: `color` is the small indicator dot.
  heroSkills: [
    { name: 'ERPNext', color: '#FB923C' },
    { name: 'Power BI', color: '#F2C811' },
    { name: 'SQL', color: '#36DDF5' },
    { name: 'Python', color: '#5B8CFF' },
    { name: 'Tableau', color: '#A855F7' },
    { name: 'Excel', color: '#34D399' },
    { name: 'DAX & Power Query', color: '#F472B6' },
  ],
  email: 'walidbourmel44@gmail.com',
  phone: '+213 541 771 729',
  showPhone: false, // set to true to display the phone number in the Contact section
  location: 'Algeria',
  linkedin: 'https://www.linkedin.com/in/walid-bouremel/',
  linkedinLabel: 'linkedin.com/in/walid-bouremel',
  github: 'https://github.com/WalidBrml',
  githubLabel: 'github.com/WalidBrml',
  resumeUrl: `${base}Walid_Bouremel_CV.pdf`,
  resumeFileName: 'Walid_Bouremel_CV.pdf',
  photo: `${base}images/walid.webp`,
  photoFallback: `${base}images/walid.jpg`,
  footer: '© 2026 Walid Bouremel. Crafted with data & a little glow.',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
] as const

// Hero statistics card. `value` + `suffix` animate as a counter; set `text` to skip counting.
export const heroStats = [
  { label: 'Projects Completed', value: 7, suffix: '+' },
  { label: 'Power BI Dashboards', value: 4, suffix: '+' },
  { label: 'Records Cleaned', value: 1.2, suffix: 'M+', decimals: 1 },
  { label: 'Internships', value: 2, suffix: '' },
]

export const about = {
  eyebrow: '01 — About',
  heading: 'From data to insights, from insights to decisions.',
  headingAccent: 'insights to decisions.',
  paragraphs: [
    'I hold a Master’s degree in Computer Science, specializing in Data Analysis and Data Science, from the University of Algiers 1 (2024–2026), built on a Bachelor’s degree in Mathematics and Computer Science from the same university.',
    'My work centers on the full analytics workflow: extracting data, data cleaning, exploring it with Python and SQL, modeling it, and data visualization in Power BI dashboards that decision-makers can use. I also work with Tableau and advanced Excel, and I have applied Machine Learning forecasting methods such as SARIMA, LSTM and Random Forest.',
    'I currently work as an ERP & BI Consultant at HALFWARE, implementing and customizing ERPNext, and I lead Python and database practical sessions part-time at École Supérieure de Commerce. Before that, I completed a Data Science internship at the Directorate of Fisheries and Aquaculture of Algiers and a Database Administration internship at Banque Extérieure d’Algérie. I enjoy turning business questions into measurable analysis that supports data-driven decisions.',
  ],
  badges: ['Algeria', 'Data Analysis & Data Science', 'ERP & BI Consultant', 'Part-time Lecturer'],
  highlights: [
    'Master’s degree',
    'Data Analysis and Data Science',
    'Python',
    'SQL',
    'Power BI',
    'Tableau',
    'Machine Learning',
    'Business Intelligence',
    'data cleaning',
    'data visualization',
    'data-driven decisions',
    'ERPNext',
    'ERP & BI Consultant',
  ],
  floating: ['7 Certifications', '2 Internships'],
  // Counts of verified portfolio projects per tool. Edit if you add projects.
  projectCounts: [
    { label: 'Power BI Projects', value: 4 },
    { label: 'SQL Projects', value: 2 },
    { label: 'Python Projects', value: 4 },
    { label: 'Machine Learning Projects', value: 3 },
  ],
}
