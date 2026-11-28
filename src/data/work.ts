// The work story: home page timeline + the /work page. Edit here.
//
// PLACEHOLDERS: any text written as `soon('...')` shows on the site as a soft
// "more coming soon" note. Replace the whole `soon(...)` with a plain string
// when you have the real text, e.g.  text: 'I presented the roadmap to...'
// Search this file for "soon(" to find every placeholder.

export type Text = string | { placeholder: true; text: string };
export const soon = (text = 'More detail on this is on the way.'): Text => ({ placeholder: true, text });

export const story = {
  heading: 'The story so far',
  intro: "I didn't take the straight road into data platforms, and I think that's why I'm good at it.",
  cta: 'Read the full story',
};

export const chapters = [
  {
    id: 'engineering',
    years: '2016 – 2021',
    kicker: 'Chapter 1',
    title: 'Engineering school',
    place: 'B.S. Computer Science · CU Boulder',
    summary: "I showed up without a laptop and left writing C++. Data structures was where coding clicked for me.",
    takeaway: 'Learned to build',
    body: [
      "In high school I didn't know how to code. I didn't know what a terminal was, and I didn't even own a personal laptop. I got into CU Boulder's College of Engineering and Applied Science as a first-generation college student, mostly figuring it out as I went.",
      "Everything changed in data structures. Writing C++ and watching a better algorithm turn something slow into something instant was the moment I fell in love with code. It wasn't just making things work anymore; it was making them work well.",
      "I paired computer science with an entrepreneurship concentration, which turned out to matter more than I expected.",
    ] as Text[],
    footnotes: [] as { role: string; dates: string; text: Text }[],
  },
  {
    id: 'founder',
    years: '2017 – 2021',
    kicker: 'Chapter 2',
    title: 'Founder',
    place: 'Co-founder · CXO · Software engineering lead',
    summary: 'While still in school, I co-founded a legal-tech startup and led the software side.',
    takeaway: 'Learned to ship and sell',
    body: [
      'Patent attorneys juggle a lot of tools: email, Slack, Teams, document systems and the legal paperwork itself. Our product brought those into one place, and the long-term goal was a CRM built specifically for patent practices.',
      'I wore a lot of hats: writing the software, shaping the product, and figuring out what an attorney actually needs on a Tuesday afternoon. Our test case was a practicing patent attorney who used the software while we built it, and their feedback shaped almost every decision.',
      "We never made it to a beta or a production release. But building something for a real user, with no one to hand the hard parts to, taught me more about scope, trade-offs and customers than any class did.",
    ] as Text[],
    footnotes: [
      { role: 'CTO · Data consultant', dates: 'Apr – Aug 2021', text: soon('A short consulting stint where I led the technical side. Details coming soon.') },
    ],
  },
  {
    id: 'business',
    years: '2021 – 2022',
    kicker: 'Chapter 3',
    title: 'Business school',
    place: 'M.S. Business Analytics · CU Boulder Leeds School of Business',
    summary: 'I went back to learn why the business cares: machine learning, security analytics and the cloud.',
    takeaway: 'Learned why the business cares',
    body: [
      'The startup showed me that great code is not enough; it has to solve a problem someone will pay for. So I went to business school, focusing on big data and security analytics, to learn how data drives decisions.',
      'Two projects from that year that I still like:',
    ] as Text[],
    projects: [
      {
        name: 'Phishing URL classifier',
        text: 'A machine learning model that flags phishing links from the URL alone. I engineered features from the domain and path, trained a LinearSVC pipeline on the PhishStorm dataset, and hit 88% accuracy on about 24,000 test URLs. Containerized with Docker and served as a Streamlit app.',
        href: 'https://github.com/iamAngelSH/phishing_url',
        tags: ['scikit-learn', 'Docker', 'Streamlit', 'Security analytics'],
      },
      {
        name: 'Stock price predictor',
        text: 'A Streamlit app that pulls market data from Yahoo Finance and forecasts prices with support vector regression, built to make a model explorable by people who would never open a notebook.',
        href: 'https://github.com/iamAngelSH/streamlit_stockPrice',
        tags: ['scikit-learn', 'yfinance', 'Streamlit'],
      },
    ],
    footnotes: [
      { role: 'Data scientist intern', dates: 'Jan – Apr 2022', text: soon('My first data science role in industry. Details coming soon.') },
    ],
  },
  {
    id: 'g2m',
    years: '2022 – now',
    kicker: 'Chapter 4',
    title: 'G2M Insights',
    place: 'Consulting · Denver',
    summary: 'Where it all came together: from analyst bridging data and the business, to engineer setting the platform enterprises run on.',
    takeaway: 'Brought it all together',
    steps: ['Telco analyst', 'Profitability lead', 'Data platform engineer'],
    body: [
      "At G2M I work embedded with clients' data teams. My role grew from analyst, translating between engineers and the business, to staff data engineer, setting the architecture and governance standards whole delivery teams build on, and working directly with senior leadership to get the platform adopted.",
    ] as Text[],
    footnotes: [] as { role: string; dates: string; text: Text }[],
  },
];

