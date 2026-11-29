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
      "In the English to Spanish test, why did the Bard and Copilot outputs need re-timing?",
    options: [
      "The Spanish translation was too literal.",
      "They removed the event numbers and timecodes.",
      "They translated only the first event.",
      "They refused to translate subtitles.",
    ],
    answer: 1,
    explanation:
      "Both tools returned plain paragraphs. Without timecodes there is no position for each subtitle, so every event must be spotted again.",
  },
  {
    id: "q2",
    question: "In Stellar, what does ducking do during audio description?",
    options: [
      "It mutes the AD voice between sentences.",
      "It lowers the programme audio under the voice.",
      "It slows the video to fit the script.",
      "It translates the description automatically.",
    ],
    answer: 1,
    explanation:
      "Ducking lowers the original mix when narration starts, then restores it, so the description is audible without losing the programme sound.",
  },
  {
    id: "q3",
    question: "Which statement matches the 2026 role of the translator?",
    options: [
      "Manual transcription with no automation.",
      "Purely technical file management.",
      "Critical post-editing, visual verification and ethical oversight.",
      "Approving whatever the pipeline returns.",
    ],
    answer: 2,
    explanation:
      "Automation absorbs more drafting and delivery, so the human role moves up: judge the draft, verify it against the image, and answer for licence and quality.",
  },
];
