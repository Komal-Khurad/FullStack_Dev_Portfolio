export type ProjectFilterId =
  | "all"
  | "mern"
  | "nestjs"
  | "cloud"
  | "databases";

export interface ProjectFilterOption {
  id: ProjectFilterId;
  label: string;
  description: string;
  keywords: readonly string[];
}

export const projectFilters: readonly ProjectFilterOption[] = [
  {
    id: "all",
    label: "Show All",
    description: "Reset filters and show every project",
    keywords: ["all", "reset", "portfolio"],
  },
  {
    id: "mern",
    label: "MERN Stack",
    description: "Node.js, Express.js, React.js, and MongoDB",
    keywords: ["mern", "node.js", "express.js", "react.js", "mongodb"],
  },
  {
    id: "nestjs",
    label: "NestJS / Microservices",
    description: "NestJS services and distributed backends",
    keywords: ["nestjs", "microservices", "distributed", "backend"],
  },
  {
    id: "cloud",
    label: "Cloud / AWS",
    description: "AWS infrastructure and cloud workloads",
    keywords: ["cloud", "aws", "ec2", "s3", "infrastructure"],
  },
  {
    id: "databases",
    label: "Databases / Cache",
    description: "MongoDB, MySQL, and Redis data systems",
    keywords: ["database", "databases", "cache", "mongodb", "mysql", "redis"],
  },
];
