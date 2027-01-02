import type { IconName } from "./icons";
import type { ShapeName } from "./shapes";
import type { Lang } from "./site";

export type Tone = "signal" | "amber" | "teal" | "ivory";
export type SectionId = "projects" | "about" | "services" | "journey" | "work" | "learning" | "contact";

/** Two parts of a heading: the first is set in the sans face, the second in the italic serif. */
export type Title = { plain: string; accent: string };

export type Picture = { src: string; width: number; height: number };
/** `name` is the word on its button. */
export type Screen = Picture & { name: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  body: string;
  stack: string[];
  tone: Tone;
  /** `shot` shows a screenshot, `screens` a few of them with a button for each. `figures` and `access` are drawn from the real numbers and rules of the project. */
  visual: { type: "shot"; src: string; width: number; height: number; alt: string } | { type: "screens"; label: string; list: Screen[] } | { type: "figures" } | { type: "access" };
  /** A project picture shown first, with a button to switch to the drawn panel (`figures` or `access`). `panel` is the word on the panel's button. */
  cover?: Screen & { label: string; panel: string };
  /** Without a link the button asks for a demo on WhatsApp. */
  link?: string;
  action: string;
};

export type Service = { title: string; body: string; points: string; tone: Tone; demo: "receipt" | "erp" | "api" | "screens" | "rows" | "deploy" };
export type Side = { title: string; tone: Tone; icon: "server" | "devices" | "database" | "wrench"; tools: IconName[] };
export type Job = { title: string; at: string; when: string; tone: Tone; points: string[] };
export type Tool = { name: string; icon?: IconName; tag: string };
/** `shape` is what the points turn into while it is open. `shots` are phone screens. Without `href` there is no link to the code. */
export type Build = { title: string; shape: ShapeName; tag: string; body: string; href?: string; shots?: (Picture & { alt: string })[]; cover?: Picture & { alt: string } };
/** What one sale sets off, told in steps. `by` is what does the work. */
export type Step = { shape: ShapeName; title: string; body: string; by: string };
export type Course = { title: string; from: string; when: string; note: string; image?: Picture };

export type Content = {
  meta: { title: string; description: string };
  first: string;
  last: string;
  fullName: string;
  nav: { id: SectionId; label: string }[];
  ui: {
    skip: string;
    start: string;
    language: string;
    otherLanguage: string;
    theme: string;
    themes: { system: string; light: string; dark: string };
    motion: string;
    menu: string;
    close: string;
    top: string;
    open: string;
    newTab: string;
  };
  hero: { status: string; role: string; intro: string; explore: string; cv: string; touch: string; alt: string };
  story: { label: string; steps: Step[]; end: string };
  projects: { label: string; title: string; intro: string; list: Project[] };
  timsah: { heading: string; figures: { value: string; label: string }[]; modulesLabel: string; modules: string[]; flow: string[] };
  access: { heading: string; callers: Record<"none" | "cashier" | "owner", string>; hint: string };
  about: { label: string; title: Title; lead: string; bio: string[]; sides: Side[] };
  band: [string[], string[]];
  services: { label: string; title: Title; intro: string; list: Service[]; worksWith: string; with: string[] };
  journey: {
    label: string;
    title: Title;
    lede: string;
    notes: { label: string; value: string }[];
    experience: string;
    status: string;
    jobs: Job[];
    experienceCaption: string;
    toolkit: string;
    groups: { name: string; tools: Tool[] }[];
    toolkitCaption: string;
  };
  open: { word: string; lede: string; fine: string; logLabel: string; year: string; logNote: string; log: { year: string; text: string }[] };
  more: { label: string; title: Title; list: Build[]; view: string };
  learning: { label: string; title: Title; list: Course[]; view: string };
  contact: {
    label: string;
    title: Title;
    intro: string;
    hello: string;
    email: string;
    whatsapp: string;
    form: { name: string; namePlaceholder: string; email: string; emailPlaceholder: string; about: string; aboutPlaceholder: string; send: string; note: string; needAbout: string };
    receipt: { head: string; waiting: string; from: string; reply: string; order: string; total: string; value: string; thanks: string };
    message: { hello: string; iAm: string; emailIs: string };
    demo: string;
  };
  footer: { line: string; sections: string; elsewhere: string; rights: string };
};

const store = "https://apps.microsoft.com/detail/9NNPNT8HQT2V";
const gh = (repo: string) => `https://github.com/GergesFaiz/${repo}`;

