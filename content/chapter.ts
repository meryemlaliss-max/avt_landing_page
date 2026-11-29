/**
 * Typed content for the Chapter 4 learning site.
 * All prose lives here so it can be edited without touching components.
 */

export const chapter = {
  title: "Technology in Audiovisual Translation",
  subtitle: "From generative AI to cloud editors",
  source:
    "A visual guide to Chapter 4 (Technology, pp. 181-212) of Bolaños García-Escribano, A. (2025), with a 2026 industry update.",
  shortSource: "Bolaños García-Escribano (2025), Chapter 4",
  readingTime: "9 min",
};

export type NavItem = { id: string; label: string; short: string };

export const navItems: NavItem[] = [
  { id: "genai", label: "AI & subtitles", short: "4.3" },
  { id: "lab", label: "Subtitle lab", short: "CPL/CPS" },
  { id: "editors", label: "Cloud editors", short: "4.4" },
  { id: "update", label: "2026 update", short: "Then vs now" },
  { id: "quality", label: "Quality", short: "Workflow" },
  { id: "quiz", label: "Check yourself", short: "Quiz" },
  { id: "reference", label: "References", short: "Sources" },
];

export type ExperimentTool = {
  id: string;
  name: string;
  date: string;
  verdict: "Preserved" | "Collapsed";
  summary: string;
  notes: string[];
  output: string;
};

export const experiment = {
  eyebrow: "Section 4.3 · pp. 181-184",
  title: "A chatbot meets a subtitle file",
  lead:
    "One timed English template was translated into Spanish. The words were often fine. The file was not.",
  prompt:
    "Translate this English subtitle file into Spanish. Keep the numbering, timecodes and line breaks exactly as they are.",
  sourceFile: `12
00:00:42,120 --> 00:00:44,880
I told you the lab closes at six.
You never listen.

13
00:00:45,200 --> 00:00:47,640
Then maybe I should stop coming.`,
  sourceLanguage: "English (en-GB) · 2 events · 5.5 s",
  tools: [
    {
      id: "gpt",
      name: "ChatGPT",
      date: "GPT-4, 2023",
      verdict: "Preserved",
      summary: "Same event numbers, timecodes and line breaks. Only the language changed.",
      notes: ["The file re-imported cleanly, but CPL and CPS were never checked."],
      output: `12
00:00:42,120 --> 00:00:44,880
Te dije que el laboratorio cierra
a las seis. Nunca escuchas.

13
00:00:45,200 --> 00:00:47,640
Entonces quizá debería dejar de venir.`,
    },
    {
      id: "bard",
      name: "Google Bard",
      date: "now Gemini, 2023",
      verdict: "Collapsed",
      summary: "Numbering and timecodes disappeared, and the events became a paragraph.",
      notes: ["Every event must be re-spotted by hand, which cancels the time saved."],
      output: `Aquí tienes la traducción al español:

Te dije que el laboratorio cierra a las seis. Nunca escuchas. Entonces quizá debería dejar de venir.

¿Quieres que adapte el tono o acorte las líneas?`,
    },
    {
      id: "copilot",
      name: "Microsoft Copilot",
      date: "2023",
      verdict: "Collapsed",
      summary: "It flattened the file into prose and added links to commercial tools.",
      notes: ["Chat behaviour is not professional file behaviour."],
      output: `Claro, aquí está la traducción:

Te dije que el laboratorio cierra a las seis. Nunca escuchas. Entonces quizá debería dejar de venir.

Herramientas recomendadas para subtitular: [Subtitler Pro], [CaptionCloud]...`,
    },
  ] satisfies ExperimentTool[],
  callout: "LLM output is a rough draft that needs human post-editing.",
};

export const llmLimits = [
  {
    n: "01",
    title: "Timing disappears",
    body: "Without timecodes, every event must be re-spotted by hand.",
  },
  {
    n: "02",
    title: "AVT rules are ignored",
    body: "Line breaks, reading speed and condensation are rules, not style.",
  },
  {
    n: "03",
    title: "The image is invisible",
    body: "A text-only model cannot see gestures, signs or off-screen speakers.",
  },
  {
    n: "04",
    title: "The engine is closed",
    body: "No access to training data, so quality is hard to audit.",
  },
];

export type Editor = {
  id: string;
  name: string;
  maker: string;
  pages: string;
  modality: string;
  tagline: string;
  intro: string;
  features: string[];
  teaching: string;
  badge: string;
};

