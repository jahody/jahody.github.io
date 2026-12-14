export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** 'research' = PhD work, 'side' = free-time project; the home page groups cards by it. */
  kind: 'research' | 'side';
  /** Short label shown above the project's figure, e.g. 'LLM routing'. */
  category: string;
  /** Two micro-labels printed in the figure frame's bottom corners. */
  stats: [string, string];
  tags: string[];
  status: 'live' | 'showcase';
  demo?: string;
  repo?: string;
  /** A file to download, e.g. a packaged desktop app. */
  download?: { url: string; label: string };
  /** A screenshot of the app, shown under the summary (path under public/). */
  screenshot?: { src: string; alt: string; width: number; height: number };
  /** Set when the work was published as a paper: shown as a badge and cited on the project page. */
  paper?: { title: string; venue: string };
  summary: string[];
  highlights: string[];
}

export const kinds = [
  { kind: 'research', title: 'Research' },
  { kind: 'side', title: 'Side projects' },
] as const;

export const projects: Project[] = [
  {
    slug: 'llm-clustering-benchmark',
    title: 'LLM Clustering Benchmark',
    kind: 'research',
    tagline: 'Do LLM clustering methods beat classical baselines?',
    category: 'Benchmark',
    stats: ['CELLS 45', 'SIG. WINS 1'],
    tags: ['Python', 'LLMs', 'Clustering', 'Paper'],
    status: 'showcase',
    repo: 'https://github.com/jahody/llm-clustering-benchmark',
    paper: {
      title: 'Do LLM Clustering Methods Outperform Classical Baselines? A Controlled, Cost-Aware Benchmark',
      venue: 'ITAT 2026',
    },
    summary: [
      'Five LLM-guided methods against k-means, Ward and spectral clustering on Banking77, CLINC150 and MASSIVE, with one shared LLM and cached embeddings. Against the best classical baseline, only 1 of 45 cells wins beyond seed variance, at 100–1000× the cost.',
    ],
    highlights: [
      'Methods reimplemented from their original repos on a shared backbone.',
      'Tracks accuracy (ACC, NMI, ARI) and cost (tokens, USD, time).',
      'Ships precomputed embeddings for exact reproduction.',
    ],
  },
  {
    slug: 'cyclesync',
    title: 'CycleSync',
    kind: 'side',
    tagline: 'Menstrual cycle phases as daily icons in Google Calendar.',
    category: 'Calendar app',
    stats: ['CYCLE 28 D', 'EVENTS 28'],
    tags: ['Google Apps Script', 'JavaScript', 'Google Calendar API', 'PWA'],
    status: 'live',
    demo: 'https://jahody.github.io/cycle/',
    repo: 'https://github.com/jahody/cycle',
    summary: [
      'Puts a small phase icon on every day of the next year, in a separate Google Calendar. Tapping a day shows its phase, when the next phase or period starts, and short notes on energy, body, food and focus. When a period starts, one tap recalculates the whole year.',
    ],
    highlights: [
      'Runs inside your own Google account; nothing is sent anywhere else.',
      'The calendar matches a light or dark Google Calendar, so only the icon shows.',
      'Installs to an Android or iPhone home screen.',
    ],
  },
  {
    slug: 'surveymaster',
    title: 'SurveyMaster',
    kind: 'research',
    tagline: 'Classifying papers by multi-LLM consensus voting.',
    category: 'Classification',
    stats: ['STAGES 5', 'METRICS 8'],
    tags: ['Python', 'TypeScript', 'LLMs', 'Taxonomies'],
    status: 'live',
    demo: '/surveymaster/',
    repo: 'https://github.com/jahody/surveymaster',
    summary: [
      'Several LLMs vote, weighted by confidence, to place papers in hierarchical taxonomies more reliably than any single model. A refinement loop fixes dead and overloaded leaves. The whole pipeline also runs in the browser: open a finished run, or bring an OpenRouter key and start your own.',
    ],
    highlights: [
      'Five stages: fetch, taxonomize, classify, evaluate, evolve.',
      'Human review of proposed taxonomies.',
      'The browser version reproduces the Python consensus and metrics exactly.',
    ],
  },
  {
    slug: 'agentswarm',
    title: 'agentSwarm',
    kind: 'research',
    tagline: 'Free-tier LLMs, routed by tier and remaining quota.',
    category: 'LLM routing',
    stats: ['PROVIDERS 7', 'MODELS 30+'],
    tags: ['Python', 'JavaScript', 'LLM routing', 'MCP'],
    status: 'live',
    demo: '/apps/agentswarm/',
    repo: 'https://github.com/jahody/agentswarm',
    summary: [
      'An OpenAI-compatible router over 7 free-tier providers and 30+ models. It picks by capability tier and quota, fails over when one runs out, and runs as an MCP server for Claude Code. A browser version covers the 5 providers that accept calls from a web page.',
    ],
    highlights: [
      'Three tiers: reasoning, general, fast.',
      'Quota tracking, cooldowns and automatic model discovery.',
      'In the browser: bring your own keys, then chat or compare models side by side.',
    ],
  },
  {
    slug: 'speedcam',
    title: 'SpeedCam',
    kind: 'side',
    tagline: 'Car speed from a phone camera, in the browser.',
    category: 'Computer vision',
    stats: ['COCO-SSD', 'ON-DEVICE'],
    tags: ['JavaScript', 'TensorFlow.js', 'Computer vision', 'Device sensors'],
    status: 'live',
    demo: 'https://jahody.github.io/speedcam/',
    repo: 'https://github.com/jahody/speedcam',
    summary: [
      'Detects cars with COCO-SSD, tracks them across frames and turns their motion into km/h, saving each reading with a photo. Speed comes from a tap calibration, the phone\'s orientation sensors, or typical vehicle sizes.',
    ],
    highlights: [
      'One HTML file; video never leaves the device.',
      'Road name and speed limit from OpenStreetMap.',
      'Field of view self-tunes from passing cars.',
    ],
  },
  {
    slug: 'qaiz',
    title: 'Qaiz',
    kind: 'side',
    tagline: 'Bite-sized AI lessons, played like a game.',
    category: 'Learning PWA',
    stats: ['TRACKS 5', 'LESSONS 13'],
    tags: ['React', 'TypeScript', 'PWA', 'Firebase'],
    status: 'live',
    demo: 'https://jahody.github.io/qaiz/',
    repo: 'https://github.com/jahody/qaiz',
    summary: [
      'Five tracks lead from probability and statistics through embeddings, neural networks and LLMs to agents and RAG. Lessons teach by doing, with interactive simulators, sliders, spot-the-flaw puzzles and trade-off choices instead of code.',
    ],
    highlights: [
      'XP, daily streaks and hearts; missed questions come back for a second try.',
      'Works offline once installed to a phone home screen.',
      'Optional Google sign-in syncs progress across devices.',
    ],
  },  {
    slug: 'bpm2',
    title: 'YouTube Music BPM',
    kind: 'side',
    tagline: 'Tempo and key of every song in YouTube Music.',
    category: 'Chrome extension',
    stats: ['BPM', 'CAMELOT KEY'],
    tags: ['JavaScript', 'Chrome extension', 'Web Audio API'],
    status: 'showcase',
    summary: [
      'A Chrome extension that adds a small panel to the YouTube Music player with the current song\'s tempo and key, and a BPM and key badge next to every track in playlists and the queue. Values come from songbpm.com; when a song isn\'t listed there, a beat detector running on the audio itself estimates the tempo live.',
    ],
    highlights: [
      'Keys in Camelot notation, colour-coded around the wheel.',
      'Tracks that mix harmonically with the playing song light up, for DJ-style playlists.',
      'Beat detection runs in an AudioWorklet, so it keeps time in a background tab.',
    ],
  },
  {
    slug: 'bpm-player',
    title: 'BPM Player',
    kind: 'side',
    tagline: 'A YouTube Music desktop app built around BPM.',
    category: 'Desktop app',
    stats: ['BPM + KEY', 'MELODIC'],
    tags: ['TypeScript', 'Electron', 'SolidJS', 'YouTube Music'],
    status: 'showcase',
    download: {
      url: 'https://github.com/jahody/jahody.github.io/releases/download/bpm-player-v1.0/BPM-Player-windows-x64.zip',
      label: 'Download for Windows',
    },
    screenshot: {
      src: '/images/bpm-player.webp',
      alt: 'BPM Player showing a playlist with the tempo and Camelot key of every song, sort buttons and the song now playing',
      width: 1118,
      height: 796,
    },
    summary: [
      'A desktop YouTube Music player, built on Pear Desktop, that shows the tempo and key of every song. Any playlist, album or search can be sorted slow to fast, fast to slow, or into a melodic order in which each song goes well into the next. The order can be played as it is, fine-tuned by dragging, or saved back to the playlist on YouTube Music.',
    ],
    highlights: [
      'Tempo from songbpm.com, or measured from a 30-second preview; keys in Camelot notation.',
      'One click adds, removes or moves songs in your own YouTube Music playlists.',
      'The standalone successor to the YouTube Music BPM extension, for Windows.',
    ],
  },
  {
    slug: 'voxeno',
    title: 'voxeno',
    kind: 'side',
    tagline: 'Voice mode for Claude Code, on a home GPU.',
    category: 'Voice interface',
    stats: ['WHISPER', 'KOKORO'],
    tags: ['Python', 'FastAPI', 'faster-whisper', 'Kokoro', 'Tailscale'],
    status: 'showcase',
    repo: 'https://github.com/jahody/voxeno',
    summary: [
      'Talk to Claude Code on a laptop while speech recognition and synthesis run on a desktop GPU at home instead of a paid cloud API. A small speech server speaks the OpenAI audio API, so VoiceMode works with it unchanged; the laptop reaches it over Tailscale.',
    ],
    highlights: [
      'Starts in about 8 s when a voice turn needs it and frees the GPU after 15 idle minutes.',
      'Whisper large-v3-turbo and Kokoro on an RTX 3060: about 0.35 s to transcribe, 0.15 s to start speaking.',
      'Add-ons let you interrupt Claude by talking over it, and replies are spoken sentence by sentence.',
    ],
  },
];
