/**
 * Content for the "why raw LLM output is not a finished subtitle" section.
 */

export type Limitation = {
  icon: "clock" | "ruler" | "eyeOff" | "lock";
  title: string;
  body: string;
  explanation: string;
  example: string;
  why: string;
};

export const limitations: Limitation[] = [
  {
    icon: "clock",
    title: "Loss of timing",
    body: "Without timestamps, the text must be re-timed by hand.",
    explanation:
      "Subtitles only work if each line appears and disappears at the right moment. When the AI removes the timecodes, a human has to time every line again.",
    example:
      "ChatGPT kept 00:00:01,940 --> 00:00:04,500. Bard and Copilot returned plain text only.",
    why: "The time saved by automatic translation is lost on re-timing.",
  },
  {
    icon: "ruler",
    title: "Ignored subtitling rules",
    body: "Line breaks, CPL (characters per line), CPS (characters per second), text reduction, position and italics are not respected.",
    explanation:
      "Subtitles follow strict rules: where a line breaks, how many characters fit, how fast the audience can read, and when to use italics. LLMs write normal text and ignore these limits.",
    example:
      "A line over about 40 characters, or a speed above the target CPS, is flagged as an error in the editor.",
    why: "The text must be shortened and reformatted before it can be shown on screen.",
  },
  {
    icon: "eyeOff",
    title: "No visual cohesion",
    body: "The model cannot see the video, so a translation may contradict the action or gestures on screen.",
    explanation:
      "A text-only model never sees the video. It cannot use the gestures, faces, on-screen text or the scene to choose the right words.",
    example:
      "A name like Pip gives no clue if the character is a girl or a boy. The picture does, and this changes pronouns and adjectives.",
    why: "The translation can contradict what the audience sees.",
  },
  {
    icon: "lock",
    title: "Engine opacity",
    body: "It does not say which MT engine or data it used, only a standard privacy statement.",
    explanation:
      "Commercial chatbots do not tell you which translation engine or training data they used. They answer with a standard privacy statement.",
    example: "Asked 'Which MT engine did you use?', the tools gave no answer.",
    why: "It is hard to judge quality, data protection and responsibility.",
  },
];

export type BehaviourPattern = {
  n: string;
  title: string;
  explanation: string;
};

export const behaviourPatterns: BehaviourPattern[] = [
  {
    n: "01",
    title: "Blended data sources",
    explanation:
      "No single MT engine. Output mixes licensed data, human trainer data and public web data.",
  },
  {
    n: "02",
    title: "No specialised training",
    explanation: "Not trained directly on translation or subtitling datasets.",
  },
  {
    n: "03",
    title: "Data protection",
    explanation:
      "Developers tell the model to withhold sensitive or proprietary information.",
  },
  {
    n: "04",
    title: "Variable quality",
    explanation:
      "Real-time output may be less fluent or accurate than dedicated translation engines.",
  },
  {
    n: "05",
    title: "Built-in disclaimers",
    explanation:
      "The tool advises checking with a native speaker or a professional service for critical work.",
  },
];

export const limitsCopy = {
  eyebrow: "Generative AI · the limits",
  title: "Why raw LLM output is not a finished subtitle",
  lead: "In the chapter’s test, chatbots could translate the words but not do the subtitler’s job.",
  reference: "Chapter 4, p. 183",
  limitationsTitle: "Technical and semiotic limitations",
  patternsTitle: "Five common behaviour patterns",
  callout:
    "LLM output is a rough draft. A specialist must post-edit it in professional subtitling software.",
};
