export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const quiz: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "In the chapter’s English→Spanish test, why did the Bard and Copilot outputs need to be re-timed by hand?",
    options: [
      "The Spanish translation was too literal.",
      "They removed the event numbers and millisecond timecodes.",
      "They translated only the first subtitle event.",
      "They refused to translate subtitles at all.",
    ],
    answer: 1,
    explanation:
      "Both tools collapsed the file into plain paragraphs. Without timecodes there is no position for each subtitle, so a subtitler must re-spot every event — which cancels out the time saved by machine translation.",
  },
  {
    id: "q2",
    question: "What does a CPL limit of 37–42 characters actually control?",
    options: [
      "How many characters fit on one subtitle line.",
      "How many subtitles can appear per minute.",
      "How many languages a file can contain.",
      "How long the film can be before QC fails.",
    ],
    answer: 0,
    explanation:
      "CPL is characters per line. Together with reading speed (CPS) it keeps subtitles readable and inside the safe area; it is a professional convention, not a model preference.",
  },
  {
    id: "q3",
    question:
      "A text-only LLM translates “she is pointing at the sign” while the character on screen is actually pointing at a door. What limitation does this illustrate?",
    options: [
      "Blended training data.",
      "A reading-speed breach.",
      "The lack of visual and semiotic context.",
      "The absence of a glossary.",
    ],
    answer: 2,
    explanation:
      "The model translated dialogue blindly, without access to the image. This is the semiotic mismatch described in Chapter 4: the translation can contradict visible action, gesture or on-screen text.",
  },
  {
    id: "q4",
    question: "What does ZOOdubs’ rythmo-band help an actor do?",
    options: [
      "Choose the target language.",
      "Match pacing and pauses while dubbing.",
      "Measure the room’s background noise.",
      "Generate subtitles from the audio.",
    ],
    answer: 1,
    explanation:
      "The scrolling band stretches or compresses text to guide timing, pauses and emotion, helping the actor keep lip-sync and isochrony with the original performance.",
  },
  {
    id: "q5",
    question:
      "In Stellar, what happens when “ducking” is applied during audio description?",
    options: [
      "The AD voice is muted between sentences.",
      "The original programme audio is lowered under the AD voice.",
      "The video is slowed down to fit the description.",
      "The description is translated automatically.",
    ],
    answer: 1,
    explanation:
      "Ducking lowers the original mix when the narration starts and restores it afterwards, so the description is audible without deleting the programme’s sound.",
  },
  {
    id: "q6",
    question:
      "Which 2026 development most directly addresses the lost-timecode problem?",
    options: [
      "Bigger context windows alone.",
      "Multi-agent pipelines with an ingestion step that preserves the file structure.",
      "Faster synthetic voices.",
      "More detailed verification disclaimers.",
    ],
    answer: 1,
    explanation:
      "A multi-agent pipeline parses and preserves the .srt/.vtt template, translates with context, then critiques and refines CPL/CPS before returning a validated file. Structure preservation is designed in, not hoped for.",
  },
  {
    id: "q7",
    question: "In the TRADILEX rubric, how are the five criteria weighted?",
    options: [
      "The translation criterion counts for half.",
      "Each criterion is worth 20%.",
      "Only technical timing is graded.",
      "Students grade each other, with no fixed weights.",
    ],
    answer: 1,
    explanation:
      "TRADILEX uses five equally weighted criteria (20% each): linguistic accuracy and register; length, duration and synchrony; condensation and segmentation; sound/music description; paralinguistic information and character identification.",
  },
  {
    id: "q8",
    question:
      "Which statement best matches the 2026 role of the audiovisual translator?",
    options: [
      "Manual transcription, with no automation.",
      "Purely technical file management.",
      "Critical post-editing, visual verification and ethical oversight.",
      "Approving whatever the pipeline returns.",
    ],
    answer: 2,
    explanation:
      "Automation absorbs more of the drafting and delivery, so the human role moves up the chain: judge the draft, verify it against the image, and take responsibility for licence, privacy and quality.",
  },
];
