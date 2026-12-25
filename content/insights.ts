export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "introducing-lxorg",
    title: "Introducing LxOrg: Building Ideas That Matter",
    category: "Startup Journey",
    date: "February 2025",
    readTime: "4 min read",
    summary: "Why we founded LxOrg as a home for ambitious technology ventures and innovation in Africa.",
    content: "LxOrg was established around a simple belief: innovative ideas deserve the opportunity to become real solutions. Founded in Cameroon, LxOrg brings together technology, creativity, and entrepreneurship to explore challenges and develop practical solutions. Through research, software development, experimentation, and collaboration, we aim to transform promising ideas into sustainable ventures that create meaningful social and economic impact."
  },
  {
    slug: "why-i-started-lxquiz",
    title: "Why I Started Building LxQuiz",
    category: "Educational Technology",
    date: "February 2025",
    readTime: "5 min read",
    summary: "Observing how students struggle with forgotten foundational knowledge led to LxQuiz.",
    content: "One of the first ideas to emerge under LxOrg was LxQuiz, a project inspired by observing how students struggle with forgotten foundational knowledge and memorization-based learning. By integrating AI-powered assessments and competitive challenges, LxQuiz aims to make learning more engaging and help students strengthen conceptual understanding."
  },
  {
    slug: "problem-with-memorization",
    title: "The Problem With Memorization-Based Learning",
    category: "Research and Experiments",
    date: "January 2025",
    readTime: "6 min read",
    summary: "Exploring how interactive challenges and conceptual explanations reveal deeper understanding.",
    content: "Traditional education often prioritizes rote memorization over conceptual mastery. When students forget foundational knowledge, advanced topics become insurmountable barriers. At LxQuiz, our proposed assessment approach explores how student explanations can reveal misconceptions and forgotten foundational knowledge, paving the way for targeted learning diagnostics."
  }
];
