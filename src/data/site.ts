import { soon, type Text } from './text';
// All site copy lives here. Edit this file to update the site.

export const person = {
  name: 'Angel Santana Hernandez',
  shortName: 'Angel Santana',
  role: 'Staff Data Engineer · Data Platform Engineering · Denver',
  tagline:
    'I build the data platforms other teams build on: Databricks architecture, Unity Catalog governance, and infrastructure as code that turns access and quality rules into reviewed, automated checks.',
  email: 'angelash303@gmail.com',
  // Drop a square photo at public/headshot.jpg and set this to 'headshot.jpg'.
  headshot: null as string | null,
  resume: 'resume.pdf',
};

export const links = {
  github: 'https://github.com/angel-sh303',
  linkedin: 'https://www.linkedin.com/in/angelsantanahernandez/',
  youtube: 'https://www.youtube.com/channel/UC_wflkTmHOsQ0gTrDhOs7bQ',
};

export const meta = {
  title: 'Angel Santana Hernandez · Data Platform Engineer',
  description:
    'Data platform engineer in Denver. I design Databricks platforms, Unity Catalog governance and infrastructure as code that delivery teams build on.',
};

export const about = [
  "I'm a data platform engineer at G2M Insights in Denver. I lead data engineering work for large enterprise clients, setting the architecture and governance standards their delivery teams build against.",
  "I started in software. While studying computer science at CU Boulder, I co-founded a startup building productivity tools for patent attorneys, then moved into data through a master's in business analytics. As a first-generation college graduate, I know how opaque this industry can look from the outside, and I still try to make it easier for the people coming in behind me.",
  'Outside client work, I build things on my own time, usually to learn a cloud service properly by running it in production.',
];

export const offTheClock = {
  text: 'Weekends in the mountains. My goldendoodle sets the itinerary: no river or creek, no trip. Otherwise: side projects, gaming, family.',
  // Replace with real photos in public/photos/ (e.g. { src: 'photos/dog.jpg', alt: '...' }).
  photos: [
    { src: null as string | null, alt: 'Me and my goldendoodle', label: 'With my goldendoodle', icon: 'paw' },
    { src: null as string | null, alt: 'A Colorado mountain town', label: 'Colorado mountain towns', icon: 'mountain' },
  ],
};

export const employer = { name: 'G2M Insights', dates: 'Sept 2022 – present' };

export const featuredRole = {
  label: '2026 – present · Global manufacturer',
  title: 'Staff Data Engineer',
  points: [
    'Architected the enterprise canonical data model and the generator that turns it into governed pipelines.',
    "Co-designed the platform's infrastructure as code and the CI guardrails on every change.",
    'Consolidated a sprawling multi-workspace environment without migrating data, cutting cloud spend.',
  ],
};

export const otherRoles = [
  {
    label: '2025 · Global manufacturer',
    title: 'Senior Analyst',
    text: 'Led a governed, multi-region customer profitability platform that became the reference for finance reporting.',
  },
  {
    label: '2022 – 2024 · Telecommunications company',
    title: 'Senior Analyst',
    text: 'Built Snowflake and dbt pipelines unifying customer, billing and service data into one reporting layer.',
  },
];

export const earlier =
  'Earlier: co-founder and software lead at a legal-tech startup (2017 – 2021) · B.S. Computer Science and M.S. Business Analytics, CU Boulder';

