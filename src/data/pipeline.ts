// Content for the 305 Report case study (/projects/305-report). Edit here.

export const intro = {
  label: 'Side project · Nov 2026 – present',
  title: '305 Report: a $6-a-month media pipeline on Azure',
  lead:
    "I enjoy gaming, and GTA VI launching felt like the perfect excuse to build something real. 305 Report is a GTA VI clips channel that runs itself: it spots the moments blowing up on Twitch, turns them into captioned vertical Shorts, and posts them to TikTok and YouTube. The fun part for me was building it like production infrastructure.",
  stats: [
    { value: '~$6', label: 'per month to run' },
    { value: '0', label: 'stored cloud credentials' },
    { value: '5', label: 'serverless workloads' },
    { value: '48k', label: 'records backfilled to the lake' },
  ],
  channels: [
    { label: 'Watch on YouTube', href: 'https://www.youtube.com/@305Report/shorts' },
    { label: 'Watch on TikTok', href: 'https://www.tiktok.com/@305report' },
  ],
  stack: ['Azure Container Apps', 'KEDA', 'Blob Storage', 'Table Storage', 'Key Vault', 'Terraform', 'GitHub Actions + OIDC', 'Python', 'faster-whisper', 'ffmpeg'],
};

// Architecture components. `id` matches a node in the diagram.
export const components = [
  {
    id: 'twitch',
    name: 'Twitch API',
    kind: 'Source',
    what: 'Recent GTA VI clips with their titles, streamers and view counts.',
    details: ['Polled hourly, around the clock', 'Every response lands in the lake unchanged'],
  },
  {
    id: 'discover',
    name: 'discover',
    kind: 'Container Apps job · hourly cron',
    what: 'Snapshots every clip, scores how fast each one is rising, and queues the best for posting.',
    details: ['View velocity = new views ÷ hours since the last snapshot', 'Writes a partitioned bronze snapshot each run', 'Sends a few borderline clips to Telegram for a human pick'],
  },
  {
    id: 'lake',
    name: 'Data lake',
    kind: 'Blob Storage · bronze / silver / gold',
    what: 'Raw API snapshots and post metrics, partitioned by date.',
    details: ['Bronze: gzipped JSONL exactly as received', 'Silver and gold via dbt + DuckDB (phase 2)', 'Seeded with 48,000 records from the laptop prototype'],
  },
  {
    id: 'queue',
    name: 'render-queue',
    kind: 'Storage queue',
    what: 'Decouples picking a clip from the slow work of rendering it.',
    details: ['One message per clip', 'Three failed attempts move a message to a poison queue and raise an alert'],
  },
  {
    id: 'worker',
    name: 'render-post',
    kind: 'Container Apps job · KEDA queue trigger',
    what: 'Downloads the clip, transcribes it, renders a 9:16 Short and publishes it.',
    details: ['Scales from zero when a message arrives', 'Whisper word timestamps drive 3-word captions', 'Separate heavy image with ffmpeg and a baked-in model'],
  },
  {
    id: 'platforms',
    name: 'TikTok + YouTube',
    kind: 'Destinations',
    what: 'Finished Shorts go out to both platforms in one step.',
    details: ['Rolling 24-hour posting budget', 'Credit to the original streamer on every video'],
  },
  {
    id: 'bot',
    name: 'Telegram bot',
    kind: 'Container App · webhook, scales 0–1',
    what: 'My control panel: Pick or Skip cards, queue status, and manual overrides from my phone.',
    details: ['Costs nothing while idle', 'Cards expire after 24 hours'],
  },
  {
    id: 'watchdog',
    name: 'watchdog',
    kind: 'Container Apps job · every 15 min',
    what: 'Checks heartbeats and the poison queue, and pings me on Telegram when something is off.',
    details: ['Alerts once per issue, not every run'],
  },
  {
    id: 'stats',
    name: 'stats',
    kind: 'Container Apps job · nightly',
    what: 'Pulls post performance back into the lake for analysis.',
    details: ['Feeds the metrics panel on this page (phase 2)'],
  },
];

export const lifecycle = [
  { step: 'Spotted', text: 'The hourly discover run sees a clip gaining views fast and writes it to the bronze snapshot.' },
  { step: 'Scored', text: 'It qualifies: long enough, English, no spoiler or risky words, at least 500 views and climbing 120+ views an hour.' },
  { step: 'Queued', text: 'A message lands on the render queue, and KEDA wakes a worker from zero.' },
  { step: 'Rendered', text: 'The worker downloads the clip, transcribes it with Whisper, and renders a captioned 9:16 Short with ffmpeg.' },
  { step: 'Published', text: 'The Short goes to TikTok and YouTube, if the rolling daily budget has room.' },
  { step: 'Measured', text: 'The nightly stats job records how the post performed, back in the lake.' },
];

export const decisions = [
  {
    title: 'Container Apps jobs over Functions',
    text: 'Rendering needs ffmpeg, a Whisper model and up to 30 minutes on 2 vCPUs. Jobs run any container on a schedule or a queue and cost nothing between runs.',
  },
  {
    title: 'Table Storage over Cosmos DB',
    text: 'Operational state is small: clip status, budget counters and heartbeats. Table Storage handles it for cents a month.',
  },
  {
    title: 'OIDC, no stored secrets',
    text: 'GitHub Actions signs in to Azure with a federated identity, and one managed identity covers registry pulls, Key Vault, storage and the queue scaler.',
  },
  {
    title: 'Queue plus poison queue',
    text: 'Picking and rendering are decoupled, so a bad clip retries on its own. After three failures it is parked and I get an alert instead of a silent loop.',
  },
  {
    title: 'Two images from one Dockerfile',
    text: 'A slim image keeps the cron jobs and bot fast to start. Only the worker carries ffmpeg, fonts and the 500 MB Whisper model.',
  },
  {
    title: 'Infrastructure as reviewed code',
    text: 'Everything is Terraform on remote state. Pull requests get a plan for review; merging to main applies it, builds both images and rolls every workload.',
  },
];

export const guardrails = [
  'At most 8 posts in any rolling 24 hours',
  'No more than 2 auto-posts per streamer per day, at least 2 hours apart',
  'Spoiler and risky titles never auto-post; they go to me as a card instead',
  'Failed jobs parked after 3 attempts, with an alert',
  'Watchdog health checks every 15 minutes',
  '$20 monthly budget with alerts at 50, 80 and 100%',
];

export const roadmap = [
  { phase: 'Phase 0', title: 'Foundations', text: 'Terraform, OIDC, CI/CD and the bronze lake.', status: 'done' },
  { phase: 'Phase 1', title: 'Lift and restore', text: 'Move the laptop prototype to Azure and retire the laptop.', status: 'done' },
  { phase: 'Phase 2', title: 'Data platform', text: 'dbt + DuckDB silver and gold layers, and live metrics on this page.', status: 'next' },
  { phase: 'Phase 3', title: 'Experiments', text: "A/B test the streamer's own title against an AI-written hook.", status: 'later' },
];