const en: Content = {
  meta: {
    title: "Gerges Faiz | Full stack .NET developer",
    description: "Gerges Faiz is a full stack .NET developer in Cairo who builds POS and ERP systems, with ASP.NET Core and PostgreSQL behind and Flutter in front.",
  },
  first: "Gerges",
  last: "Faiz",
  fullName: "Gerges Faiz Fawzi",
  nav: [
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "journey", label: "Journey" },
    { id: "work", label: "More work" },
    { id: "learning", label: "Learning" },
  ],
  ui: {
    skip: "Skip to content",
    start: "Start a project",
    language: "العربية",
    otherLanguage: "Read this page in Arabic",
    theme: "Theme",
    themes: { system: "Match system", light: "Light", dark: "Dark" },
    motion: "Motion",
    menu: "Open menu",
    close: "Close menu",
    top: "Back to top",
    open: "Open",
    newTab: "opens in a new tab",
  },
  hero: {
    status: "Open to meaningful work · Cairo, Egypt",
    role: "Full Stack .NET Developer",
    intro: "I build business systems end to end: ASP.NET\u00a0Core behind, Flutter in front. Shops and a factory run their day on them.",
    explore: "Explore projects",
    cv: "Download CV",
    touch: "Get in touch",
    alt: "Portrait of Gerges Faiz in a black suit",
  },
  story: {
    label: "What one sale sets off",
    steps: [
      { shape: "barcode", title: "It starts with a beep.", body: "The cashier scans one item. The app finds it in its own database, so it works even when the internet is down.", by: "Flutter · SQLite" },
      { shape: "receipt", title: "The receipt is out.", body: "Price, discount and change are worked out, and the thermal printer does the rest.", by: "Thermal printing" },
      { shape: "boxes", title: "The stock already knows.", body: "One less on the shelf. If it is running low, the owner sees it.", by: "Live stock count" },
      { shape: "server", title: "The server hears about it.", body: "When the internet is back, the sale syncs. Every request is checked: who is asking, and what they may see.", by: "ASP.NET Core · PostgreSQL · JWT" },
      { shape: "chart", title: "The owner sees the whole day.", body: "Sales, expenses and net profit, ready before the shop closes.", by: "Reports" },
    ],
    end: "I build every step of it.",
  },
  projects: {
    label: "Selected work",
    title: "Projects",
    intro: "Business systems taken from the first visit to the client to the day they go live.",
    list: [
      {
        slug: "fatorgi",
        title: "Fatorgi Point of Sale",
        kind: "Offline point of sale",
        body: "A till and invoicing app for Egyptian shops, from supermarkets to gold shops. It scans, sells, prints and counts the stock without internet, then syncs when it is back.",
        stack: ["Flutter", "Riverpod", "Drift", "SQLite", "ASP.NET Core"],
        tone: "ivory",
        visual: {
          type: "screens",
          label: "Fatorgi screens",
          list: [
            { name: "Overview", src: "/showcase/fatorgi.webp", width: 1920, height: 1080, alt: "Fatorgi overview: the sales screen with a cart and total, the receipt, the stock list and the monthly report" },
            { name: "Till", src: "/work/fatorgi-1.webp", width: 1920, height: 1080, alt: "Fatorgi sales screen with product tiles, a cart of five items and a total of 271 pounds" },
            { name: "Receipt", src: "/work/fatorgi-2.webp", width: 1920, height: 1080, alt: "Fatorgi after a sale: the bill is saved, with the change and buttons to print or share it" },
            { name: "Stock", src: "/work/fatorgi-3.webp", width: 1920, height: 1080, alt: "Fatorgi product list with prices, what is left of each and a low stock filter" },
            { name: "Reports", src: "/work/fatorgi-4.webp", width: 1920, height: 1080, alt: "Fatorgi monthly sales report with a bar for each day" },
            { name: "Cash", src: "/work/fatorgi-5.webp", width: 1920, height: 1080, alt: "Fatorgi cash drawer: opening balance, cash in, cash out and the balance now" },
          ],
        },
        link: store,
        action: "View on Microsoft Store",
      },
      {
        slug: "timsah",
        title: "Timsah ERP",
        kind: "ERP for a manufacturer",
        body: "One system for a maker of electrical wires and hoses: buying, stock, manufacturing, sales reps, treasury and accounts.",
        stack: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "Flutter", "xUnit"],
        tone: "signal",
        visual: { type: "figures" },
        cover: { name: "Overview", panel: "In numbers", label: "Timsah ERP views", src: "/showcase/timsah.webp", width: 1920, height: 1080, alt: "Timsah ERP dashboard in Arabic with sales, stock and treasury, shown with sample data" },
        action: "Ask for a demo",
      },
      {
        slug: "fatorgi-server",
        title: "Fatorgi Server",
        kind: "Licensing and billing API",
        body: "The back end of Fatorgi. It knows who owns which shop, signs the licenses that work offline, and takes the subscriptions.",
        stack: [".NET 10", "ASP.NET Core", "PostgreSQL", "JWT", "Docker"],
        tone: "teal",
        visual: { type: "access" },
        cover: { name: "Overview", panel: "Try the API", label: "Fatorgi Server views", src: "/showcase/fatorgiserver.webp", width: 1920, height: 1080, alt: "Fatorgi Server overview: its real API routes, a signed license and the subscription flow" },
        action: "Ask for a demo",
      },
      {
        slug: "library-cashier",
        title: "Library Cashier",
        kind: "Client work, Windows",
        body: "An offline till delivered to a stationery shop: sales, purchases, returns, expenses, the cash drawer and daily reports.",
        stack: ["Flutter", "SQLite", "Thermal printing", "Inno Setup"],
        tone: "amber",
        visual: {
          type: "screens",
          label: "Library Cashier screens",
          list: [
            { name: "Overview", src: "/showcase/library.webp", width: 1920, height: 1080, alt: "Library Cashier overview built around its real sales screen" },
            { name: "Till", src: "/work/library-1.webp", width: 1266, height: 683, alt: "Library Cashier sales screen in Arabic with a cart, a discount and the total" },
          ],
        },
        action: "Ask for a demo",
      },
    ],
  },
  timsah: {
    heading: "Timsah ERP in numbers",
    figures: [
      { value: "232", label: "tables mapped in the old system" },
      { value: "146", label: "API endpoints" },
      { value: "18", label: "back-office modules" },
      { value: "8", label: "roles, each with its own screens" },
    ],
    modulesLabel: "Modules",
    modules: ["Dashboard", "Approvals", "Items", "Customers", "Sales orders", "Suppliers", "Purchasing", "Warehouses", "Manufacturing", "Sales reps", "Treasury", "Collections", "General ledger", "Staff & attendance", "Reports", "OrgaSoft archive", "Users & roles", "Settings"],
    flow: ["Firebird", "Import tool", "PostgreSQL"],
  },
  access: {
    heading: "Who can call what",
    callers: { none: "No token", cashier: "Cashier", owner: "Owner" },
    hint: "Pick a caller and see how the API answers",
  },
  about: {
    label: "A little about me",
    title: { plain: "Backend ×", accent: "Flutter" },
    lead: "Not every backend developer builds the screen, and not every app developer builds the server. I work across both.",
    bio: [
      "I am Gerges Faiz, a full stack .NET developer based in Cairo. I studied Computer Science and AI at MTI University, and I build POS, accounting and ERP systems for shops and a manufacturer.",
      "I also care about the day after launch: the installer, the nightly backup, the receipt printer that stops, and the person at the till who needs an answer now.",
    ],
    sides: [
      { title: "Back end", tone: "teal", icon: "server", tools: ["csharp", "dotnet", "jwt", "postman"] },
      { title: "Desktop & mobile", tone: "amber", icon: "devices", tools: ["flutter", "dart", "android", "react", "nextjs", "typescript"] },
      { title: "Databases", tone: "signal", icon: "database", tools: ["postgresql", "sqlserver", "sqlite", "supabase", "firebase"] },
      { title: "Delivery & tools", tone: "ivory", icon: "wrench", tools: ["git", "github", "githubactions", "docker", "jira"] },
    ],
  },
  band: [
    ["ERP systems", "Point of sale", ".NET back end", "Flutter apps"],
    ["REST APIs", "PostgreSQL", "Desktop apps", "Data migration"],
  ],
  services: {
    label: "What I do",
    title: { plain: "From idea to", accent: "launch" },
    intro: "I bring the server, the screens and the installation together around the way your business works.",
    list: [
      { title: "POS Systems", body: "A till that sells, prints and counts, with or without internet.", points: "Barcode scanning · Thermal receipts · Discounts, returns and credit", tone: "teal", demo: "receipt" },
      { title: "ERP & Accounting", body: "Stock, buying, manufacturing and money in one place.", points: "Warehouses and purchasing · Treasury and expenses · Reports and audit log", tone: "amber", demo: "erp" },
      { title: "APIs & Back End", body: "The rules behind the screen, and who is allowed in.", points: "ASP.NET Core · JWT and roles · Tested on a real database", tone: "signal", demo: "api" },
      { title: "Desktop & Mobile", body: "One code base for the Windows till and the rep’s phone.", points: "Flutter and WPF · Offline first with sync · Arabic and English", tone: "ivory", demo: "screens" },
      { title: "Data Migration", body: "Your old system’s data, moved and checked.", points: "Repeatable import tools · Balances reconciled · A report of every fix", tone: "teal", demo: "rows" },
      { title: "Setup & Support", body: "Installed on your machines and looked after.", points: "Windows services · Automatic nightly backup · Printers and scanners", tone: "signal", demo: "deploy" },
    ],
    worksWith: "Works with",
    with: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "Flutter", "Docker"],
  },
  journey: {
    label: "Work & learning log",
    title: { plain: "The", accent: "journey" },
    lede: "Where I have worked, and the tools I use every day.",
    notes: [
      { label: "Now", value: "Full stack .NET developer" },
      { label: "Based in", value: "Cairo, Egypt" },
      { label: "Focus", value: "POS, ERP and .NET back ends" },
    ],
    experience: "Experience",
    status: "Open",
    jobs: [
      {
        title: "Founder & Software Developer",
        at: "NovIQ Software, Cairo",
        when: "Jan 2026 – Present",
        tone: "teal",
        points: [
          "Build and deliver POS, accounting and ERP systems, from requirements to installation and support.",
          "Develop ASP.NET Core APIs with EF Core and PostgreSQL, and run them on client PCs as Windows services.",
          "Lead a small team delivering websites, desktop and mobile apps.",
        ],
      },
      {
        title: "Freelance Software Developer",
        at: "Self-employed, remote",
        when: "Nov 2023 – Present",
        tone: "amber",
        points: ["Delivered Library Cashier, an offline Windows POS for a stationery shop.", "Built features and fixed bugs in client Flutter apps, in direct contact with the client."],
      },
      {
        title: "B.Sc. Computer Science & AI",
        at: "MTI University, Cairo",
        when: "2019 – 2023",
        tone: "signal",
        points: ["Graduation project: a fingerprint identification system with C#, SQL Server and a neural network in Python. Grade B+."],
      },
    ],
    experienceCaption: "Experience & education",
    toolkit: "Toolkit",
    groups: [
      {
        name: "Back end",
        tools: [
          { name: "C#", icon: "csharp", tag: "Language" },
          { name: "ASP.NET Core", icon: "dotnet", tag: "Web API" },
          { name: "Entity Framework Core", tag: "ORM" },
          { name: "JWT & Identity", icon: "jwt", tag: "Security" },
          { name: "xUnit", tag: "Testing" },
          { name: "Postman", icon: "postman", tag: "Testing" },
        ],
      },
      {
        name: "Desktop & mobile",
        tools: [
          { name: "Flutter", icon: "flutter", tag: "Apps" },
          { name: "Dart", icon: "dart", tag: "Language" },
          { name: "WPF", tag: "Windows" },
          { name: "Android", icon: "android", tag: "Mobile" },
          { name: "BLoC & Riverpod", tag: "State" },
          { name: "React & Next.js", icon: "react", tag: "Web" },
        ],
      },
      {
        name: "Databases",
        tools: [
          { name: "PostgreSQL", icon: "postgresql", tag: "Server" },
          { name: "SQL Server", icon: "sqlserver", tag: "Server" },
          { name: "SQLite & Drift", icon: "sqlite", tag: "Offline" },
          { name: "Supabase", icon: "supabase", tag: "Cloud" },
          { name: "Firebase", icon: "firebase", tag: "Cloud" },
        ],
      },
      {
        name: "Delivery",
        tools: [
          { name: "Git & GitHub", icon: "github", tag: "Source" },
          { name: "GitHub Actions", icon: "githubactions", tag: "CI" },
          { name: "Docker", icon: "docker", tag: "Containers" },
          { name: "Windows services", tag: "Hosting" },
          { name: "Jira", icon: "jira", tag: "Agile" },
        ],
      },
    ],
    toolkitCaption: "Tools & technology",
  },
  open: {
    word: "Open",
    lede: "Open to a .NET, back-end or full-\u2060stack role, and to new systems that need building.",
    fine: "On site, hybrid or remote · Cairo, Egypt",
    logLabel: "Learning log",
    year: "2026",
    logNote: "Learning and building milestones",
    log: [
      { year: "2019", text: "Began Computer Science and AI at MTI University" },
      { year: "2023", text: "Graduated, and took the first freelance client" },
      { year: "2024", text: "Flutter trainee at Elevate" },
      { year: "2026", text: "Started building POS and ERP systems at NovIQ Software" },
      { year: "2026", text: "Flutter diploma at Route, one of the top achievers" },
    ],
  },
  more: {
    label: "Beyond the featured projects",
    title: { plain: "More", accent: "work" },
    view: "View the code",
    list: [
      { title: "Qiblaa", shape: "compass", tag: "Flutter", cover: { src: "/showcase/qiblaa.webp", width: 1920, height: 1080, alt: "Qiblaa overview: suras with search, Hadith, the tasbeeh counter, radio and Azkar" }, body: "Quran, Hadith, prayer times, Azkar and radio, in Arabic and English.", href: gh("qiblaa"), shots: [{ src: "/apps/qiblaa-1.webp", width: 286, height: 600, alt: "Qiblaa app: prayer times with evening and morning Azkar" }, { src: "/apps/qiblaa-2.webp", width: 286, height: 600, alt: "Qiblaa app: search in the list of suras" }] },
      { title: "Movies", shape: "clapper", tag: "Team", cover: { src: "/showcase/movies.webp", width: 1920, height: 1080, alt: "Movies overview: home with films by genre, a film page with trailer and cast, and the watch list" }, body: "Search films, watch trailers and keep a watch list that is saved to your account. In English and Arabic. Built in a team of four.", href: gh("movies"), shots: [{ src: "/apps/movies-1.webp", width: 426, height: 894, alt: "Movies app: home screen with the latest films and a comedy row" }, { src: "/apps/movies-2.webp", width: 426, height: 894, alt: "Movies app: profile with five films in the watch list and 13 in the history" }] },
      { title: "News App", shape: "news", tag: "Flutter", cover: { src: "/showcase/news.webp", width: 1920, height: 1080, alt: "News App overview: categories, sources as tabs, and search" }, body: "News by category, with each category's sources as tabs, and a search that loads more stories as you scroll. Light and dark, in English and Arabic.", href: gh("news"), shots: [{ src: "/apps/news-1.webp", width: 426, height: 894, alt: "News app: home screen with the General, Business and Sports categories" }, { src: "/apps/news-2.webp", width: 426, height: 894, alt: "News app: entertainment stories from the chosen source" }] },
      { title: "Evently", shape: "calendar", tag: "Flutter", cover: { src: "/showcase/momento.webp", width: 1920, height: 1080, alt: "Evently overview: onboarding, language and theme choice, and the events screen" }, body: "Add events with a date, a time and a type, search them and keep favourites. In English and Arabic, light and dark, with Google sign-in.", shots: [{ src: "/apps/evently-1.webp", width: 426, height: 894, alt: "Evently app: favourite events in Arabic, with an exhibition, a workshop and a meeting" }, { src: "/apps/evently-2.webp", width: 426, height: 894, alt: "Evently app: first screen, to choose the language and the theme" }] },
      { title: "HumaVolve Shop", shape: "bag", tag: "Bootcamp", body: "A shop app from a one-week bootcamp, built on the trainer’s starter project. Products load as you scroll, and a shared link opens the right one.", href: gh("Ecommerce-Huma-volve"), shots: [{ src: "/apps/shop-1.webp", width: 426, height: 894, alt: "HumaVolve Shop: products by category with search" }, { src: "/apps/shop-2.webp", width: 426, height: 894, alt: "HumaVolve Shop: a T-shirt page with colours, sizes and an add to cart button" }] },
      { title: "E-Commerce App", shape: "cart", tag: "Flutter", cover: { src: "/showcase/ecommerce.webp", width: 1920, height: 1080, alt: "E-Commerce App overview with real categories and products from its API" }, body: "Search, cart, wishlist, checkout and orders on a live API, with unit and widget tests.", href: gh("e_commerce_app") },
      { title: "Task Manager API", shape: "checklist", tag: "Back end", cover: { src: "/showcase/taskapi.webp", width: 1920, height: 1080, alt: "Task Manager API overview: its endpoints, a JWT login and the CI pipeline" }, body: "A REST API with Spring Boot 3 and JWT, where each user sees only their own tasks. Tested, with Docker.", href: gh("task-manager-jwt-api") },
      { title: "Solar System 3D", shape: "planet", tag: "3D", cover: { src: "/showcase/solar.webp", width: 1920, height: 1080, alt: "Solar System 3D overview: a planet as a 3D model with its facts" }, body: "Turn and explore the planets as 3D models.", href: gh("Solar_System_3D"), shots: [{ src: "/apps/solar-1.webp", width: 274, height: 600, alt: "Solar System app: Mercury as a 3D model" }] },
      { title: "Islami", shape: "compass", tag: "Flutter", body: "The first version of the Islamic app: 114 suras, Hadith and a tasbeeh counter, light and dark, in Arabic and English.", href: gh("islami"), cover: { src: "/showcase/islami.webp", width: 1920, height: 1080, alt: "Islami overview: the Quran, Hadith and the tasbeeh counter" } },
      { title: "Today News", shape: "news", tag: "Flutter", body: "The first news app, from a Figma design: six categories, the latest stories with their source and time, and search.", href: gh("today_news_app"), cover: { src: "/showcase/todaynews.webp", width: 1920, height: 1080, alt: "Today News overview: category cards and the latest stories" } },
      { title: "Online Exam", shape: "checklist", tag: "Flutter", body: "Ten multiple-choice questions per exam from the Open Trivia API, four subjects, a pass or fail result, and past exams saved on the phone.", href: gh("online_exam_app"), cover: { src: "/showcase/exam.webp", width: 1920, height: 1080, alt: "Online Exam overview: a question, the result and the exam history" } },
      { title: "ToDo", shape: "checklist", tag: "Firebase", body: "A task app on Firebase: a date strip, a screen that saves new tasks to Firestore, and slide to delete or share.", href: gh("todo"), cover: { src: "/showcase/todo.webp", width: 1920, height: 1080, alt: "ToDo overview: the date strip, the add task screen and a task slid open" } },
      { title: "Talker", shape: "devices", tag: "UI", body: "A chat screen in the style of messaging apps, built from small reusable widgets.", href: gh("talker"), cover: { src: "/showcase/talker.webp", width: 1920, height: 1080, alt: "Talker overview: a chat screen with text and photo messages" } },
      { title: "Currency Converter", shape: "chart", tag: "Practice", body: "Saudi riyal to US dollar and back at a fixed rate, with Material 3.", href: gh("currency_converter"), cover: { src: "/showcase/currency.webp", width: 1920, height: 1080, alt: "Currency Converter overview: riyal and dollar fields with the result" } },
      { title: "Calculator", shape: "till", tag: "Practice", body: "Add, subtract, multiply and divide, built from one reusable button.", href: gh("-Flutter-Calculator-App-Clean-Modular-UI"), cover: { src: "/showcase/calculator.webp", width: 1920, height: 1080, alt: "Calculator overview: the display and the keypad" } },
      { title: "XO Game", shape: "gears", tag: "Practice", body: "Two named players, the turn highlighted, ten points for each win, and draws.", href: gh("-XO-Game-with-Login-Scoring-Flutter-Dart"), cover: { src: "/showcase/xo.webp", width: 1920, height: 1080, alt: "XO Game overview: the player names, the board and the scores" } },
      { title: "View Scroller", shape: "devices", tag: "Practice", body: "Nine pictures with next and back buttons that loop around.", href: gh("ViewScroller"), cover: { src: "/showcase/viewscroller.webp", width: 1920, height: 1080, alt: "View Scroller overview: a picture with next and back buttons" } },
    ],
  },
  learning: {
    label: "Learning & certificates",
    title: { plain: "Always", accent: "learning" },
    view: "View certificate",
    list: [
      { title: "Flutter Development Diploma", from: "Route IT Training Center", when: "Apr 2026", note: "Certificate of Achievement for outstanding performance, as one of the top achievers.", image: { src: "/certificates/route.webp", width: 815, height: 576 } },
      { title: "Flutter Training Program", from: "HumaVolve", when: "Oct 2026", note: "A one-week training program, completed on 21 October 2026.", image: { src: "/certificates/humavolve.webp", width: 815, height: 576 } },
      { title: "Flutter Developer Trainee", from: "Elevate", when: "Sep 2024 – Feb 2025", note: "More than three apps built in a team, on more than five REST APIs." },
      { title: "B.Sc. Computer Science & AI", from: "MTI University", when: "2019 – 2023", note: "Graduation project: a fingerprint identification system, grade B+." },
    ],
  },
  contact: {
    label: "Let’s talk",
    title: { plain: "Let’s build something", accent: "together" },
    intro: "Need a system built, or a developer on your team? Tell me about it and I’ll get back to you.",
    hello: "Always glad to hear about thoughtful ideas and good opportunities.",
    email: "Email",
    whatsapp: "WhatsApp / phone",
    form: {
      name: "Your name",
      namePlaceholder: "Mina…",
      email: "Your email",
      emailPlaceholder: "you@company.com",
      about: "Tell me about the project",
      aboutPlaceholder: "What are we building?",
      send: "Continue in WhatsApp",
      note: "A message opens in WhatsApp, ready to send. This form keeps nothing.",
      needAbout: "Write a line about the project first.",
    },
    receipt: { head: "New order", waiting: "Waiting for your first word", from: "From", reply: "Reply to", order: "Order", total: "Total", value: "1 working system", thanks: "Thank you, come again" },
    message: { hello: "Hi Gerges,", iAm: "I'm {name}.", emailIs: "My email: {email}" },
    demo: "Hi Gerges, I'd like to see a demo of {project}.",
  },
  footer: { line: "Business systems, built from the database to the screen.", sections: "Sections", elsewhere: "Elsewhere", rights: "All rights reserved" },
};