export const editors: Editor[] = [
  {
    id: "ooona",
    name: "OOONA",
    maker: "OOONA Workspace & OOONA Edu",
    pages: "pp. 184-192",
    modality: "Subtitling",
    tagline: "A browser studio built around the timeline.",
    intro: "Four panes: video, waveform timeline, text editor and settings.",
    features: [
      "Video, timeline, editor and settings in one browser window.",
      "A colour bar flags reading speed from green to red.",
      "Lockable timecodes let students focus on condensation.",
    ],
    teaching: "Students subtitle with timings fixed, then compare revisions.",
    badge: "Industry and classroom",
  },
  {
    id: "zoodubs",
    name: "ZOOdubs",
    maker: "ZOO Digital · ZOO Academy",
    pages: "pp. 192-197",
    modality: "Dubbing",
    tagline: "Scripting for performance, with a band that breathes.",
    intro: "Three panes: video, bilingual script and character list.",
    features: [
      "The rythmo band scrolls under the video to guide pacing.",
      "Visible lip sounds (p, b, m, f, v) are marked in the script.",
      "Takes are recorded in the browser with room-noise checks.",
    ],
    teaching: "Students record takes and match the original performance.",
    badge: "Performance-led",
  },
  {
    id: "stellar",
    name: "Stellar",
    maker: "Yella Umbrella",
    pages: "pp. 198-204",
    modality: "Audio description",
    tagline: "Describe the image, then mix it into the gap.",
    intro: "Script, video monitor and multi-track audio timeline in the cloud.",
    features: [
      "Gap-finding spots silent pauses for narration.",
      "Ducking lowers the programme audio under the voice.",
      "QC flags WPM breaches and script timing mismatches.",
    ],
    teaching: "Find the gap, write to it, record it, then check the mix.",
    badge: "Accessibility-first",
  },
  {
    id: "tradilex",
    name: "TRADILEX",
    maker: "Didactic Audiovisual Translation",
    pages: "pp. 204-208",
    modality: "Language learning",
    tagline: "The pedagogy is the product.",
    intro: "An open platform where AVT tasks teach a second language.",
    features: [
      "Four stages: warm-up, viewing, AVT task, reflection.",
      "A simplified editor shows live CPL and CPS counters.",
      "The rubric scores five criteria at 20% each.",
    ],
    teaching: "Students subtitle, dub or describe to practise a language.",
    badge: "Open access",
  },
];

export type Shift = {
  id: string;
  dimension: string;
  icon: "eye" | "clock" | "audio" | "cloud" | "graduation";
  baseline: string;
  reality: string;
};

export const shifts: Shift[] = [
  {
    id: "multimodal",
    dimension: "Multimodal context",
    icon: "eye",
    baseline: "Text-only models translate without seeing the scene.",
    reality: "Multimodal models read frames, gesture and on-screen text.",
  },
  {
    id: "timecodes",
    dimension: "Timecodes",
    icon: "clock",
    baseline: "Chatbots stripped timecodes and returned paragraphs.",
    reality: "Pipelines parse the file, check CPL and CPS, then refine.",
  },
  {
    id: "dubbing",
    dimension: "Automatic dubbing",
    icon: "audio",
    baseline: "AI voices arrived as finished, uneditable audio.",
    reality: "Synthetic voice sits inside an editable timeline.",
  },
  {
    id: "platforms",
    dimension: "Cloud platforms",
    icon: "cloud",
    baseline: "Single-language views, manual AI setup.",
    reality: "Multilingual QC, apply-to-all, orchestrated engines.",
  },
  {
    id: "pedagogy",
    dimension: "Pedagogy",
    icon: "graduation",
    baseline: "Manual spotting and basic MT post-editing.",
    reality: "Prompt design, pipeline supervision, metric-based evaluation.",
  },
];

export const pipelineAgents = [
  { id: "ingest", name: "Ingest", role: "Keeps the file structure" },
  { id: "translate", name: "Translate", role: "Uses scene context" },
  { id: "critique", name: "Critique", role: "Checks CPL and CPS" },
  { id: "refine", name: "Refine", role: "Rewrites what fails" },
];

export const dubbingSteps = [
  { title: "Source video", body: "Programme enters the cloud suite." },
  { title: "ASR and NMT", body: "Speech becomes a translated draft." },
  { title: "Editorial timeline", body: "A human adjusts timing and tone.", human: true },
  { title: "Voice and lip-sync", body: "The performance is rendered." },
];

export const caseStudy = {
  eyebrow: "Case study · November 2026",
  title: "RTÉ and Yella Umbrella",
  lines: [
    "Automation handles ingest, stem separation and final mixing.",
    "Describers keep authorship, scripting and quality control.",
  ],
};

export const workflow = ["Brief and style guide", "Cloud translation", "Automated QA", "Human sign-off"];

