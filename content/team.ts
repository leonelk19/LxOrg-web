export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  portfolio?: string;
  isFounder?: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Leonel Ngwa",
    role: "Founder | Software Developer | Technology Innovator",
    bio: "Leonel Ngwa is a computer engineering student and software developer passionate about building technology-driven solutions to real-world challenges. His experience includes Python development, FastAPI, web development, mobile application development, and technical instruction. He founded LxOrg to provide a foundation for developing multiple innovative projects, including LxQuiz.",
    expertise: ["Python", "FastAPI", "Web Development", "Mobile Apps", "Educational Technology", "Artificial Intelligence", "Cybersecurity"],
    portfolio: "https://leonelk19.vercel.app/",
    isFounder: true
  },
  {
    name: "Marketing and Advertising Contributor",
    role: "Community & Growth",
    bio: "Supports outreach, promotional activities, and early community engagement for LxQuiz and LxOrg initiatives.",
    expertise: ["Outreach", "Promotion", "Community Engagement"],
    isFounder: false
  }
];
