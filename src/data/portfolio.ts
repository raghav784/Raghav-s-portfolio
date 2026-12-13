export interface ContactConfig {
  heading: string;
  supportingText: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  linkedinHandle: string;
  instagramUrl: string;
  instagramHandle: string;
  instagramProvided: boolean;
  resumeUrl: string;
  location: string;
}

export interface ExperienceMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyContext: string;
  location: string;
  type: string;
  period: string;
  summary: string;
  metrics: ExperienceMetric[];
  responsibilities: string[];
  focusAreas: {
    label: string;
    detail: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  program: string;
  degreeTag: string;
  timeline: string;
  status: 'Pursuing' | 'Completed';
  focus: string[];
}

export interface LeadershipCredential {
  id: string;
  category: 'Leadership' | 'Case Conclave' | 'Certification' | 'Athletics';
  title: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  code: string;
  description: string;
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ChartSeriesPoint {
  label: string;
  primary: number;
  secondary?: number;
  annotation?: string;
}

export interface ProjectChartData {
  title: string;
  subtitle: string;
  type: 'bar-comparison' | 'line-trend' | 'unit-waterfall';
  unit: string;
  isSampleData: boolean;
  dataBadgeText: string;
  sampleDisclaimer: string;
  primaryLegend: string;
  secondaryLegend?: string;
  points: ChartSeriesPoint[];
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  category: string;
  title: string;
  shortSubtitle: string;
  focus: string;
  tags: string[];
  timeframe: string;
  contextType: string;
  overview: string;
  businessProblem: string;
  analyticalApproach: string[];
  toolsAndMethodologies: string[];
  keyFindings: {
    title: string;
    detail: string;
  }[];
  strategicRecommendations: {
    horizon: string;
    action: string;
    rationale: string;
  }[];
  chart: ProjectChartData;
  secondaryVisual: {
    title: string;
    subtitle: string;
    isSampleData: boolean;
    rows: {
      dimension: string;
      metricLabel: string;
      interpretation: string;
    }[];
  };
}

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 */
export const portfolioConfig = {
  name: 'Raghav Khandelwal',
  monogram: 'RK',
  positioning: 'Finance | Business Analytics | Strategic Management',
  availability: 'Open to Opportunities',
  audio: {
    trackTitle: 'Minimalist Focus · Ambient',
    customTrackUrl: null as string | null,
  },
  hero: {
    headline: 'Turning Financial Insights Into Strategic Decisions.',
    supportingText:
      "I'm Raghav — currently pursuing my PGP in Strategic Business Management at Masters' Union with a BBA in Global Financial Operations and hands-on analytics experience optimizing sales, inventory, and unit economics.",
    primaryCta: 'Explore My Work',
    secondaryCta: 'Get In Touch',
    portraitImageUrl: `${import.meta.env.BASE_URL}raghav-portrait.jpg` as string | null,
    portraitAlt: 'Raghav Khandelwal — Finance, Business Analytics & Strategic Management',
  },
  about: {
    heading: 'Beyond the Numbers.',
    lead:
      'Financial statements and operational spreadsheets only tell half the story. What matters is the strategic judgment they unlock — how capital is allocated, where commercial friction slows growth, and how disciplined execution compounds enterprise value.',
    paragraphs: [
      "Currently pursuing a PGP in Strategic Business Management at Masters' Union following a BBA in Global Financial Operations at JECRC University, I combine academic grounding in corporate finance with practical distribution analytics from Indra Sales — where WMA forecasting, ABC SKU segmentation, and RFM retailer modeling translated directly into measurable savings and fewer stockouts.",
      'Whether dissecting B2B order velocity, evaluating product-level profitability, or structuring unit economics under competitive time pressure at national management conclaves, I work from first principles: isolate the true value drivers, validate assumptions with data, and turn diagnostics into crisp executive action.',
    ],
    pillars: [
      {
        code: '01',
        title: 'Financial Thinking',
        description:
          'Evaluating margin architecture, working capital dynamics, and financial ratios as signals of underlying operational health.',
      },
      {
        code: '02',
        title: 'Analytical Problem-Solving',
        description:
          'Deploying WMA forecasting, ABC Pareto segmentation, and RFM cohorts to expose bottlenecks and revenue concentration.',
      },
      {
        code: '03',
        title: 'Commercial Awareness',
        description:
          'Connecting pricing gaps, retailer availability, channel incentives, and inventory velocity to real-world P&L outcomes.',
      },
      {
        code: '04',
        title: 'Execution Leadership',
        description:
          'Leading 20+ member teams and managing operations for 12,000–15,000 fest attendees alongside competitive national athletics.',
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Meaningful.",
    supportingText:
      'Always interested in conversations around finance, business analytics, strategy, and opportunities to create measurable impact.',
    email: 'raghavkhandelwal784@gmail.com',
    phone: '+91 8290416267',
    linkedinUrl: 'https://www.linkedin.com/in/raghav-khandelwall',
    linkedinHandle: 'linkedin.com/in/raghav-khandelwall',
    instagramUrl: '',
    instagramHandle: 'Share your Instagram handle to link',
    instagramProvided: false,
    resumeUrl: `${import.meta.env.BASE_URL}Raghav-Khandelwal-CV.pdf`,
    location: 'Gurgaon / Jaipur, India',
  } satisfies ContactConfig,
};

export const experienceData: ExperienceItem[] = [
  {
    id: 'indra-sales',
    role: 'Business Analyst Intern',
    company: 'Indra Sales',
    companyContext: 'Kids wear distribution channel across wholesale & retail markets',
    location: 'Jaipur, Rajasthan',
    type: 'Sales Analytics & Distribution Operations',
    period: "Feb '26 – Jun '26",
    summary:
      'Built demand forecasting, SKU concentration, and B2B retailer segmentation models in Excel while supporting billing, dispatch coordination, and seasonal pricing across wholesale and retail channels.',
    metrics: [
      {
        value: '₹1.93L',
        label: 'Projected Annual Savings',
        context: 'Via WMA forecasting model (85–90% accuracy)',
      },
      {
        value: '72.3%',
        label: 'Revenue from 22.5% SKUs',
        context: 'ABC Pareto analysis across 80 active SKUs',
      },
      {
        value: '₹26.93L',
        label: 'Across 327 Orders',
        context: '13.2% YoY growth & 30% reduction in stockouts',
      },
      {
        value: '33% (3/9)',
        label: 'At-Risk Accounts Reactivated',
        context: 'RFM segmentation + 50-retailer field survey',
      },
    ],
    responsibilities: [
      'Built a Weighted Moving Average (WMA) forecasting model (85–90% accuracy), projecting ₹1.93L in annual savings.',
      'Ran ABC analysis on 80 SKUs, finding that 22.5% of SKUs generated 72.3% of total revenue.',
      'Segmented B2B retailers via RFM methodology, successfully reactivating 33% (3 of 9) of at-risk accounts.',
      'Analyzed ₹26.93L across 327 orders, tracking 13.2% YoY growth and 30% fewer stockouts.',
      'Surveyed 50 retailers across the territory, identifying 40% product availability gaps and 45% pricing gaps.',
      'Managed distributor order tracking, billing workflows, dispatch coordination, and daily Excel inventory reporting.',
    ],
    focusAreas: [
      {
        label: 'Demand Forecasting & Stockouts',
        detail: 'Applied WMA forecasting (85–90% accuracy) to guide stock allocation and cut stockout frequency by 30%.',
      },
      {
        label: 'SKU Pareto & Pricing Diagnostics',
        detail: 'Isolated the core 22.5% SKU cohort driving 72.3% of revenue and uncovered 45% pricing gaps via 50 retailer interviews.',
      },
      {
        label: 'B2B Account Retention (RFM)',
        detail: 'Scored distributor and retailer purchase recency/frequency/monetary value to win back 33% of at-risk accounts.',
      },
      {
        label: 'Billing & Dispatch Operations',
        detail: 'Tracked 327 orders (₹26.93L) across billing and dispatch workflows to support smooth daily fulfilment.',
      },
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'masters-union',
    institution: "Masters' Union",
    location: 'Gurgaon, Haryana',
    program: 'PGP – Strategic Business Management (Mastercamp)',
    degreeTag: 'Postgraduate Programme',
    timeline: "Jul '26 – Present · Expected Graduation: July 2027",
    status: 'Pursuing',
    focus: [
      'Strategic Management & Competitive Positioning',
      'Business Analytics & Applied Financial Decision-Making',
      'Practitioner-Led Commercial Problem Solving',
    ],
  },
  {
    id: 'jecrc-university',
    institution: 'JECRC University',
    location: 'Jaipur, Rajasthan',
    program: 'BBA – Global Financial Operations',
    degreeTag: 'Undergraduate Degree',
    timeline: "Aug '23 – Jul '26 · Graduated July 2026",
    status: 'Completed',
    focus: [
      'Global Financial Operations & Corporate Reporting',
      'Financial Ratio Analysis & Risk Management',
      'Head of Certification & Admin Teams — JU Rhythm Cultural Fest',
    ],
  },
  {
    id: 'pole-star-school',
    institution: 'Pole Star The School',
    location: 'Didwana, Rajasthan',
    program: 'Senior Secondary Education (Class XII)',
    degreeTag: 'High School',
    timeline: 'Graduated Apr 2023',
    status: 'Completed',
    focus: [
      'Represented School at Regional-Level Basketball Championship (2021–2022)',
      'Qualified for National-Level Basketball Tournament (Mar 2022)',
    ],
  },
];

export const leadershipAndCredentials: LeadershipCredential[] = [
  {
    id: 'vyapaarotsav',
    category: 'Case Conclave',
    title: 'Vyapaarotsav: Bizz-Bright-Boundless',
    organization: 'Business & Finance Conclave by UPSCALE · Jaipur',
    period: 'Case Competition',
    highlights: [
      'Solved real-world business and financial case studies during a competitive entrepreneurship and management conclave.',
      'Formulated strategic recommendations covering global financial operations, risk management, and market positioning.',
      'Evaluated cross-border transaction frameworks and unit economics to build scalable business models under tight deadlines.',
    ],
  },
  {
    id: 'ju-rhythm-cert',
    category: 'Leadership',
    title: 'Head of Certification Department & Head of Admin Team',
    organization: 'JU Rhythm Cultural Fest · JECRC University',
    period: 'Campus Leadership',
    highlights: [
      'Led a 21-member team managing the accurate distribution of 8,000+ certificates, cash prizes, trophies, and gift vouchers.',
      'Coordinated admin and security teams managing crowd flow, entry gates, and safety for 12,000–15,000 attendees across multiple stages.',
    ],
  },
  {
    id: 'udemy-brand',
    category: 'Certification',
    title: 'Branding and Brand Management',
    organization: 'Udemy',
    period: "Oct '25",
    highlights: [
      'Completed specialized certification focused on brand positioning, customer perception, and commercial brand strategy.',
    ],
  },
  {
    id: 'basketball',
    category: 'Athletics',
    title: 'National & Regional-Level Basketball Competitor',
    organization: 'Pole Star The School',
    period: "Mar '22 – Aug '22",
    highlights: [
      'Qualified for the National-Level Basketball Tournament (Mar 2022), demonstrating high-pressure teamwork and competitive discipline.',
      'Represented Pole Star The School at the Regional-Level Basketball Championship across the 2021–2022 season.',
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'finance',
    code: 'CAT // 01',
    title: 'Finance & Analytical',
    description:
      'Core capabilities spanning corporate financial analysis, operational metrics, and distribution economics.',
    skills: [
      { name: 'Financial Analysis' },
      { name: 'Financial Reporting' },
      { name: 'Financial Modelling', note: 'Developing' },
      { name: 'Financial Ratio Analysis' },
      { name: 'Global Financial Operations' },
      { name: 'Business Performance Analysis' },
    ],
  },
  {
    id: 'strategy',
    code: 'CAT // 02',
    title: 'Business & Strategy',
    description:
      'Connecting analytical diagnostics with commercial execution, channel strategy, and risk governance.',
    skills: [
      { name: 'Business Analytics' },
      { name: 'Strategic Management' },
      { name: 'Distribution & Inventory Ops' },
      { name: 'Market Research' },
      { name: 'Commercial Analysis' },
      { name: 'Risk Management' },
    ],
  },
  {
    id: 'tools',
    code: 'CAT // 03',
    title: 'Tools',
    description:
      'Analytical spreadsheet modelling, executive presentation craft, and collaborative workflows.',
    skills: [
      { name: 'Microsoft Excel' },
      { name: 'Microsoft PowerPoint' },
      { name: 'Microsoft Office' },
      { name: 'Google Workspace' },
      { name: 'Canva' },
    ],
  },
  {
    id: 'professional',
    code: 'CAT // 04',
    title: 'Leadership & Execution',
    description:
      'Stakeholder alignment, large-scale event administration, and structured communication.',
    skills: [
      { name: 'Stakeholder Management' },
      { name: 'Team Leadership' },
      { name: 'Crowd & Event Management' },
      { name: 'Communication' },
      { name: 'Problem-Solving' },
      { name: 'Social Media Marketing' },
      { name: 'Content Writing' },
    ],
  },
];

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: 'business-analytics-sales-efficiency',
    index: '01',
    category: 'Business Analytics & Distribution',
    title: 'Business Analytics & Sales Efficiency',
    shortSubtitle:
      'Applying WMA demand forecasting, ABC SKU segmentation, and RFM retailer analytics to wholesale & retail kids-wear distribution at Indra Sales.',
    focus:
      'Improving sales efficiency, SKU inventory allocation, and B2B retailer retention using Excel-based forecasting and field market diagnostics.',
    tags: ['WMA Forecasting', 'ABC Analysis (80 SKUs)', 'RFM Segmentation', '₹26.93L Order Book'],
    timeframe: "Feb '26 – Jun '26",
    contextType: 'Indra Sales · Jaipur Distribution Analytics',
    overview:
      'Within regional wholesale and retail kids-wear distribution at Indra Sales, reactive ordering and uniform retailer servicing created simultaneous stockouts on high-velocity SKUs and capital lock-up in slow movers. Analyzing ₹26.93L across 327 orders alongside 50 retailer field surveys enabled targeted forecasting, SKU prioritization, and account reactivation.',
    businessProblem:
      'Without SKU-level velocity stratification or systematic account health tracking, replenishment lagged seasonal shifts and at-risk B2B buyers quietly churned—compounded by 40% product availability gaps and 45% pricing mismatches uncovered in the retail market.',
    analyticalApproach: [
      'Constructed a Weighted Moving Average (WMA) demand forecasting model in Excel achieving 85–90% accuracy and projecting ₹1.93L in annual savings.',
      'Executed ABC Pareto segmentation across 80 active SKUs to separate revenue-driving core items from long-tail inventory.',
      'Applied Recency-Frequency-Monetary (RFM) scoring across B2B retailer accounts to flag dormant and at-risk buyers for targeted outreach.',
      'Conducted a structured field survey of 50 retailers while tracking 327 orders (₹26.93L) across billing and dispatch cycles.',
    ],
    toolsAndMethodologies: [
      'Microsoft Excel (WMA Forecasting, ABC & RFM Models)',
      'Order Book & YoY Variance Tracking (327 Orders)',
      '50-Retailer Field Survey (Availability & Pricing)',
      'Distributor Billing & Dispatch Coordination',
    ],
    keyFindings: [
      {
        title: 'Extreme SKU Revenue Concentration (22.5% → 72.3%)',
        detail:
          'ABC segmentation across 80 SKUs proved that just 22.5% of SKUs accounted for 72.3% of total revenue—requiring protected safety-stock priority.',
      },
      {
        title: 'Forecasting Accuracy Cut Stockouts by 30%',
        detail:
          'Deploying the 85–90% accurate WMA model alongside 13.2% YoY growth tracking reduced stockout incidents by 30% and projected ₹1.93L in annual savings.',
      },
      {
        title: 'Market Availability (40%) & Pricing Gaps (45%)',
        detail:
          'Field interviews with 50 retailers surfaced 40% stock availability gaps and 45% pricing friction, while RFM outreach reactivated 33% (3 of 9) of at-risk B2B accounts.',
      },
    ],
    strategicRecommendations: [
      {
        horizon: 'Inventory Allocation',
        action: 'Ring-Fence Safety Stock for Top 22.5% Core SKUs',
        rationale:
          'Protect availability on the 18 core SKUs driving 72.3% of revenue using rolling WMA reorder triggers before seasonal peaks.',
      },
      {
        horizon: 'Account Retention',
        action: 'Institutionalize Monthly RFM At-Risk Outreach',
        rationale:
          'Scale the RFM win-back cadence that reactivated 33% (3/9) of slipping B2B accounts into a recurring monthly commercial check-in.',
      },
      {
        horizon: 'Pricing & Coverage',
        action: 'Re-Calibrate Tiered Wholesale Pricing Brackets',
        rationale:
          'Address the 45% pricing and 40% availability gaps identified in the 50-retailer survey through targeted seasonal bundling.',
      },
    ],
    chart: {
      title: 'Indra Sales Verified Analytics Snapshot (80 SKUs · 327 Orders)',
      subtitle: 'Key operational percentages measured during the Feb–Jun 2026 Business Analyst internship.',
      type: 'bar-comparison',
      unit: '%',
      isSampleData: false,
      dataBadgeText: 'Verified Internship Metrics',
      sampleDisclaimer: '',
      primaryLegend: 'Measured Share / Impact (%)',
      points: [
        {
          label: 'ABC Top-Tier Concentration (22.5% of 80 SKUs)',
          primary: 72.3,
          annotation: '72.3% of total revenue',
        },
        {
          label: 'WMA Forecasting Accuracy',
          primary: 87.5,
          annotation: '85–90% accuracy · ₹1.93L est. savings',
        },
        {
          label: 'Pricing Gaps Identified (50 Retailers)',
          primary: 45,
          annotation: '45% pricing · 40% availability gaps',
        },
        {
          label: 'At-Risk B2B Reactivation & Stockout Drop',
          primary: 33,
          secondary: 30,
          annotation: '33% reactivated (3/9) · 30% fewer stockouts',
        },
      ],
    },
    secondaryVisual: {
      title: 'Verified Performance Ledger (Indra Sales)',
      subtitle: 'Observed commercial and operational outputs across wholesale & retail channels.',
      isSampleData: false,
      rows: [
        {
          dimension: 'Order Volume',
          metricLabel: '₹26.93L across 327 Orders',
          interpretation: 'Tracked 13.2% YoY revenue growth alongside billing & dispatch synchronization.',
        },
        {
          dimension: 'Forecasting Impact',
          metricLabel: '₹1.93L Projected Annual Savings',
          interpretation: 'Driven by 85–90% WMA demand forecast accuracy and 30% reduction in stockouts.',
        },
        {
          dimension: 'Retailer Intelligence',
          metricLabel: '50 Surveyed · 33% (3/9) Reactivated',
          interpretation: 'Combined RFM scoring with field interviews uncovering 40% availability & 45% pricing gaps.',
        },
      ],
    },
  },
  {
    slug: 'financial-data-analysis',
    index: '02',
    category: 'Corporate Finance & Ratio Diagnostics',
    title: 'Financial Data Analysis',
    shortSubtitle:
      'Evaluating profitability drivers, ratio structure, and sustainable growth mechanics in a product-based organization.',
    focus:
      'Financial performance analysis, profitability, financial ratios, business growth, and data-driven decisions in a product-based organization.',
    tags: ['Profitability Analysis', 'Ratio Diagnostics', 'Working Capital', 'Margin Structure'],
    timeframe: 'Financial Research Study',
    contextType: 'Financial Performance & Valuation Lens',
    overview:
      'Top-line revenue growth in product-based enterprises frequently masks margin compression, rising working capital intensity, or inefficient asset utilization. This project establishes an integrated financial statement diagnostic linking income statement profitability with balance sheet efficiency.',
    businessProblem:
      'Management teams tracking revenue growth in isolation risk overlooking eroding gross margins, lengthening receivable cycles, and deteriorating return on capital employed (ROCE) as scale increases.',
    analyticalApproach: [
      'Constructed common-size Income Statement and Balance Sheet views to track structural cost shifts across periods.',
      'Decomposed Return on Equity (ROE) via DuPont analysis into Net Margin, Asset Turnover, and Financial Leverage.',
      'Assessed liquidity and cash conversion cycle (DIO, DSO, DPO) to evaluate how growth is funded operationally.',
      'Benchmarked operating leverage sensitivity against fixed vs. variable cost behavior.',
    ],
    toolsAndMethodologies: [
      'DuPont ROE Decomposition',
      'Common-Size & Horizontal Financial Analysis',
      'Cash Conversion Cycle (CCC) Modelling',
      'Microsoft Excel Financial Schedules',
    ],
    keyFindings: [
      {
        title: 'Gross-to-EBITDA Bridge Discipline',
        detail:
          'Separating input-cost inflation from SG&A scaling reveals whether margin pressure originates in procurement or overhead expansion.',
      },
      {
        title: 'Working Capital as a Silent Cash Drain',
        detail:
          'In product organizations, slight elongations in inventory days and receivables can offset reported accounting profit at the cash flow level.',
      },
      {
        title: 'Quality of Growth Assessment',
        detail:
          'Sustainable growth depends on Asset Turnover keeping pace with revenue expansion rather than relying on balance sheet leverage.',
      },
    ],
    strategicRecommendations: [
      {
        horizon: 'Profitability',
        action: 'Institute SKU-Level Contribution Margin Reviews',
        rationale:
          'Identify high-volume, low-margin product lines diluting blended gross margin and adjust pricing or bundling.',
      },
      {
        horizon: 'Capital Efficiency',
        action: 'Tighten Cash Conversion Cycle Governance',
        rationale:
          'Align credit terms with distributor payment discipline and optimize safety-stock buffers to release trapped liquidity.',
      },
      {
        horizon: 'Strategic Planning',
        action: 'Anchor Capex & Expansion to ROIC Hurdles',
        rationale:
          'Ensure incremental growth investments generate returns meaningfully above the firm’s cost of capital.',
      },
    ],
    chart: {
      title: 'Quarterly Margin Trajectory (Illustrative Model)',
      subtitle: 'Sample quarterly trend illustrating Gross Margin vs. Operating Margin progression.',
      type: 'line-trend',
      unit: '% Margin',
      isSampleData: true,
      dataBadgeText: 'Sample Placeholder Data',
      sampleDisclaimer:
        'Sample placeholder financial trajectory used to demonstrate analytical structure — not actual organizational data.',
      primaryLegend: 'Gross Margin (%)',
      secondaryLegend: 'Operating Margin (%)',
      points: [
        { label: 'Q1 (Model)', primary: 38.5, secondary: 14.2, annotation: 'Baseline cost structure' },
        { label: 'Q2 (Model)', primary: 37.8, secondary: 13.6, annotation: 'Input cost pressure' },
        { label: 'Q3 (Model)', primary: 39.2, secondary: 15.1, annotation: 'Mix optimization' },
        { label: 'Q4 (Model)', primary: 40.4, secondary: 16.4, annotation: 'Operating leverage realized' },
      ],
    },
    secondaryVisual: {
      title: 'Core Ratio Diagnostic Suite',
      subtitle: 'Primary financial lenses applied to evaluate organizational health.',
      isSampleData: false,
      rows: [
        {
          dimension: 'Profitability',
          metricLabel: 'Gross Margin, EBITDA %, Net Profit Margin',
          interpretation: 'Tests pricing power and operating cost discipline across scale.',
        },
        {
          dimension: 'Efficiency',
          metricLabel: 'Inventory Turnover & Asset Turnover',
          interpretation: 'Measures revenue generated per rupee deployed in operating assets.',
        },
        {
          dimension: 'Liquidity & Solvency',
          metricLabel: 'Current Ratio, Interest Coverage, Debt/Equity',
          interpretation: 'Evaluates balance sheet resilience under demand or rate shocks.',
        },
      ],
    },
  },
  {
    slug: 'nukkad-bites-case-analysis',
    index: '03',
    category: 'Unit Economics & Strategy Case',
    title: 'Business Case Analysis: Nukkad Bites',
    shortSubtitle:
      'Deconstructing contribution per order, unit economics, customer behavior, and operational levers for sustainable profitability.',
    focus:
      'Business performance, contribution per order, unit economics, customer behaviour, operational inefficiencies, and profitability.',
    tags: ['Unit Economics', 'Contribution Margin', 'Customer Behavior', 'Operational Strategy'],
    timeframe: 'Business Strategy Case Study',
    contextType: 'Consumer Foodservice / QSR Economics',
    overview:
      'High-frequency food and beverage concepts often experience strong top-line demand while struggling to convert order volume into durable store-level cash flow. This case analysis examines Nukkad Bites through the lens of contribution per order, customer repeat dynamics, and operational efficiency.',
    businessProblem:
      'Rising customer acquisition costs, aggregator commissions, discounting pressure, and kitchen/fulfilment inefficiencies can compress Contribution Margin 1 & 2, leaving growth unprofitable at the unit level.',
    analyticalApproach: [
      'Built a granular per-order unit economics waterfall separating Average Order Value (AOV), COGS, packaging, fulfillment/commission, and variable marketing.',
      'Analyzed customer ordering behavior across AOV bands, repeat frequency, and channel mix (direct vs. third-party platforms).',
      'Evaluated operational bottlenecks in prep time, wastage/spoilage, and peak-hour throughput.',
      'Modelled sensitivity scenarios testing how AOV uplift and direct-order migration impact break-even order volume.',
    ],
    toolsAndMethodologies: [
      'Contribution Margin (CM1 / CM2) Waterfall',
      'Break-Even Order Volume Sensitivity',
      'Channel Mix & Customer Cohort Mapping',
      'Microsoft Excel & Strategic Case Synthesis',
    ],
    keyFindings: [
      {
        title: 'AOV Threshold Determines Unit Viability',
        detail:
          'Small-ticket orders absorb fixed packaging and delivery fees disproportionately, driving negative or thin contribution per order.',
      },
      {
        title: 'Channel Dependency Compresses Margin',
        detail:
          'Over-reliance on third-party aggregator channels limits margin capture compared to repeat direct or walk-in customer cohorts.',
      },
      {
        title: 'Operational Wastage & Prep Variance',
        detail:
          'Tightening ingredient standardization and peak-hour prep workflows directly protects food-cost percentage without compromising speed.',
      },
    ],
    strategicRecommendations: [
      {
        horizon: 'Menu & Pricing',
        action: 'Engineer Combos & Add-Ons to Lift AOV',
        rationale:
          'Bundling high-margin beverages or sides increases AOV while spreading fixed packaging and delivery costs across a larger basket.',
      },
      {
        horizon: 'Channel Strategy',
        action: 'Convert Repeat Aggregator Buyers to Direct',
        rationale:
          'Use targeted loyalty incentives on repeat touchpoints to shift high-frequency customers toward higher-margin direct ordering.',
      },
      {
        horizon: 'Store Operations',
        action: 'Standardize Prep & Portion Governance',
        rationale:
          'Track daily food-cost variance and peak-hour ticket times to cut spoilage and elevate order capacity during demand surges.',
      },
    ],
    chart: {
      title: 'Per-Order Contribution Economics Waterfall (Illustrative Model)',
      subtitle: 'Sample unit economics breakdown demonstrating how AOV converts to net contribution per order.',
      type: 'unit-waterfall',
      unit: 'INR (Sample)',
      isSampleData: true,
      dataBadgeText: 'Sample Placeholder Data',
      sampleDisclaimer:
        'Sample placeholder unit-economics model for structural demonstration — values are illustrative and not actual Nukkad Bites financials.',
      primaryLegend: 'Order Value / Contribution Flow (₹)',
      points: [
        { label: 'Avg Order Value', primary: 260, annotation: 'Gross basket realization' },
        { label: 'COGS & Packaging', primary: -104, annotation: '~40% food & pack cost' },
        { label: 'Channel & Delivery', primary: -62, annotation: 'Platform + fulfillment fee' },
        { label: 'Promo / Discount', primary: -24, annotation: 'Customer acquisition offer' },
        { label: 'CM2 / Order', primary: 70, annotation: 'Contribution toward fixed store opex' },
      ],
    },
    secondaryVisual: {
      title: 'Unit Profitability Levers',
      subtitle: 'Strategic variables governing break-even velocity and store profitability.',
      isSampleData: false,
      rows: [
        {
          dimension: 'Basket Size (AOV)',
          metricLabel: 'Combo Attachment & Upsell Rate',
          interpretation: 'Primary lever to dilute per-order fixed packaging and logistics overhead.',
        },
        {
          dimension: 'Repeat Retention',
          metricLabel: '30-Day Repeat Rate & Direct Share',
          interpretation: 'Lowers blended CAC and reduces third-party commission drag.',
        },
        {
          dimension: 'Kitchen Throughput',
          metricLabel: 'Prep Time & Wastage %',
          interpretation: 'Protects gross margin while increasing peak-hour order fulfillment.',
        },
      ],
    },
  },
];
