export interface Venture {
  slug: string;
  name: string;
  category: string;
  stage: string;
  tagline: string;
  description: string;
  features?: string[];
  website?: string;
  objectives?: string[];
  note?: string;
}

export const ventures: Venture[] = [
  {
    slug: "lxquiz",
    name: "LxQuiz",
    category: "Educational Technology",
    stage: "Research and Prototype Development",
    tagline: "Where Learning Meets Competition.",
    description: "LxQuiz is an AI-powered educational platform designed to help students strengthen conceptual understanding while making learning more engaging through interactive quizzes, challenges, and academic competitions. Its proposed assessment approach explores how student explanations can reveal misconceptions and forgotten foundational knowledge.",
    features: [
      "Interactive quizzes",
      "Academic challenges",
      "Competitive learning experiences",
      "Leaderboards and rankings",
      "Curriculum-aligned assessments",
      "Planned AI-supported learning diagnostics"
    ],
    website: "https://lxquiz.vercel.app"
  },
  {
    slug: "lx-olympiad",
    name: "LX Olympiad",
    category: "Education and Academic Competitions",
    stage: "Concept and Pilot Planning",
    tagline: "Inspiring Excellence Through Competition.",
    description: "LX Olympiad is a proposed academic science competition designed to bring students and schools together through engaging educational challenges. The initiative will use LxQuiz as its digital competition and assessment platform.",
    features: [
      "Academic science challenges",
      "School & student leaderboards",
      "Powered by LxQuiz assessment engine",
      "Recognizing academic excellence"
    ],
    objectives: [
      "Encourage academic excellence",
      "Promote critical thinking",
      "Create opportunities for talented students",
      "Increase participation in science education",
      "Build partnerships with schools and educators"
    ],
    note: "LX Olympiad is presented as an initiative supported by LxQuiz, not as an independent startup company."
  }
];
