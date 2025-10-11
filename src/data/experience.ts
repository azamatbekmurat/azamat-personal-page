import type { ExperienceItem } from "../types";

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Quadrant Technologies → Microsoft",
    role: "Software Engineer",
    location: "Redmond, WA (Hybrid)",
    period: "May 2025 — Present",
    highlights: [
      "Built the Microsoft Purview Unified Catalog portal with React + Redux to streamline enterprise data discovery and governance.",
      "Designed scalable .NET Core APIs for metadata search/management; improved query performance and UI responsiveness.",
      "Delivered responsive UI components enabling users to classify and manage data assets across the organization.",
      "Added operator-facing UI features for SAW machines using WinUI 3, improving clarity of status/telemetry and reducing task switching.",
      "Implemented MVVM-based view models and custom controls in WinUI 3 to standardize workflows and speed up common operations."
    ],
    stack: ["React", "Redux", "TypeScript", ".NET 8", "C#", "REST APIs", "Azure", "WinUI 3", "MVVM"],
    logo: "https://logo.clearbit.com/quadrantresource.com"
  },
  {
    company: "Freelance",
    role: "Full-Stack Developer",
    location: "Remote",
    period: "Sep 2024 — Apr 2025",
    highlights: [
      "Shipped frontends with React/React Native/Redux using TailwindCSS & styled-components for rapid, consistent UI.",
      "Built secure, scalable backends with Node.js/Express and .NET Core; implemented auth, validation, and logging.",
      "Deployed to Azure (Functions, Web Apps) and automated CI/CD for testing, deployment, and monitoring.",
      "Optimized bundle sizes and critical rendering paths, cutting initial load time by ~30–45% on mid-tier devices.",
      "Set up testing and quality gates (Jest, React Testing Library, ESLint, Prettier) to keep regressions low and code reviews fast."
    ],
    stack: ["React", "React Native", "Redux", "Node.js", "Express", ".NET Core", "Azure", "CI/CD"],
    logo: "https://logo.clearbit.com/github.com"
  },
  {
    company: "Experis → Microsoft Xbox Rewards",
    role: "Software Engineer",
    location: "Redmond, WA",
    period: "Aug 2023 — Jul 2024",
    highlights: [
      "Delivered the Auto-subscribe feature for automated rewards redemption in the Xbox Rewards app (Console/Desktop/Mobile).",
      "Introduced “Rewards Notes” to surface news/updates in-app, boosting engagement and retention.",
      "Maintained and improved test tooling/automation; triaged/fixed legacy C# issues to stabilize releases.",
      "Owned Azure DevOps CI/CD pipelines across Windows, Xbox, and Edge dev teams."
    ],
    stack: ["React Native", "TypeScript", "C#", ".NET", "Azure DevOps", "CI/CD"],
    logo: "https://logo.clearbit.com/microsoft.com"
  },
  {
    company: "WideOrbit",
    role: "Software Development Engineer",
    location: "Lynnwood, WA (Remote)",
    period: "Jan 2022 — May 2023",
    highlights: [
      "Built a high-performance e-commerce platform for auctioning TV airtime with React + TypeScript.",
      "Created .NET Core APIs to aggregate data from multiple sources; improved UX with faster, richer data delivery.",
      "Refactored the front end to enhance testability/maintainability; added features that improved buyer/seller workflows.",
      "Delivered analytics endpoints to help media buyers evaluate campaigns and auction results."
    ],
    stack: ["React", "TypeScript", "C#", ".NET Core", "Java", "Spring Boot", "REST APIs", "SQL", "RabbitMQ"],
    logo: "https://logo.clearbit.com/wideorbit.com"
  },
  {
    company: "HCL Tech → Microsoft Dynamics 365",
    role: "Software Engineer",
    location: "Redmond, WA",
    period: "Aug 2019 — Dec 2021",
    highlights: [
      "Worked on building Dynamics 365 eCommerce solution to enable customers to create its online presence through Online store across form factors",
      "Developed Dynamics 365 e-commerce solutions across devices; customized templates with React, Redux, Router, and TypeScript.",
      "Automated Azure DevOps incident workflows with PowerShell; reduced manual toil and cycle time.",
      "Built a Microsoft Bot Framework virtual assistant to deflect common issues and reduce escalations.",
      "Improved Azure build/release tasks, cutting average CI build times by 30%+; troubleshot pipelines across Windows, Xbox, and Edge."
    ],
    stack: ["React", "Redux", "TypeScript", "PowerShell", "Azure DevOps", "MS Bot Framework", "C#"],
    logo: "https://logo.clearbit.com/hcltech.com"
  }
];
