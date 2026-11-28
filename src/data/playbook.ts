// The Playbook: how I build data platforms. Home page cards, /playbook and /playbook/<slug>.
// Use soon('...') for anything not written yet; it shows as a friendly "Coming soon" note.
import { soon, type Text } from './text';

export const playbookIntro = {
  label: 'Playbook',
  heading: 'How I build data platforms',
  text: 'The moves I run on every platform I touch. Each one comes from real work, including when I would not use it.',
};

type SeenIn = { kind: string; title: string; text: string; href: string; cta: string };
export type Play = {
  slug: string;
  num: string;
  title: string;
  rule: string;
  summary: string;
  problem: Text;
  move: { title: string; text: string }[];
  why: Text[];
  whenNot: Text;
  seenIn: SeenIn[];
};

const staffDE = (text: string): SeenIn => ({
  kind: 'Work · Global manufacturer', title: 'Staff Data Engineer', text, href: '/work#g2m-platform', cta: 'Read the engagement',
});
const report305 = (text: string): SeenIn => ({
  kind: 'Project', title: '305 Report', text, href: '/projects/305-report', cta: 'Read the case study',
});

export const plays: Play[] = [
  {
    slug: 'governance-as-code',
    num: '01',
    title: 'Governance as code',
    rule: "If it isn't in a pull request, it isn't governance.",
    summary: "Access rules that live in consoles and people's heads drift. Mine change only through review.",
    problem: 'On most platforms, access is granted by clicking around a console. A few months later nobody can say who has access to what, or why, and every audit turns into archaeology.',
    move: [
      { title: 'Declare it', text: 'Grants, bindings and naming rules are written as code in the platform repo.' },
      { title: 'Propose it', text: 'Every change is a pull request. CI checks naming, tags and what the change touches.' },
      { title: 'Review it', text: 'The right owner approves, based on how sensitive the data is.' },
      { title: 'Apply it', text: "A pipeline applies the merge. People read the console; they don't edit it." },
    ],
    why: [
      'Every access change has an author, a reviewer and a reason, forever.',
      'Rolling back is a revert, not a hunt through audit logs.',
      'Drift is detectable: anything not in the repo is a finding.',
    ],
    whenNot: soon('Where this is overkill, and what I do instead.'),
    seenIn: [
      staffDE('Catalog grants and workspace bindings managed as reviewed code across the platform.'),
      report305('All Azure infrastructure in Terraform; every pull request posts a plan for review before it applies.'),
    ],
  },
  {
    slug: 'shift-left-quality-gates',
    num: '02',
    title: 'Shift-left quality gates',
    rule: 'Catch it in review, not in production.',
    summary: 'Tags, data quality rules and secret scans run on every change, before anyone can merge it.',
    problem: 'Data quality and governance checks usually run after data lands, so problems show up in dashboards and audits, days after the change that caused them.',
    move: [
      { title: 'Write the rules down', text: 'Required tags, data quality expectations and naming standards live next to the code.' },
      { title: 'Check every change', text: 'CI runs them on every pull request, along with secret and broken-reference scans.' },
      { title: 'Route by risk', text: 'Riskier changes automatically get a more senior reviewer.' },
      { title: 'Block the merge', text: 'Nothing merges until the checks pass. No exceptions by email.' },
    ],
    why: [
      'Problems surface where they are cheapest to fix: in review, with the author still in context.',
      'Standards are enforced the same way for everyone, without anyone policing them.',
      'Reviewers spend their time on design, not on spotting missing tags.',
    ],
    whenNot: soon('The checks I would not put in the merge path, and why.'),
    seenIn: [
      staffDE('A CI enforcement framework that now gates every merge in the platform monorepo.'),
      report305('Tests and a Terraform plan run on every pull request before anything deploys.'),
    ],
  },
  {
    slug: 'model-once-generate-pipelines',
    num: '03',
    title: 'Model once, generate pipelines',
    rule: 'Write the model once. Let code write the pipelines.',
    summary: 'One canonical model drives every pipeline, so lineage and quality checks come built in.',
    problem: 'Hand-built pipelines drift. Each one names things, checks quality and tracks lineage a little differently, and the differences add up until nobody trusts the data.',
    move: [
      { title: 'Model it once', text: 'Entities, keys and data quality severity are defined in one canonical model.' },
      { title: 'Generate the pipelines', text: 'A code generator turns the model into pipelines, so nobody writes them by hand.' },
      { title: 'Prove it in CI', text: 'CI regenerates the pipelines and fails if anything differs from what was committed.' },
      { title: 'Publish', text: 'Domains source governed datasets from one shared foundation.' },
    ],
    why: [
      'Consistency is built in, not reviewed in.',
      'A change to the model reaches every pipeline at once.',
      'New datasets inherit lineage, quality checks and schema evolution by default.',
    ],
    whenNot: soon('When a hand-written pipeline is still the right call.'),
    seenIn: [
      staffDE('An enterprise canonical model and the generator behind it, now the foundation business domains source from.'),
    ],
  },
  {
    slug: 'sandboxed-ai-access',
    num: '04',
    title: 'Sandboxed AI access',
    rule: 'Give agents a sandbox, not a policy.',
    summary: 'AI agents read governed data through their own identity and can only write to a quarantined area.',
    problem: "Letting an AI agent work with company data is useful and risky. A policy document doesn't stop a tool call, so the guardrails have to be in the architecture.",
    move: [
      { title: 'Give it an identity', text: 'The agent gets its own dedicated identity, never a person\'s credentials.' },
      { title: 'Read, but only dev', text: 'That identity can read governed development data and nothing else.' },
      { title: 'Quarantine writes', text: 'Anything the agent creates lands in an isolated area, reviewed before it goes anywhere.' },
      { title: 'Wall off production', text: 'Other environments are unreachable by design, not by rule.' },
    ],
    why: [
      'The worst case is bounded by architecture, not by good behavior.',
      'Every action is auditable to one identity.',
      'Teams can experiment with AI safely instead of being told no.',
    ],
    whenNot: soon('Where a sandbox is not enough, and what comes next.'),
    seenIn: [
      staffDE('An isolated AI sandbox pattern for agents connected through MCP.'),
    ],
  },
];
