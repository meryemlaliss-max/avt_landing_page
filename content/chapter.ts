/**
 * Typed content for the Chapter 4 learning site.
 * All prose lives here so it can be edited without touching components.
 */

export const chapter = {
  title: "Technology in Audiovisual Translation",
  subtitle: "From Generative AI to Cloud Editors",
  source:
    "A visual guide to Chapter 4 (“Technology”, pp. 181–212) of Bolaños García-Escribano, A. (2025), Practices, Education and Technology in Audiovisual Translation, Routledge — with a 2026 industry update.",
  shortSource: "Bolaños García-Escribano (2025), Chapter 4",
  readingTime: "18 min",
};

export type NavItem = { id: string; label: string; short: string };

export const navItems: NavItem[] = [
  { id: "start", label: "Start here", short: "AVT basics" },
  { id: "genai", label: "AI & subtitles", short: "4.3" },
  { id: "lab", label: "Subtitle lab", short: "CPL/CPS" },
  { id: "editors", label: "Cloud editors", short: "4.4" },
  { id: "update", label: "2026 update", short: "Then vs now" },
  { id: "quality", label: "Quality", short: "FAR" },
  { id: "quiz", label: "Check yourself", short: "Quiz" },
  { id: "reference", label: "Glossary", short: "Reference" },
];

export type IconKey =
  | "captions"
  | "mic"
  | "megaphone"
  | "ear"
  | "accessibility";

export type Modality = {
  id: string;
  name: string;
  abbr: string;
  icon: IconKey;
  oneLine: string;
  detail: string;
  example: string;
  accent: string;
};

export const modalities: Modality[] = [
  {
    id: "subtitling",
    name: "Subtitling",
    abbr: "SUB",
    icon: "captions",
    oneLine: "Written dialogue, synchronised with the image.",
    detail:
      "A written version of the dialogue appears on screen, usually one or two lines, kept on screen long enough to read comfortably. Subtitlers do not only translate: they condense, split lines, and time each subtitle to the frame.",
    example:
      "A Netflix series: English audio, Spanish subtitles, maximum 42 characters per line.",
    accent: "violet",
  },
  {
    id: "dubbing",
    name: "Dubbing",
    abbr: "DUB",
    icon: "mic",
    oneLine: "New voices replace the original dialogue.",
    detail:
      "Actors re-record the dialogue in the target language. The script must fit the actors’ mouth movements (lip-sync) and the original rhythm, so translators write for performance, not only for reading.",
    example:
      "An animated film in French: the voices are re-recorded so characters seem to speak French.",
    accent: "rose",
  },
  {
    id: "voiceover",
    name: "Voiceover",
    abbr: "VO",
    icon: "megaphone",
    oneLine: "A narrator speaks over the reduced original audio.",
    detail:
      "Used mostly in documentaries, interviews and news. The original voice is lowered but still audible, and a narrator reads the translation slightly after the original speaker starts.",
    example:
      "A wildlife documentary: the original audio dips and a narrator describes the scene.",
    accent: "amber",
  },
  {
    id: "audio-description",
    name: "Audio description",
    abbr: "AD",
    icon: "ear",
    oneLine: "Words that describe the image for blind audiences.",
    detail:
      "A describer writes short descriptions of visual information — actions, settings, costumes, on-screen text — and records them in the gaps between dialogue. Description must fit the pause, not replace it.",
    example:
      "“She opens the letter, and her hands begin to shake.”",
    accent: "teal",
  },
  {
    id: "sdh",
    name: "Subtitles for the Deaf and Hard of Hearing",
    abbr: "SDH",
    icon: "accessibility",
    oneLine: "Subtitles that also carry sound and speaker information.",
    detail:
      "SDH adds what hearing viewers get for free: speaker labels, sound effects, music cues and paralinguistic information. It is a form of media accessibility, not a simplified subtitle.",
    example:
      "[door slams]  [soft piano music]  MAYA (whispering): Don’t move.",
    accent: "blue",
  },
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
  eyebrow: "Section 4.3 · pp. 181–184",
  title: "What happens when a chatbot meets a subtitle file?",
  lead:
    "The chapter reports a simple but revealing test: take an English timed subtitle template, ask an early public LLM to translate it into Spanish, and look at what comes back. The translation was often acceptable. The file was not.",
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
      summary:
        "Returned the file as a file: same event numbers, same millisecond timecodes, same line breaks. Only the dialogue changed language.",
      notes: [
        "Structural layout intact, so the file could be re-imported into subtitling software.",
        "Still a raw draft: condensation, CPL and CPS were not checked.",
        "Human post-editing and quality control remained necessary.",
      ],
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
      summary:
        "Answered like a chat assistant, not like a subtitler: the numbering and timecodes disappeared, and the events became a plain paragraph.",
      notes: [
        "No timecodes means no subtitle positions: every event must be re-spotted by hand.",
        "The re-timing burden cancels out most of the time saved by machine translation.",
        "Line breaks and subtitle conventions were lost too.",
      ],
      output: `Aquí tienes la traducción al español:

Te dije que el laboratorio cierra a las seis. Nunca escuchas. Entonces quizá debería dejar de venir.

¿Quieres que adapte el tono o acorte las líneas?`,
    },
    {
      id: "copilot",
      name: "Microsoft Copilot",
      date: "2023",
      verdict: "Collapsed",
      summary:
        "Also flattened the template into prose — and appended links to commercial subtitling tools nobody asked for.",
      notes: [
        "Timecodes and event numbers stripped, exactly as with Bard.",
        "Unsolicited promotional hyperlinks appeared in the output.",
        "A reminder that “helpful” chat behaviour is not professional file behaviour.",
      ],
      output: `Claro, aquí está la traducción:

Te dije que el laboratorio cierra a las seis. Nunca escuchas. Entonces quizá debería dejar de venir.

Herramientas recomendadas para subtitular: [Subtitler Pro], [CaptionCloud]...`,
    },
  ] satisfies ExperimentTool[],
};

