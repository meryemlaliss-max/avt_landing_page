export type GlossaryTerm = {
  term: string;
  short: string;
  definition: string;
  category: "AVT" | "Technology" | "Quality" | "Accessibility";
};

export const glossary: GlossaryTerm[] = [
  {
    term: "AVT",
    short: "Audiovisual translation",
    definition:
      "The translation of media that combines sound and image: subtitling, dubbing, voiceover, audio description and SDH. The image is part of the meaning, so the translator works with more than words.",
    category: "AVT",
  },
  {
    term: "Timecode",
    short: "hh:mm:ss,mmm",
    definition:
      "The timestamp that fixes when a subtitle appears and disappears, to the millisecond. Without timecodes, a subtitle file is just text: nothing tells the player where each line belongs.",
    category: "AVT",
  },
  {
    term: "Spotting",
    short: "Timing subtitles",
    definition:
      "Deciding the in and out cue of every subtitle event, usually against the dialogue and shot changes. Also called cueing or timing.",
    category: "AVT",
  },
  {
    term: "CPL",
    short: "Characters per line",
    definition:
      "The maximum number of characters on one subtitle line, typically 37–42 in professional practice. It protects readability and keeps the text inside the safe area.",
    category: "AVT",
  },
  {
    term: "CPS",
    short: "Characters per second",
    definition:
      "Reading speed measured in characters per second. A subtitle with too many characters for its duration forces viewers to read faster than is comfortable, so subtitlers condense the text.",
    category: "AVT",
  },
  {
    term: "Condensation",
    short: "Saying it shorter",
    definition:
      "Reducing the source text while keeping the meaning that matters on screen. Spoken language is repetitive; subtitles cannot afford to be.",
    category: "AVT",
  },
  {
    term: "Post-editing (PE)",
    short: "Fixing a machine draft",
    definition:
      "The human revision of machine-translated output. In AVT it includes re-timing, condensation and checking the translation against the image, not only correcting words.",
    category: "Quality",
  },
  {
    term: "QC",
    short: "Quality control",
    definition:
      "The structured check of a localised file against technical and linguistic rules: reading speed, line length, sync, spelling, forbidden terms, formatting.",
    category: "Quality",
  },
  {
    term: "LLM",
    short: "Large language model",
    definition:
      "A deep-learning model trained on very large text corpora to predict and generate language. General-purpose LLMs know language well but are not automatically trained on subtitle conventions.",
    category: "Technology",
  },
  {
    term: "MLLM",
    short: "Multimodal LLM",
    definition:
      "A model that processes more than text — for example video frames and audio — alongside language. This lets it use visible action and speaker identity as translation context.",
    category: "Technology",
  },
  {
    term: "NMT",
    short: "Neural machine translation",
    definition:
      "Translation produced by neural networks trained on parallel corpora. Domain-adapted NMT engines are built for a specific task and register, unlike a general chatbot.",
    category: "Technology",
  },
  {
    term: "ASR",
    short: "Automatic speech recognition",
    definition:
      "Software that turns speech into text. In AVT it speeds up transcription, gap detection and the creation of audio subtitles, but its output still needs checking.",
    category: "Technology",
  },
  {
    term: "Rythmo-band",
    short: "Scrolling dubbing script",
    definition:
      "A band of text that scrolls under the video during dubbing. Its spacing and size show actors how fast to speak, where to pause, and where to match a lip movement.",
    category: "AVT",
  },
  {
    term: "Isochrony",
    short: "Same duration",
    definition:
      "The principle that a dubbed line should take about as long as the original, so the performance stays in sync with the image and the next line can start on time.",
    category: "AVT",
  },
  {
    term: "Ducking",
    short: "Lowering the music",
    definition:
      "Automatically reducing the volume of the original audio — dialogue, music or effects — when a voiceover or audio description begins, then bringing it back.",
    category: "Accessibility",
  },
  {
    term: "SDH",
    short: "Deaf and hard of hearing",
    definition:
      "Subtitles for deaf and hard-of-hearing audiences. They include speaker identification, sound effects, music description and other paralinguistic information.",
    category: "Accessibility",
  },
  {
    term: "Audio description (AD)",
    short: "Describing the image",
    definition:
      "A spoken commentary that describes visual information for blind and low-vision audiences, written to fit the pauses between dialogue.",
    category: "Accessibility",
  },
  {
    term: "MLLM pipeline",
    short: "Agents in sequence",
    definition:
      "A workflow where specialised agents handle stages of a task — ingest, translate, critique, refine — instead of asking one model for a finished file in a single prompt.",
    category: "Technology",
  },
  {
    term: "SubMQM",
    short: "Subtitle quality metrics",
    definition:
      "An adaptation of Multidimensional Quality Metrics for subtitling. Each error is tagged by type and severity, so a revision can be scored, compared and defended.",
    category: "Quality",
  },
  {
    term: "FAR model",
    short: "Functional, Informative, Reading speed",
    definition:
      "A compact evaluation grid for subtitles: does the subtitle function in context, does it carry the information without loss, and can it be read in the time available?",
    category: "Quality",
  },
];
