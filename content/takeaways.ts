/**
 * The five closing takeaways, with the explanation revealed on demand.
 */

export type TakeawayCard = {
  n: string;
  title: string;
  explanation: string;
  reference: string;
};

export const takeawayCards: TakeawayCard[] = [
  {
    n: "01",
    title: "The image is part of the meaning.",
    explanation:
      "A text-only AI translates the words without seeing the scene, so it can contradict what is on screen or get gender wrong. The translator must check the picture, for example to know whether a character is a girl or a boy.",
    reference: "Chapter 4, pp. 182 to 183 and p. 201",
  },
  {
    n: "02",
    title: "Timing is a constraint, not a detail.",
    explanation:
      "A subtitle must appear and disappear on time and be short enough to read. In the chapter's test, two chatbots dropped the timecodes, so a human had to re-time everything.",
    reference: "Chapter 4, p. 183",
  },
  {
    n: "03",
    title: "A file that cannot be imported is not a subtitle.",
    explanation:
      "A subtitle is only useful if it can be opened in a subtitling editor, with its timecodes and formats intact (for example .srt). Plain translated text is just a rough draft.",
    reference: "Chapter 4, pp. 183 and 186 to 187",
  },
  {
    n: "04",
    title: "AI drafts; a human decides.",
    explanation:
      "Machine and chatbot output must be fully post-edited by a specialist using professional software. The human fixes meaning, line breaks, reading speed and style.",
    reference: "Chapter 4, p. 183",
  },
  {
    n: "05",
    title: "Automation absorbs preparation, not judgement.",
    explanation:
      "Tools like speech recognition, rough machine translation and audio separation save time on the first steps. Choosing what to say, how to say it and checking the quality stay human work.",
    reference: "Chapter 4, pp. 203 to 204",
  },
];