const ar: Content = {
  meta: {
    title: "جرجس فايز | مطوّر Full Stack ‎.NET",
    description: "جرجس فايز، مطوّر Full Stack ‎.NET في القاهرة. يبني أنظمة نقاط البيع و ERP بـ ASP.NET Core و PostgreSQL في الخلفية و Flutter في الواجهة.",
  },
  first: "جرجس",
  last: "فايز",
  fullName: "جرجس فايز فوزي",
  nav: [
    { id: "projects", label: "المشاريع" },
    { id: "about", label: "عنّي" },
    { id: "services", label: "الخدمات" },
    { id: "journey", label: "المسار" },
    { id: "work", label: "أعمال أخرى" },
    { id: "learning", label: "التعلّم" },
  ],
  ui: {
    skip: "انتقل إلى المحتوى",
    start: "ابدأ مشروعك",
    language: "English",
    otherLanguage: "اقرأ الصفحة بالإنجليزية",
    theme: "المظهر",
    themes: { system: "حسب الجهاز", light: "فاتح", dark: "داكن" },
    motion: "الحركة",
    menu: "افتح القائمة",
    close: "أغلق القائمة",
    top: "العودة إلى الأعلى",
    open: "افتح",
    newTab: "يفتح في نافذة جديدة",
  },
  hero: {
    status: "متاح لعمل له معنى · القاهرة، مصر",
    role: "مطوّر Full Stack ‎.NET",
    intro: "أبني أنظمة الأعمال من البداية إلى النهاية: ASP.NET\u00a0Core في الخلفية و Flutter في الواجهة. محلات ومصنع يديرون يومهم عليها.",
    explore: "شاهد المشاريع",
    cv: "حمّل السيرة",
    touch: "تواصل معي",
    alt: "صورة جرجس فايز ببدلة سوداء",
  },
  story: {
    label: "ماذا يحدث بعد بيعة واحدة",
    steps: [
      { shape: "barcode", title: "كل شيء يبدأ بصوت «بيب».", body: "يقرأ الكاشير باركود صنف واحد. يجده التطبيق في قاعدة بياناته على الجهاز، فيعمل حتى لو انقطع الإنترنت.", by: "Flutter · SQLite" },
      { shape: "receipt", title: "الفاتورة خرجت.", body: "يُحسب السعر والخصم والباقي، والطابعة الحرارية تكمل المهمة.", by: "طباعة حرارية" },
      { shape: "boxes", title: "والمخزون عرف.", body: "نقص صنف من الرف. ولو أوشك على النفاد يراه صاحب المحل.", by: "جرد لحظي" },
      { shape: "server", title: "ثم يصل الخبر إلى السيرفر.", body: "عند عودة الإنترنت تتزامن البيعة. وكل طلب يُفحص: من يسأل، وما المسموح له؟", by: "ASP.NET Core · PostgreSQL · JWT" },
      { shape: "chart", title: "وصاحب المحل يرى يومه كاملًا.", body: "المبيعات والمصروفات وصافي الربح، جاهزة قبل أن يُغلق المحل.", by: "التقارير" },
    ],
    end: "وأنا أبني كل خطوة منها.",
  },
  projects: {
    label: "أعمال مختارة",
    title: "المشاريع",
    intro: "أنظمة أعمال من أول زيارة للعميل إلى يوم التشغيل.",
    list: [
      {
        slug: "fatorgi",
        title: "فاتورجي لنقاط البيع",
        kind: "نقطة بيع بلا إنترنت",
        body: "برنامج كاشير وفواتير للمحلات المصرية، من السوبر ماركت إلى محلات الذهب. يقرأ الباركود ويبيع ويطبع ويحسب المخزون بلا إنترنت، ثم يزامن بياناته عند عودته.",
        stack: ["Flutter", "Riverpod", "Drift", "SQLite", "ASP.NET Core"],
        tone: "ivory",
        visual: {
          type: "screens",
          label: "شاشات فاتورجي",
          list: [
            { name: "نظرة عامة", src: "/showcase/fatorgi.webp", width: 1920, height: 1080, alt: "نظرة عامة على فاتورجي: شاشة البيع بالسلة والإجمالي والفاتورة وقائمة المخزون والتقرير الشهري" },
            { name: "البيع", src: "/work/fatorgi-1.webp", width: 1920, height: 1080, alt: "شاشة البيع في فاتورجي: المنتجات وسلة من خمسة أصناف وإجمالي 271 جنيهًا" },
            { name: "الفاتورة", src: "/work/fatorgi-2.webp", width: 1920, height: 1080, alt: "فاتورجي بعد البيع: الفاتورة محفوظة والباقي للعميل مع أزرار الطباعة والمشاركة" },
            { name: "المخزون", src: "/work/fatorgi-3.webp", width: 1920, height: 1080, alt: "قائمة المنتجات في فاتورجي بالأسعار والمتبقي من كل صنف وفلتر للناقص" },
            { name: "التقارير", src: "/work/fatorgi-4.webp", width: 1920, height: 1080, alt: "تقرير المبيعات الشهري في فاتورجي بعمود لكل يوم" },
            { name: "الخزنة", src: "/work/fatorgi-5.webp", width: 1920, height: 1080, alt: "خزنة فاتورجي: رصيد البداية والداخل والخارج والرصيد الآن" },
          ],
        },
        link: store,
        action: "شاهده على Microsoft Store",
      },
      {
        slug: "timsah",
        title: "تمساح ERP",
        kind: "نظام ERP لمصنع",
        body: "نظام واحد لمصنع أسلاك كهرباء وخراطيم: المشتريات والمخزون والتصنيع والمناديب والخزينة والحسابات.",
        stack: [".NET 9", "ASP.NET Core", "EF Core", "PostgreSQL", "Flutter", "xUnit"],
        tone: "signal",
        visual: { type: "figures" },
        cover: { name: "نظرة عامة", panel: "بالأرقام", label: "شاشات تمساح ERP", src: "/showcase/timsah.webp", width: 1920, height: 1080, alt: "لوحة تحكم تمساح ERP بالعربي فيها المبيعات والمخزون والخزنة، ببيانات تجريبية" },
        action: "اطلب عرضًا",
      },
      {
        slug: "fatorgi-server",
        title: "سيرفر فاتورجي",
        kind: "API للتراخيص والاشتراكات",
        body: "الخلفية التي يعمل عليها فاتورجي. تعرف مالك كل محل، وتوقّع التراخيص التي تعمل بلا إنترنت، وتستقبل الاشتراكات.",
        stack: [".NET 10", "ASP.NET Core", "PostgreSQL", "JWT", "Docker"],
        tone: "teal",
        visual: { type: "access" },
        cover: { name: "نظرة عامة", panel: "جرّب الـ API", label: "شاشات سيرفر فاتورجي", src: "/showcase/fatorgiserver.webp", width: 1920, height: 1080, alt: "نظرة عامة على سيرفر فاتورجي: مسارات الـ API الحقيقية وترخيص موقّع ومسار الاشتراك" },
        action: "اطلب عرضًا",
      },
      {
        slug: "library-cashier",
        title: "كاشير المكتبة",
        kind: "عمل لعميل على Windows",
        body: "كاشير بلا إنترنت سلّمته لمكتبة أدوات: المبيعات والمشتريات والمرتجعات والمصروفات ودرج النقدية وتقارير اليوم.",
        stack: ["Flutter", "SQLite", "Thermal printing", "Inno Setup"],
        tone: "amber",
        visual: {
          type: "screens",
          label: "شاشات كاشير المكتبة",
          list: [
            { name: "نظرة عامة", src: "/showcase/library.webp", width: 1920, height: 1080, alt: "نظرة عامة على كاشير المكتبة مبنية على شاشة البيع الحقيقية" },
            { name: "البيع", src: "/work/library-1.webp", width: 1266, height: 683, alt: "شاشة البيع في كاشير المكتبة: سلة وخصم وإجمالي" },
          ],
        },
        action: "اطلب عرضًا",
      },
    ],
  },
  timsah: {
    heading: "تمساح ERP بالأرقام",
    figures: [
      { value: "232", label: "جدولًا في النظام القديم تم فهمها ونقلها" },
      { value: "146", label: "نقطة اتصال في الـ API" },
      { value: "18", label: "وحدة في برنامج الإدارة" },
      { value: "8", label: "أدوار، لكل دور شاشاته" },
    ],
    modulesLabel: "الوحدات",
    modules: ["لوحة التحكم", "الاعتمادات", "الأصناف", "العملاء", "أوامر البيع", "الموردين", "المشتريات", "المخازن", "التصنيع", "المناديب", "الخزنة", "التحصيل", "الحسابات العامة", "الموظفين والحضور", "التقارير", "أرشيف أورجا", "الصلاحيات", "الإعدادات"],
    flow: ["Firebird", "أداة النقل", "PostgreSQL"],
  },
  access: {
    heading: "من يستطيع أن يطلب ماذا",
    callers: { none: "بلا توكن", cashier: "كاشير", owner: "مالك" },
    hint: "اختر من يطلب، وشاهد ردّ الـ API",
  },
  about: {
    label: "نبذة عنّي",
    title: { plain: "أبني الخلفية", accent: "والواجهة" },
    lead: "ليس كل مطوّر خلفية يبني الشاشة، وليس كل مطوّر تطبيقات يبني السيرفر. أعمل على الجانبين.",
    bio: [
      "أنا جرجس فايز، مطوّر Full Stack ‎.NET من القاهرة. درست علوم الحاسب والذكاء الاصطناعي في جامعة MTI، وأبني أنظمة نقاط البيع والحسابات و ERP لمحلات ومصنع.",
      "أهتم أيضًا باليوم الذي يلي التشغيل: التثبيت، والنسخة الاحتياطية كل ليلة، وطابعة الفواتير حين تتوقف، والشخص الواقف على الكاشير وينتظر ردًّا الآن.",
    ],
    sides: [
      { title: "الخلفية والسيرفر", tone: "teal", icon: "server", tools: ["csharp", "dotnet", "jwt", "postman"] },
      { title: "سطح المكتب والموبايل", tone: "amber", icon: "devices", tools: ["flutter", "dart", "android", "react", "nextjs", "typescript"] },
      { title: "قواعد البيانات", tone: "signal", icon: "database", tools: ["postgresql", "sqlserver", "sqlite", "supabase", "firebase"] },
      { title: "التسليم والأدوات", tone: "ivory", icon: "wrench", tools: ["git", "github", "githubactions", "docker", "jira"] },
    ],
  },
  band: [
    ["أنظمة ERP", "نقاط البيع", "خلفية ‎.NET", "تطبيقات Flutter"],
    ["واجهات API", "قواعد البيانات", "برامج Windows", "نقل البيانات"],
  ],
  services: {
    label: "ما أقدّمه",
    title: { plain: "من الفكرة إلى", accent: "التشغيل" },
    intro: "أجمع السيرفر والشاشات والتثبيت حول طريقة عمل نشاطك أنت.",
    list: [
      { title: "أنظمة نقاط البيع", body: "كاشير يبيع ويطبع ويحسب، بإنترنت أو من غيره.", points: "قراءة الباركود · فواتير حرارية · خصومات ومرتجعات وآجل", tone: "teal", demo: "receipt" },
      { title: "ERP والحسابات", body: "المخزون والمشتريات والتصنيع والفلوس في مكان واحد.", points: "المخازن والمشتريات · الخزينة والمصروفات · التقارير وسجل العمليات", tone: "amber", demo: "erp" },
      { title: "الـ API والخلفية", body: "القواعد التي خلف الشاشة، ومن المسموح له بالدخول.", points: "ASP.NET Core · JWT والصلاحيات · اختبارات على قاعدة بيانات حقيقية", tone: "signal", demo: "api" },
      { title: "سطح المكتب والموبايل", body: "كود واحد لكاشير Windows وموبايل المندوب.", points: "Flutter و WPF · يعمل بلا إنترنت ثم يتزامن · عربي وإنجليزي", tone: "ivory", demo: "screens" },
      { title: "نقل البيانات", body: "بيانات نظامك القديم، منقولة ومراجَعة.", points: "أدوات نقل يمكن إعادة تشغيلها · مطابقة الأرصدة · تقرير بكل تصحيح", tone: "teal", demo: "rows" },
      { title: "التثبيت والدعم", body: "يُركَّب على أجهزتك وتتم متابعته.", points: "خدمات Windows · نسخة احتياطية تلقائية كل ليلة · الطابعات والماسحات", tone: "signal", demo: "deploy" },
    ],
    worksWith: "أعمل بـ",
    with: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "Flutter", "Docker"],
  },
  journey: {
    label: "سجل العمل والتعلّم",
    title: { plain: "مسار", accent: "العمل" },
    lede: "أين عملت، والأدوات التي أستخدمها كل يوم.",
    notes: [
      { label: "الآن", value: "مطوّر Full Stack ‎.NET" },
      { label: "المكان", value: "القاهرة، مصر" },
      { label: "التركيز", value: "نقاط البيع و ERP وخلفيات ‎.NET" },
    ],
    experience: "الخبرة",
    status: "متاح",
    jobs: [
      {
        title: "مؤسّس ومطوّر برمجيات",
        at: "NovIQ Software، القاهرة",
        when: "يناير 2026 – الآن",
        tone: "teal",
        points: [
          "أبني وأسلّم أنظمة نقاط البيع والحسابات و ERP، من جمع المتطلبات إلى التثبيت والدعم.",
          "أطوّر واجهات ASP.NET Core مع EF Core و PostgreSQL، وأشغّلها على أجهزة العملاء كخدمات Windows.",
          "أقود فريقًا صغيرًا يسلّم مواقع وبرامج وتطبيقات موبايل.",
        ],
      },
      {
        title: "مطوّر برمجيات مستقل",
        at: "عمل حر، عن بُعد",
        when: "نوفمبر 2023 – الآن",
        tone: "amber",
        points: ["سلّمت كاشير المكتبة، وهو نقطة بيع على Windows تعمل بلا إنترنت.", "أضفت مزايا وأصلحت أعطالًا في تطبيقات Flutter لعملاء، بتواصل مباشر معهم."],
      },
      {
        title: "بكالوريوس علوم الحاسب والذكاء الاصطناعي",
        at: "جامعة MTI، القاهرة",
        when: "2019 – 2023",
        tone: "signal",
        points: ["مشروع التخرج: نظام تعرّف على البصمات بـ C# و SQL Server وشبكة عصبية في Python. التقدير ‎B+‎."],
      },
    ],
    experienceCaption: "الخبرة والدراسة",
    toolkit: "الأدوات",
    groups: [
      {
        name: "الخلفية",
        tools: [
          { name: "C#", icon: "csharp", tag: "لغة" },
          { name: "ASP.NET Core", icon: "dotnet", tag: "Web API" },
          { name: "Entity Framework Core", tag: "ORM" },
          { name: "JWT & Identity", icon: "jwt", tag: "أمان" },
          { name: "xUnit", tag: "اختبار" },
          { name: "Postman", icon: "postman", tag: "اختبار" },
        ],
      },
      {
        name: "سطح المكتب والموبايل",
        tools: [
          { name: "Flutter", icon: "flutter", tag: "تطبيقات" },
          { name: "Dart", icon: "dart", tag: "لغة" },
          { name: "WPF", tag: "Windows" },
          { name: "Android", icon: "android", tag: "موبايل" },
          { name: "BLoC & Riverpod", tag: "الحالة" },
          { name: "React & Next.js", icon: "react", tag: "ويب" },
        ],
      },
      {
        name: "قواعد البيانات",
        tools: [
          { name: "PostgreSQL", icon: "postgresql", tag: "سيرفر" },
          { name: "SQL Server", icon: "sqlserver", tag: "سيرفر" },
          { name: "SQLite & Drift", icon: "sqlite", tag: "بلا إنترنت" },
          { name: "Supabase", icon: "supabase", tag: "سحابة" },
          { name: "Firebase", icon: "firebase", tag: "سحابة" },
        ],
      },
      {
        name: "التسليم",
        tools: [
          { name: "Git & GitHub", icon: "github", tag: "الكود" },
          { name: "GitHub Actions", icon: "githubactions", tag: "CI" },
          { name: "Docker", icon: "docker", tag: "حاويات" },
          { name: "Windows services", tag: "تشغيل" },
          { name: "Jira", icon: "jira", tag: "Agile" },
        ],
      },
    ],
    toolkitCaption: "الأدوات والتقنيات",
  },
  open: {
    word: "متاح",
    lede: "متاح لوظيفة ‎.NET أو Back-end أو Full-\u2060stack، ولأنظمة جديدة تحتاج من يبنيها.",
    fine: "من المكتب أو هجين أو عن بُعد · القاهرة، مصر",
    logLabel: "سجل التعلّم",
    year: "2026",
    logNote: "محطات التعلّم والبناء",
    log: [
      { year: "2019", text: "بداية دراسة علوم الحاسب والذكاء الاصطناعي في جامعة MTI" },
      { year: "2023", text: "التخرج، وأول عميل حر" },
      { year: "2024", text: "متدرّب Flutter في Elevate" },
      { year: "2026", text: "بداية بناء أنظمة نقاط البيع و ERP في NovIQ Software" },
      { year: "2026", text: "دبلومة Flutter من Route، ضمن الأوائل" },
    ],
  },
  more: {
    label: "غير المشاريع الرئيسية",
    title: { plain: "أعمال", accent: "أخرى" },
    view: "شاهد الكود",
    list: [
      { title: "قبلة", shape: "compass", tag: "Flutter", cover: { src: "/showcase/qiblaa.webp", width: 1920, height: 1080, alt: "نظرة عامة على قبلة: السور مع البحث والأحاديث والسبحة والراديو والأذكار" }, body: "قرآن وحديث ومواقيت صلاة وأذكار وراديو، بالعربية والإنجليزية.", href: gh("qiblaa"), shots: [{ src: "/apps/qiblaa-1.webp", width: 286, height: 600, alt: "تطبيق قبلة: مواقيت الصلاة وأذكار الصباح والمساء" }, { src: "/apps/qiblaa-2.webp", width: 286, height: 600, alt: "تطبيق قبلة: البحث في قائمة السور" }] },
      { title: "Movies", shape: "clapper", tag: "فريق", cover: { src: "/showcase/movies.webp", width: 1920, height: 1080, alt: "نظرة عامة على Movies: الرئيسية بالأفلام حسب النوع وصفحة فيلم بالتريلر والممثلين وقائمة المشاهدة" }, body: "ابحث عن الأفلام وشاهد إعلاناتها واحفظ قائمتك في حسابك. بالعربية والإنجليزية. بناه فريق من أربعة.", href: gh("movies"), shots: [{ src: "/apps/movies-1.webp", width: 426, height: 894, alt: "تطبيق Movies: الشاشة الرئيسية بأحدث الأفلام وصف للكوميديا" }, { src: "/apps/movies-2.webp", width: 426, height: 894, alt: "تطبيق Movies: الحساب وفيه خمسة أفلام في القائمة و13 في السجل" }] },
      { title: "تطبيق الأخبار", shape: "news", tag: "Flutter", cover: { src: "/showcase/news.webp", width: 1920, height: 1080, alt: "نظرة عامة على تطبيق الأخبار: الأقسام والمصادر في تبويبات والبحث" }, body: "أخبار حسب القسم، ومصادر كل قسم في تبويبات، وبحث يحمّل أخبارًا أكثر مع التمرير. بالوضع الفاتح والداكن، بالعربية والإنجليزية.", href: gh("news"), shots: [{ src: "/apps/news-1.webp", width: 426, height: 894, alt: "تطبيق الأخبار: الشاشة الرئيسية بأقسام العام والأعمال والرياضة" }, { src: "/apps/news-2.webp", width: 426, height: 894, alt: "تطبيق الأخبار: أخبار الترفيه من المصدر المختار" }] },
      { title: "Evently", shape: "calendar", tag: "Flutter", cover: { src: "/showcase/momento.webp", width: 1920, height: 1080, alt: "نظرة عامة على Evently: شاشات البداية واختيار اللغة والثيم وشاشة الأحداث" }, body: "أضف أحداثك بالتاريخ والوقت والنوع، وابحث فيها واحفظ المفضّل منها. بالعربية والإنجليزية، فاتح وداكن، مع الدخول بحساب Google.", shots: [{ src: "/apps/evently-1.webp", width: 426, height: 894, alt: "تطبيق Evently: الأحداث المفضّلة بالعربية، معرض وورشة واجتماع" }, { src: "/apps/evently-2.webp", width: 426, height: 894, alt: "تطبيق Evently: الشاشة الأولى لاختيار اللغة والمظهر" }] },
      { title: "متجر HumaVolve", shape: "bag", tag: "تدريب", body: "تطبيق متجر من تدريب لمدة أسبوع، مبني على مشروع البداية من المدرّب. تظهر المنتجات تباعًا مع التمرير، والرابط المشارَك يفتح المنتج نفسه.", href: gh("Ecommerce-Huma-volve"), shots: [{ src: "/apps/shop-1.webp", width: 426, height: 894, alt: "متجر HumaVolve: المنتجات حسب القسم مع البحث" }, { src: "/apps/shop-2.webp", width: 426, height: 894, alt: "متجر HumaVolve: صفحة تيشيرت بالألوان والمقاسات وزر الإضافة إلى السلة" }] },
      { title: "تطبيق تسوّق", shape: "cart", tag: "Flutter", cover: { src: "/showcase/ecommerce.webp", width: 1920, height: 1080, alt: "نظرة عامة على تطبيق التسوّق بأقسام ومنتجات حقيقية من الـ API" }, body: "بحث وسلة ومفضّلة ودفع وطلبات على API حقيقي، مع اختبارات للوحدات والواجهات.", href: gh("e_commerce_app") },
      { title: "API لإدارة المهام", shape: "checklist", tag: "خلفية", cover: { src: "/showcase/taskapi.webp", width: 1920, height: 1080, alt: "نظرة عامة على API إدارة المهام: المسارات وتسجيل الدخول بـ JWT وخطوات الـ CI" }, body: "واجهة REST بـ Spring Boot 3 و JWT، يرى فيها كل مستخدم مهامه فقط. لها اختبارات وتعمل على Docker.", href: gh("task-manager-jwt-api") },
      { title: "المجموعة الشمسية 3D", shape: "planet", tag: "3D", cover: { src: "/showcase/solar.webp", width: 1920, height: 1080, alt: "نظرة عامة على المجموعة الشمسية: كوكب بنموذج 3D ومعلوماته" }, body: "لفّ الكواكب واستكشفها كمجسّمات ثلاثية الأبعاد.", href: gh("Solar_System_3D"), shots: [{ src: "/apps/solar-1.webp", width: 274, height: 600, alt: "تطبيق المجموعة الشمسية: كوكب عطارد كمجسّم ثلاثي الأبعاد" }] },
      { title: "إسلامي", shape: "compass", tag: "Flutter", body: "النسخة الأولى من التطبيق الإسلامي: 114 سورة والأحاديث وسبحة، بالوضع الفاتح والداكن، بالعربية والإنجليزية.", href: gh("islami"), cover: { src: "/showcase/islami.webp", width: 1920, height: 1080, alt: "نظرة عامة على إسلامي: القرآن والأحاديث والسبحة" } },
      { title: "أخبار اليوم", shape: "news", tag: "Flutter", body: "أول تطبيق أخبار، من تصميم Figma: ستة أقسام، وآخر الأخبار بمصدرها ووقتها، وبحث.", href: gh("today_news_app"), cover: { src: "/showcase/todaynews.webp", width: 1920, height: 1080, alt: "نظرة عامة على أخبار اليوم: كروت الأقسام وآخر الأخبار" } },
      { title: "امتحان أونلاين", shape: "checklist", tag: "Flutter", body: "عشرة أسئلة اختيار من متعدد لكل امتحان من Open Trivia API، وأربع مواد، ونتيجة نجاح أو رسوب، والامتحانات السابقة محفوظة على الهاتف.", href: gh("online_exam_app"), cover: { src: "/showcase/exam.webp", width: 1920, height: 1080, alt: "نظرة عامة على امتحان أونلاين: سؤال والنتيجة وسجل الامتحانات" } },
      { title: "ToDo", shape: "checklist", tag: "Firebase", body: "تطبيق مهام على Firebase: شريط تواريخ، وشاشة تحفظ المهمة الجديدة في Firestore، واسحب المهمة لحذفها أو مشاركتها.", href: gh("todo"), cover: { src: "/showcase/todo.webp", width: 1920, height: 1080, alt: "نظرة عامة على ToDo: شريط التواريخ وشاشة إضافة مهمة ومهمة مسحوبة" } },
      { title: "Talker", shape: "devices", tag: "واجهات", body: "شاشة محادثة بأسلوب تطبيقات المراسلة، مبنية من أجزاء صغيرة تتكرر.", href: gh("talker"), cover: { src: "/showcase/talker.webp", width: 1920, height: 1080, alt: "نظرة عامة على Talker: شاشة محادثة برسائل نصية وصورة" } },
      { title: "محوّل العملات", shape: "chart", tag: "تدريب", body: "من الريال السعودي إلى الدولار والعكس بسعر ثابت، بتصميم Material 3.", href: gh("currency_converter"), cover: { src: "/showcase/currency.webp", width: 1920, height: 1080, alt: "نظرة عامة على محوّل العملات: خانتا الريال والدولار والنتيجة" } },
      { title: "آلة حاسبة", shape: "till", tag: "تدريب", body: "جمع وطرح وضرب وقسمة، مبنية من زر واحد يتكرر.", href: gh("-Flutter-Calculator-App-Clean-Modular-UI"), cover: { src: "/showcase/calculator.webp", width: 1920, height: 1080, alt: "نظرة عامة على الآلة الحاسبة: الشاشة والأزرار" } },
      { title: "لعبة XO", shape: "gears", tag: "تدريب", body: "لاعبان بالأسماء، وتمييز الدور، وعشر نقاط لكل فوز، والتعادل.", href: gh("-XO-Game-with-Login-Scoring-Flutter-Dart"), cover: { src: "/showcase/xo.webp", width: 1920, height: 1080, alt: "نظرة عامة على لعبة XO: أسماء اللاعبين واللوحة والنقاط" } },
      { title: "عارض الصور", shape: "devices", tag: "تدريب", body: "تسع صور بزرّي التالي والسابق، وتلف من الأول.", href: gh("ViewScroller"), cover: { src: "/showcase/viewscroller.webp", width: 1920, height: 1080, alt: "نظرة عامة على عارض الصور: صورة بزرّي التالي والسابق" } },
    ],
  },
  learning: {
    label: "التعلّم والشهادات",
    title: { plain: "أتعلّم", accent: "دائمًا" },
    view: "شاهد الشهادة",
    list: [
      { title: "دبلومة تطوير Flutter", from: "Route IT Training Center", when: "أبريل 2026", note: "شهادة تقدير للأداء المتميّز، كواحد من الأوائل.", image: { src: "/certificates/route.webp", width: 815, height: 576 } },
      { title: "برنامج تدريب Flutter", from: "HumaVolve", when: "أكتوبر 2026", note: "برنامج تدريبي لمدة أسبوع، اكتمل يوم 21 أكتوبر 2026.", image: { src: "/certificates/humavolve.webp", width: 815, height: 576 } },
      { title: "متدرّب تطوير Flutter", from: "Elevate", when: "سبتمبر 2024 – فبراير 2025", note: "أكثر من ثلاثة تطبيقات مع فريق، على أكثر من خمس واجهات REST." },
      { title: "بكالوريوس علوم الحاسب والذكاء الاصطناعي", from: "جامعة MTI", when: "2019 – 2023", note: "مشروع التخرج: نظام تعرّف على البصمات، بتقدير ‎B+‎." },
    ],
  },
  contact: {
    label: "لنتحدث",
    title: { plain: "لنبنِ شيئًا", accent: "معًا" },
    intro: "تحتاج نظامًا، أو مطوّرًا في فريقك؟ احكِ لي وسأردّ عليك.",
    hello: "يسعدني دائمًا أن أسمع عن الأفكار الجيدة والفرص المناسبة.",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب / هاتف",
    form: {
      name: "اسمك",
      namePlaceholder: "مينا…",
      email: "بريدك الإلكتروني",
      emailPlaceholder: "you@company.com",
      about: "احكِ لي عن المشروع",
      aboutPlaceholder: "ماذا سنبني؟",
      send: "أكمل على واتساب",
      note: "تفتح رسالة على واتساب جاهزة للإرسال. النموذج لا يحفظ شيئًا.",
      needAbout: "اكتب سطرًا عن المشروع أولًا.",
    },
    receipt: { head: "طلب جديد", waiting: "في انتظار أول كلمة منك", from: "من", reply: "الرد على", order: "الطلب", total: "الإجمالي", value: "نظام واحد يعمل", thanks: "شكرًا لزيارتك" },
    message: { hello: "أهلًا جرجس،", iAm: "أنا {name}.", emailIs: "بريدي: {email}" },
    demo: "أهلًا جرجس، أحب أن أشاهد عرضًا لـ {project}.",
  },
  footer: { line: "أنظمة أعمال، من قاعدة البيانات إلى الشاشة.", sections: "الأقسام", elsewhere: "في أماكن أخرى", rights: "جميع الحقوق محفوظة" },
};

export const content: Record<Lang, Content> = { en, ar };
