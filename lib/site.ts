export const site = {
  name: "Gerges Faiz",
  fullName: "Gerges Faiz Fawzi",
  role: "Full stack .NET developer",
  city: "Cairo, Egypt",
  email: "gergesfaiz3@gmail.com",
  /** A link, or a file in public such as "/Gerges-Faiz-CV.pdf". While it is empty, the CV buttons stay hidden. */
  cv: "/Gerges-Faiz-CV.pdf" as string,
  github: "https://github.com/GergesFaiz",
  linkedin: "https://www.linkedin.com/in/gerges-faiz-4133431b5",
  whatsapp: "https://wa.me/201280857093",
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
] as const;

export const facts = [
  { label: "Now", value: "Founder of NovIQ Software, building POS and ERP systems" },
  { label: "Languages", value: "Arabic (native), English (good)" },
  { label: "Looking for", value: "A .NET, back-end or full-stack role, remote or on site" },
] as const;

/**
 * Tools are keys of lib/icons.ts; skills without a logo of their own go in `also`.
 * `sheet` is the layer of the drawing beside the list that belongs to the group.
 */
export const skills = [
  {
    title: "Desktop and mobile",
    line: "The screens a cashier or a sales rep works on all day.",
    sheet: "page",
    tools: ["flutter", "dart", "android", "react", "nextjs", "typescript"],
    also: "Windows desktop, WPF, BLoC and Cubit, Riverpod, Arabic and English layouts, barcode scanners, thermal receipts",
    seen: ["fatorgi", "library-cashier"],
  },
  {
    title: "Back end",
    line: "The rules behind the screen, and who is allowed in.",
    sheet: "api",
    tools: ["csharp", "dotnet", "jwt"],
    also: "ASP.NET Core Identity, role-based access, refresh token rotation, OpenAPI, Clean Architecture",
    seen: ["fatorgi-server", "timsah-erp"],
  },
  {
    title: "Database",
    line: "Where every sale and every piaster is kept.",
    sheet: "data",
    tools: ["postgresql", "sqlserver", "sqlite"],
    also: "Entity Framework Core, Drift, data migration, backup and restore",
    seen: ["timsah-erp", "library-cashier"],
  },
  {
    title: "Tools",
    line: "How the layers go together and reach the client.",
    sheet: "all",
    tools: ["git", "github", "githubactions", "docker", "postman", "firebase", "supabase", "jira"],
    also: "xUnit, integration tests on a real database, Windows services and installers, Agile and Scrum",
    seen: [],
  },
] as const;

/** Degrees and diplomas get a large sheet each. `parts` draws the time they took, one block per year or month. */
export const education = [
  {
    kind: "Degree",
    title: "Computer Science and AI",
    from: "MTI University",
    when: "2019 to 2023",
    parts: [{ label: "Four years", count: 4 }],
    points: ["Graduation project: a fingerprint identification system with C#, SQL Server and a neural network in Python."],
  },
  {
    kind: "Diploma",
    title: "Flutter Development",
    from: "Route IT Training Center",
    when: "December 2025 to April 2026",
    parts: [{ label: "Five months", count: 5 }],
    points: ["Finished as a Top Achiever, with a certificate for outstanding performance."],
  },
  {
    kind: "Training",
    title: "Flutter Developer Trainee",
    from: "Elevate",
    when: "September 2024 to February 2025",
    parts: [{ label: "Six months", count: 6 }],
    points: ["Built more than three apps in a team, connected to more than five REST APIs."],
  },
] as const;

export type Certificate = {
  title: string;
  from: string;
  /** For example "March 2027". */
  when: string;
  /** A picture of the certificate in public/certificates, with its real size. It opens large when clicked. */
  image?: { src: string; width: number; height: number };
  /** The page where the certificate can be checked. */
  link?: string;
};

/** Newest first. The part of the page for them appears with the first one you add here. */
export const certificates: Certificate[] = [];

export type SmallBuild = { title: string; text: string; href: string; image?: string; width?: number; height?: number };

/** Listed under "More builds", after any project in lib/projects.ts that is not `featured`. */
export const smallBuilds: SmallBuild[] = [
  { title: "E-Commerce App", text: "A full shopping flow in Flutter, with 54 unit and widget tests.", href: "https://github.com/GergesFaiz/e_commerce_app" },
  { title: "Task Manager API", text: "A secure REST API with Spring Boot 3, JWT and Docker.", href: "https://github.com/GergesFaiz/task-manager-jwt-api" },
  { title: "Movies", text: "Browse films, watch trailers and keep a list. Built in a team of four.", href: "https://github.com/GergesFaiz/movies" },
  { title: "Qiblaa", text: "Quran, Hadith, Azkar and radio, in Arabic and English.", href: "https://github.com/GergesFaiz/qiblaa" },
  { title: "Solar System 3D", text: "Turn and explore the planets as 3D models.", href: "https://github.com/GergesFaiz/Solar_System_3D" },
];

/** Set NEXT_PUBLIC_SITE_URL once the site has its own domain. */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);
