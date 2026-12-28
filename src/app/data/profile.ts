export const PROFILE = {
  name: "Preyal Modi",
  alternateName: "Modi Preyal Ashishkumar",
  firstName: "Preyal",
  lastName: "Modi",
  roleHeadline: "Data Analytics & Machine Learning Engineer",
  roleSubheadline: "Generative AI & Software Developer",
  location: "Mehsana, Gujarat, India",
  email: "modipreyal@gmail.com",
  phone: "+91 9104830813",
  phoneHref: "tel:+919104830813",
  githubUsername: "preyal2",
  leetcodeUsername: "preyal2",
  urls: {
    portfolio: "https://portfolio-preyal2s-projects.vercel.app",
    github: "https://github.com/preyal2",
    linkedin: "https://www.linkedin.com/in/preyalmodi",
    leetcode: "https://leetcode.com/u/preyal2/",
    dailyLeetcode: "https://github.com/preyal2/daily-leetcode",
    interviewPatterns: "https://github.com/preyal2/coding-interview-patterns",
    dsaRoadmap: "https://github.com/preyal2/dsa-beginner-to-advanced",
    certificatesDrive:
      "https://drive.google.com/drive/u/2/folders/13RzKm24o8PFo9S9sfnpyM99dtJg9AWXt",
  },
  counts: {
    projects: 12,
    internships: 4,
    certifications: 30,
    interviewPatterns: 14,
  },
} as const;

export interface LeetCodeSnapshot {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  acceptanceRate: number;
  ranking: number;
  streak: number;
  totalActiveDays: number;
  totalQuestions: number;
  easyTotal: number;
  mediumTotal: number;
  hardTotal: number;
  lastSynced: string;
}

// Verified live from LeetCode GraphQL API on 2026-12-28
export const LEETCODE_SNAPSHOT: LeetCodeSnapshot = {
  totalSolved: 337,
  easySolved: 78,
  mediumSolved: 188,
  hardSolved: 71,
  acceptanceRate: 96.3, // 1,087 accepted / 1,129 total submissions
  ranking: 449864,
  streak: 174,
  totalActiveDays: 174,
  totalQuestions: 4156,
  easyTotal: 983,
  mediumTotal: 2168,
  hardTotal: 1005,
  lastSynced: "Dec 28, 2026",
};

// Repos intentionally hidden from the live GitHub project showcase grid
export const EXCLUDED_GITHUB_REPOS = new Set<string>(["preyal2", "test"]);