export type Pattern = { n: string; title: string; body: string; tag: string };

export const patterns: Pattern[] = [
  {
    n: "01",
    title: "Blended data sources",
    tag: "Provenance",
    body:
      "Outputs come from heterogeneous data: licensed material, human-annotated sets and uncurated web text. These are not engines tuned for audiovisual translation, so the model has no special reason to know what a subtitle needs.",
  },
  {
    n: "02",
    title: "No specialised subtitling training",
    tag: "Skill",
    body:
      "General-purpose LLMs are not explicitly fine-tuned on line-break syntax, subtitle timing parameters or the spatial-temporal constraints of the screen. They learn language, not spotting.",
  },
  {
    n: "03",
    title: "Data-protection guardrails",
    tag: "Opacity",
    body:
      "Commercial models keep architecture, system prompts and training-data provenance behind broad privacy disclaimers. For professional workflows, that makes auditing quality and licensing difficult.",
  },
  {
    n: "04",
    title: "Variable real-time quality",
    tag: "Consistency",
    body:
      "Performance shifts with context length and register. A model can be elegant in one scene and clumsy in the next, unlike a domain-adapted neural machine translation engine built for a stable task.",
  },
  {
    n: "05",
    title: "Built-in verification disclaimers",
    tag: "Responsibility",
    body:
      "Platforms routinely tell users to have output checked by a native-speaker professional. The disclaimer is honest, and it also confirms that the tool is a draft generator, not a quality guarantee.",
  },
];