// Projects section on the home page: one spotlight + a short list.
export const projects = {
  heading: "What I'm building",
  spotlight: {
    label: 'Project spotlight · Live since Nov 2026',
    title: '305 Report',
    text: "I love gaming, so when GTA VI launched I built a clips channel that runs itself: it finds the moments blowing up on Twitch, renders captioned Shorts, and posts them to TikTok and YouTube.",
    cta: 'Read the case study',
    href: '/projects/305-report',
    channels: [
      { label: 'YouTube', href: 'https://www.youtube.com/@305Report/shorts' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@305report' },
    ],
    // Stats come from src/data/pipeline.ts (intro.stats).
  },
  more: [
    {
      slug: 'angelsantana-io',
      name: 'angelsantana.io',
      text: 'This site. Light and graphite themes, a CSS-only starfield that respects reduced motion, and every page built to static HTML.',
      tags: ['Astro', 'CSS', 'GitHub Actions'],
      year: '2026',
      href: 'https://github.com/angel-sh303/angelsantana.io',
      linkLabel: 'Code',
      caseStudy: [
        { heading: 'Why I rebuilt it', text: soon('My old site was a 2021 React app that search engines could barely read, so I started over from scratch.') },
        { heading: 'How it works', text: soon('Astro, theme tokens, the starfield and the GitHub Pages deploy, explained.') },
        { heading: 'What I learned', text: soon('What I would keep, and what I would do differently next time.') },
      ] as { heading: string; text: Text }[],
    },
    {
      slug: 'phishing-url-classifier',
      name: 'Phishing URL classifier',
      text: 'Flags phishing links from the URL alone, with 88% accuracy on about 24,000 test URLs. Containerized and served as a web app.',
      tags: ['scikit-learn', 'Docker', 'Streamlit'],
      year: '2022',
      href: 'https://github.com/iamAngelSH/phishing_url',
      linkLabel: 'Code',
      caseStudy: [
        { heading: 'The problem', text: soon('Why flagging a phishing link from the URL alone is useful, and hard.') },
        { heading: 'How it works', text: soon('Domain and path feature engineering, a LinearSVC pipeline trained on the PhishStorm dataset, and the Streamlit app.') },
        { heading: 'What I learned', text: soon('What my first security ML project taught me about features versus models.') },
      ] as { heading: string; text: Text }[],
    },
    {
      slug: 'stock-price-predictor',
      name: 'Stock price predictor',
      text: 'Pulls market data from Yahoo Finance and forecasts prices with support vector regression, in an app anyone can explore.',
      tags: ['scikit-learn', 'yfinance', 'Streamlit'],
      year: '2022',
      href: 'https://github.com/iamAngelSH/streamlit_stockPrice',
      linkLabel: 'Code',
      caseStudy: [
        { heading: 'The idea', text: soon('Making a forecasting model explorable by people who never open a notebook.') },
        { heading: 'How it works', text: soon('Yahoo Finance data, support vector regression and the Streamlit interface.') },
        { heading: 'What I learned', text: soon('Why price forecasting is humbling, and what building for non-technical users taught me.') },
      ] as { heading: string; text: Text }[],
    },
  ],
};

export const notes = [
  {
    slug: 'governance-as-code',
    title: 'Governance as code',
    teaser: 'Access rules that only change through review',
    summary:
      'Access grants, catalog bindings and naming rules live in version control and change only through reviewed pull requests.',
  },
  {
    slug: 'shift-left-quality-gates',
    title: 'Shift-left quality gates',
    teaser: 'Catch it in the pull request, not production',
    summary:
      'CI checks tags, data-quality rules and secrets before merge, so problems surface in review instead of production.',
  },
  {
    slug: 'model-once-generate-pipelines',
    title: 'Model once, generate pipelines',
    teaser: 'One model, every pipeline, checks built in',
    summary:
      'A canonical model drives code-generated pipelines, so every dataset inherits lineage and quality checks by default.',
  },
  {
    slug: 'sandboxed-ai-access',
    title: 'Sandboxed AI access',
    teaser: 'Letting agents near data, safely',
    summary:
      'Agents read governed development data through a dedicated identity and can write only to a quarantined area.',
  },
];

export const now = {
  updated: 'November 2026',
  items: [
    { label: 'Work', text: 'leading platform engineering for an enterprise Databricks program' },
    { label: 'Building', text: '305 Report, a self-running GTA VI clips pipeline on Azure, and this site' },
    // PLACEHOLDER: swap in what you're actually learning.
    { label: 'Learning', text: 'picking my next deep dive; I will update this soon' },
    // PLACEHOLDER: swap in a line about life right now.
    { label: 'Life', text: 'weekends in the mountains, planned around my goldendoodle' },
  ],
};

export const toolbox = [
  'Databricks', 'Unity Catalog', 'Snowflake', 'Azure', 'Python', 'SQL', 'PySpark',
  'Lakeflow', 'dbt', 'Terraform', 'Bicep', 'GitHub Actions', 'Docker', 'MCP',
];

export const contact = {
  heading: "Let's talk data platforms.",
  text: "I'm always up for conversations about Databricks architecture, governance, platform engineering or breaking into data. Email is the best way to reach me.",
};