// Client engagements, shown in Chapter 4 on /work. Keep clients unnamed.
export const engagements = [
  {
    id: 'platform',
    dates: '2026 – present',
    client: 'Global manufacturer',
    role: 'Staff Data Engineer',
    situation: 'A large enterprise was standardizing on Databricks, but every domain team had its own workspaces, conventions and ways of granting access. Governance lived in people\'s heads, and a second data warehouse was still running alongside.',
    myRole: 'I operate at senior-manager scope across the client\'s data engineering function: setting architecture and governance standards, administering the data platforms, and mentoring engineers joining the program.',
    built: [
      'An enterprise canonical data model, plus the code generator that turns it into quality-checked pipelines',
      'Infrastructure as code and CI guardrails that check governance, data quality and security on every change before it merges',
      'A consolidated workspace design that collapsed a sprawling environment without migrating data',
      'The landing architecture for retiring the second warehouse platform',
      'A sandbox pattern that lets AI agents work with governed data without reaching production',
    ],
    impact: [
      'The canonical model is now the shared foundation business domains source from',
      'Dozens of workspaces consolidated into a handful, cutting cloud spend',
      'A six-figure license cost on track to be retired',
      'Governance checks moved from after-the-fact audits to pull-request time',
    ],
    leadership: soon("How I worked with C-level sponsors to drive adoption of the platform. I'm writing this part up now."),
    stack: ['Databricks', 'Unity Catalog', 'Lakeflow', 'Asset Bundles', 'Bicep', 'GitHub Actions', 'Azure DevOps', 'Genie', 'Claude', 'Python', 'Snowflake', 'ADO', 'Azure', 'ADLS'],
  },
  {
    id: 'profitability',
    dates: '2025',
    client: 'Global manufacturer',
    role: 'Senior Analyst',
    situation: 'Finance needed one trusted view of customer profitability across regions, but the numbers lived in many ERP, planning and reporting systems that rarely agreed.',
    myRole: 'I led the build, and ran the validation cycles with finance, IT and executive stakeholders.',
    built: [
      'A governed profitability platform unifying more than ten source systems onto one conformed grain',
      'A release process that promotes changes to production through region-level sign-off gates in code',
    ],
    impact: [
      'Became the reference source for profitability and cost-driver reporting across multiple regions',
    ],
    leadership: soon('How I brought finance and executive stakeholders to trust one set of numbers. Coming soon.'),
    stack: ['Snowflake', 'Databricks', 'Python', 'SQL', 'Power BI'],
  },
  {
    id: 'telco',
    dates: '2022 – 2024',
    client: 'Telecommunications company',
    role: 'Senior Analyst',
    situation: 'Customer, billing and service-order data sat in separate systems, so reporting and campaign decisions were slow and often disagreed.',
    myRole: 'I sat between the data engineers and the business teams, turning what operations and marketing needed into pipelines and data products.',
    built: [
      'Snowflake and dbt pipelines feeding one centralized operational reporting layer',
      'Reusable data products that keep reporting and machine learning on one set of definitions',
      'Internal apps that gave operations teams self-service workflows with quality checks at the point of entry',
    ],
    impact: [
      'Downstream analytics and campaign decisioning ran from one shared layer',
    ],
    leadership: soon(),
    stack: ['Snowflake', 'dbt', 'Python', 'SQL', 'Retool', 'JavaScript'],
  },
];

export const throughLine = {
  heading: 'The through-line',
  text: [
    'Engineering school taught me to build. The startup taught me that building is only half of it. Business school taught me how decisions get made. My work now uses all three: designing platforms engineers like working on, that leaders trust enough to adopt.',
  ] as Text[],
};
