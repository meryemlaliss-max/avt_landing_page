/**
 * Front and back content for the four flip cards in the quality section.
 * The front keeps the original wording; the back explains it.
 */

export type QualityFlipCard = {
  n: string;
  title: string;
  front: string;
  explanation: string;
  pills: string[];
  why: string;
  note?: string;
};

export const qualityFlipCards: QualityFlipCard[] = [
  {
    n: "01",
    title: "Project platforms",
    front: "Cloud project management tracks languages, roles and deadlines.",
    explanation:
      "These cloud tools act like air-traffic control for a translation project. They assign work, track deadlines and move files between people.",
    pills: ["Transifex", "XTM Cloud", "XTRF (Plint for media projects)"],
    why: "Nothing gets lost between translator, reviser and client.",
  },
  {
    n: "02",
    title: "QA tools",
    front: "Automated checks flag speed, line length and sync.",
    explanation:
      "Quality assurance software checks a file before delivery. It catches typos, inconsistent terms and technical errors that tired human eyes miss.",
    pills: ["Xbench", "memoQ", "Trados Studio"],
    why: "Errors are fixed before the client sees them.",
  },
  {
    n: "03",
    title: "Style guides",
    front: "One term list and rule set keep every language consistent.",
    explanation:
      "A style guide is the client's rule book: line breaks, reading speed, tone and how to treat humour or swearing. Everyone on the project follows the same rules.",
    pills: ["Netflix (public)", "Disney", "Warner Bros"],
    why: "Every language version feels consistent, and the guides are free teaching material.",
  },
  {
    n: "04",
    title: "FAR and SubMQM",
    front:
      "FAR judges functional equivalence, acceptability and readability. SubMQM scores errors.",
    explanation:
      "These are ways to measure subtitle quality. FAR judges Functional equivalence, Acceptability and Readability. SubMQM scores subtitle errors by type and severity.",
    pills: ["FAR", "SubMQM"],
    why: "Quality becomes something you can measure and discuss, not just a feeling.",
    note: "To verify against the original source.",
  },
];