export const llmLimits = [
  {
    n: "01",
    title: "Timing disappears",
    body:
      "If the timecodes are stripped, the subtitler must re-spot every event. The “fast” translation becomes a slow timing job.",
  },
  {
    n: "02",
    title: "AVT conventions are ignored",
    body:
      "Logical line breaks, characters-per-line caps, reading speed, condensation, positioning and italics for off-screen voices are professional rules, not stylistic preferences.",
  },
  {
    n: "03",
    title: "The image is invisible",
    body:
      "A text-only model translates dialogue blindly. It cannot see that a character is pointing, that a sign says “closed”, or that the speaker is off screen.",
  },
  {
    n: "04",
    title: "The engine is a black box",
    body:
      "You cannot inspect the MT engine, the fine-tuning or the training corpus. Transparency matters when a broadcaster has to sign off on the result.",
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
  features: { title: string; body: string }[];
  formats?: string[];
  badge: string;
};

export const editors: Editor[] = [
  {
    id: "ooona",
    name: "OOONA",
    maker: "OOONA Workspace & OOONA Edu",
    pages: "pp. 184–192",
    modality: "Subtitling & captioning",
    tagline: "A browser studio with the timeline at its centre.",
    intro:
      "A modular, cloud-native workspace used across the localisation industry and in universities through OOONA Edu. The browser interface arranges four panes: video, waveform timeline, text editor and project settings.",
    features: [
      {
        title: "Four-pane workspace",
        body:
          "A video player with live subtitle overlays, an interactive timeline (grey waveform, orange shot changes, draggable blue events) and a text editor beside it.",
      },
      {
        title: "Six configuration suites",
        body:
          "General, Display, Screen, Video, Reading Speed and Cues — plus custom keyboard shortcuts for fast spotting.",
      },
      {
        title: "Teach with locked timecodes",
        body:
          "A two-column template mode can lock timecodes so students concentrate on condensation; a three-column review mode shows source, target and revision track.",
      },
      {
        title: "Four alert mechanisms",
        body:
          "Red text flags, red timeline highlights, warning icons and a global error counter, driven by QC rules for text, technical parameters, styling and punctuation.",
      },
      {
        title: "Reading-speed colour bar",
        body:
          "Green is comfortable, yellow a warning, orange high and red a critical breach. Diff summaries show deletions/old timecodes in red and additions in green.",
      },
    ],
    formats: [".ooona", ".json", ".srt", ".vtt", ".stl", ".pac", ".xml", ".dfxp", ".fcpxml", ".rtf", ".txt"],
    badge: "Industry + classroom",
  },
  {
    id: "zoodubs",
    name: "ZOOdubs",
    maker: "ZOO Digital · ZOO Academy",
    pages: "pp. 192–197",
    modality: "Dubbing & voiceover",
    tagline: "Scripting for performance, with a band that breathes.",
    intro:
      "A cloud platform for scripting and managing dubbing and voiceover. Lecturers act as project managers; students work with translator permissions inside a three-pane editor.",
    features: [
      {
        title: "Three-pane editor",
        body:
          "Video on the left, a native/target script editor in the middle and a character panel on the right with key bindings for fast speaker assignment.",
      },
      {
        title: "Rythmo-band",
        body:
          "A band of text scrolls under the video. Blocks stretch or compress letter spacing and font size to guide pacing, pauses and emotion while keeping lip-sync and isochrony.",
      },
      {
        title: "Lip-sync markers",
        body:
          "Bilabial consonants (p, b, m) and labiodentals (f, v) are highlighted in the two-column script, because those are the sounds an audience can see being made.",
      },
      {
        title: "Recording in the browser",
        body:
          "Loop-based .wav takes can be recorded directly in the platform, with multiple takes and automatic microphone/room-noise checks.",
      },
    ],
    badge: "Performance-led",
  },
  {
    id: "stellar",
    name: "Stellar",
    maker: "Yella Umbrella",
    pages: "pp. 198–204",
    modality: "Audio description",
    tagline: "Describe the image, then mix it into the gap.",
    intro:
      "A cloud environment for scripting, recording and mixing audio description. It combines a video monitor, a script editor and a multi-track audio timeline with high-resolution waveforms.",
    features: [
      {
        title: "Find the gaps",
        body:
          "A describer spots silent pauses in dialogue, aligns description with shot changes and records narration on its own track.",
      },
      {
        title: "Automatic ducking",
        body:
          "When the AD voice starts, the original programme audio is lowered automatically, then restored — a mix decision handled by the software.",
      },
      {
        title: "Profiles and layers",
        body:
          "Project profiles define target reading speed (WPM/CPS) and acceptable error margins; layers keep narration, dialogue and music organised.",
      },
      {
        title: "QC with a wrench",
        body:
          "Automated checks flag WPM breaches, script-to-audio duration mismatches and fade errors. One click auto-fixes timing; an eye tool inspects each flagged item.",
      },
      {
        title: "Built-in AI utilities",
        body:
          "ASR for gap detection and audio subtitles, NMT, speech-to-audio alignment and stem separation to isolate dialogue from music and effects.",
      },
    ],
    badge: "Accessibility-first",
  },
  {
    id: "tradilex",
    name: "TRADILEX",
    maker: "Didactic Audiovisual Translation",
    pages: "pp. 204–208",
    modality: "Language learning",
    tagline: "The pedagogy is the product.",
    intro:
      "An open-access platform that uses AVT tasks — subtitling, SDH, voiceover and audio description — to develop second-language skills. Technical mastering is deliberately reduced.",
    features: [
      {
        title: "Four-stage lesson",
        body:
          "Warm-up, video viewing, AVT practice task, then reflection. The sequence turns translation into a language-learning activity with a clear before and after.",
      },
      {
        title: "Simplified editors",
        body:
          "Students type timecodes and text by hand beside basic CPS/CPL counters and SDH gap-fill templates. Advanced layout controls are omitted to lower cognitive load.",
      },
      {
        title: "Recording without friction",
        body:
          "The revoicing tool records with simple pause/stop controls — no multi-take complexity. The point is speaking, not studio production.",
      },
      {
        title: "Rubric, five × 20%",
        body:
          "Linguistic accuracy and register; subtitle length, duration and temporal synchrony; condensation and segmentation; sound/music description; paralinguistic information and character identification.",
      },
    ],
    badge: "Open access",
  },
];

export type Shift = {
  id: string;
  dimension: string;
  icon: "eye" | "clock" | "audio" | "cloud" | "graduation";
  baseline: string;
  reality: string;
  detail: string;
  takeaway: string;
};

export const shifts: Shift[] = [
  {
    id: "multimodal",
    dimension: "Multimodal video & audio",
    icon: "eye",
    baseline:
      "Text-only LLMs translate dialogue without seeing or hearing the scene, so they can contradict visible action.",
    reality:
      "Native multimodal LLMs (MLLMs) process frames, spatial context and audio together, grounding gender, gesture and on-screen text.",
    detail:
      "Early systems read a script as a string of words. A 2026 MLLM can notice that the speaker is a woman, that a second character is off screen, or that a shop sign in the shot says “cerrado” — cues that change pronouns and word choice.",
    takeaway:
      "Visual grounding removes a whole class of errors, but it does not remove the need for a human to verify the scene.",
  },
  {
    id: "timecodes",
    dimension: "Timecode & long-form cohesion",
    icon: "clock",
    baseline:
      "Chatbot-style models such as Bard and Copilot stripped millisecond timestamps and returned unstructured paragraphs.",
    reality:
      "Multi-agent pipelines ingest .srt/.vtt/.ttml templates, enforce CPL and CPS, critique and refine — and remember series-level glossaries.",
    detail:
      "A supervisor agent parses the file, a translation agent uses multimodal context, a critique agent checks constraints, and a refiner rewrites. Long context windows keep character names and tone consistent across a season.",
    takeaway:
      "Structure preservation is now an engineering problem with a pipeline answer, not a prompting trick.",
  },
  {
    id: "dubbing",
    dimension: "Automatic dubbing & editing",
    icon: "audio",
    baseline:
      "Early AI voices arrived as finished audio files, uneditable outside the tool that made them.",
    reality:
      "Timeline-based cloud suites — ElevenLabs Dubbing Studio, HeyGen, Sync Labs — keep the script editable, the timing adjustable and the lip-sync generative.",
    detail:
      "Translators edit dialogue, shift segment boundaries on the waveform, tune pitch and emotion, then send the result to a synthetic voice and a lip-sync renderer. YouTube also rolled out multi-language audio and experimental lip-sync at scale.",
    takeaway:
      "The editing gap closed: synthetic voice is now a layer inside the timeline, not a black box at the end.",
  },
  {
    id: "platforms",
    dimension: "Cloud AVT platforms",
    icon: "cloud",
    baseline:
      "Single-language editing views, with external AI services configured by hand.",
    reality:
      "Enterprise ecosystems add multilingual QC matrices, “Apply to all” propagation and open multi-engine AI orchestration.",
    detail:
      "OOONA Multilingual QC lets a lead inspect dozens of language tracks side by side and push a term or timing fix to all of them. Stellar aggregates third-party ASR, NMT, voice cloning, stem separation and gap detection.",
    takeaway:
      "The cloud editor became a control room for many languages and many models at once.",
  },
  {
    id: "pedagogy",
    dimension: "Pedagogy & AI literacy",
    icon: "graduation",
    baseline:
      "Training focused on manual spotting and basic MT post-editing, with simplified language-learning platforms as the main classroom entry point.",
    reality:
      "Curricula now teach prompt design, pipeline supervision, licence and privacy analysis, and metric-based evaluation with SubMQM and the FAR model.",
    detail:
      "Students still need timing and condensation, but they also need to judge a machine draft: is it functional, informative and readable? What did the model see? What did it cost, legally and ethically?",
    takeaway:
      "The translator’s role shifts from transcription to critical post-editing, visual verification and ethical oversight.",
  },
];

export type Agent = {
  id: string;
  name: string;
  role: string;
  detail: string;
};

export const pipelineAgents: Agent[] = [
  {
    id: "ingest",
    name: "Ingestion agent",
    role: "Parses .srt / .vtt",
    detail:
      "Reads the subtitle template and preserves event numbers, timecodes and line structure before any translation happens.",
  },
  {
    id: "translate",
    name: "Translation agent",
    role: "Translates with context",
    detail:
      "Uses an MLLM with scene context, glossary and series memory to produce a target-language draft that respects speaker and tone.",
  },
  {
    id: "critique",
    name: "Critique agent",
    role: "Validates CPL / CPS",
    detail:
      "Checks the draft against technical rules and meaning: line length, reading speed, segmentation and untranslated strings.",
  },
  {
    id: "refine",
    name: "Refiner agent",
    role: "Adjusts phrasing & breaks",
    detail:
      "Rewrites the flagged segments: shortens, re-breaks lines logically, and returns the file for one more validation loop.",
  },
];

export const dubbingSteps = [
  {
    title: "Source video & audio",
    body: "The original programme enters the cloud suite.",
    kind: "auto" as const,
  },
  {
    title: "Multimodal ASR / NMT",
    body: "Speech is transcribed, then translated with visual and audio context.",
    kind: "auto" as const,
  },
  {
    title: "Editorial timeline",
    body: "A human edits dialogue, timing, pitch and emotion tags on the waveform.",
    kind: "human" as const,
  },
  {
    title: "Voice + lip-sync",
    body: "Synthetic voice and generative lip-sync render the final performance.",
    kind: "auto" as const,
  },
];

export const caseStudy = {
  eyebrow: "Case study · November 2026",
  title: "RTÉ × Yella Umbrella: automation around a human core",
  lead:
    "Ireland’s public broadcaster deployed a hybrid pipeline for television accessibility. Machines handle ingest and mixing; describers keep authorship and quality control.",
  stages: [
    {
      step: "01",
      title: "Automated ingest & pre-processing",
      body:
        "Media ingest, dialogue stem separation and silent-gap detection run through Stellar’s cloud AI orchestrator.",
      human: false,
    },
    {
      step: "02",
      title: "Human-led scripting & QC",
      body:
        "Describer teams draft, refine and quality-check the audio description scripts in Stellar.",
      human: true,
    },
    {
      step: "03",
      title: "Automated synthesis & mixing",
      body:
        "Voice synthesis, ducking and final track mixing follow broadcaster specifications before delivery.",
      human: false,
    },
  ],
  note:
    "The lesson is not “AI replaces describers”. It is that automation absorbs preparation and delivery, while description — deciding what matters in an image — stays human.",
};

export const qualityFrameworks = [
  {
    name: "FAR model",
    full: "Functional, Informative, Reading speed",
    body:
      "A compact way to judge a subtitle: does it do its job in context (functional), does it carry the meaning without loss (informative), and can it actually be read in the time available (reading speed)?",
    use: "Use it to triage a machine draft before line-level editing.",
  },
  {
    name: "SubMQM",
    full: "Subtitle Multidimensional Quality Metrics",
    body:
      "An adaptation of MQM error typology for subtitling. Errors are tagged by type and severity — meaning, accuracy, style, technical — so quality becomes a number you can compare and discuss.",
    use: "Use it to justify a revision decision or measure a pipeline.",
  },
];
