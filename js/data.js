// All resume content lives here. Edit this file to update the site — no build step needed.
window.resume = {
  name: "Daniel Castillo",
  title: "Technical Lead · Senior Full Stack Engineer",
  tagline: ["Python", "Next.js / React", "Azure & AWS", "Data Pipelines", "AI / LLM"],
  location: "Guadalajara, Mexico · Open to remote",
  contact: {
    email: "danicastillo.dev@gmail.com",
    // Set to a string like "+52 33 1285 2864" to show your phone number on the public site.
    phone: null,
    linkedin: "https://www.linkedin.com/in/ctdaniel-dev",
    github: "https://github.com/danicastillodev",
  },
  pdf: "assets/Daniel_Castillo_Resume.pdf",
  // Replace assets/photo.jpg (square, at least 240×240) to change the photo, or set to null to hide it.
  photo: "assets/photo.jpg",

  highlights: [
    { value: "15+ years", label: "shipping production apps & APIs, incl. a product used by thousands of customers" },
    { value: "Tech Lead", label: "led teams of up to 6, mentored engineers, ran hiring interviews" },
    { value: "Azure + AWS", label: "cloud-native pipelines, serverless & containers" },
    { value: "AI / LLM", label: "LLM-powered services & AI-assisted engineering" },
  ],

  profile:
    "Technical lead and senior full-stack engineer with 15+ years of experience and a track record of leading development teams for US clients. I've led a 6-engineer team building a cybersecurity SaaS product, from Django/GraphQL APIs to Next.js/React frontends, and earlier led a 5-developer team and its system architecture. I own technical decisions, work directly with clients and stakeholders, mentor engineers and run technical interviews, while staying hands-on. Today that means Python data pipelines on Microsoft Azure and LLM-powered services with FastAPI. I use AI coding tools (Claude Code) daily to help teams ship faster without lowering quality. Grounded in SOLID, Clean Code, design patterns and testing.",

  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "PHP"] },
    { group: "Backend & APIs", items: ["FastAPI", "Django", "Flask", "Wagtail", "Spring / Spring Boot", "REST", "GraphQL", "Microservices"] },
    { group: "Data Engineering", items: ["ETL / ELT pipelines", "Airflow", "Pandas", "Data lakes", "Hadoop", "Data modeling"] },
    { group: "Databases", items: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Neo4j", "DB2"] },
    { group: "Cloud & DevOps", items: ["Azure Functions", "App Service", "Key Vault", "Blob Storage", "AWS", "Docker", "Kubernetes", "CI/CD", "Git"] },
    { group: "Frontend", items: ["Next.js", "React", "Redux", "HTML", "CSS"] },
    { group: "AI", items: ["LLM integration", "Dify", "Claude Code", "AI-assisted development"] },
    { group: "Practices", items: ["Agile / Scrum", "TDD", "Unit & regression testing", "Code review", "Mentoring", "Technical interviewing"] },
  ],

  experience: [
    {
      role: "Senior Software Engineer / Tech Lead",
      company: "3Pillar Global",
      period: "Jul 2021 – Present",
      summary: "Product engineering firm serving US clients. I rotate across client engagements in data, AI and SaaS.",
      projects: [
        {
          name: "NACSB",
          role: "Data Pipeline Engineer",
          stack: ["Python", "Azure Functions", "App Service", "Key Vault", "PostgreSQL", "Claude Code", "Jira"],
          bullets: [
            "Build and operate Python data pipelines on Azure, using Azure Functions for event-driven and scheduled processing.",
            "Host services on Azure App Service, with secrets and credentials secured in Azure Key Vault.",
            "Use Claude Code day to day to speed up pipeline development, testing and code review.",
          ],
        },
        {
          name: "ghSMART",
          role: "Senior Software Engineer (AI)",
          stack: ["Python", "FastAPI", "LLMs", "Dify", "Next.js", "PostgreSQL", "Neo4j", "Docker"],
          bullets: [
            "Built FastAPI services that integrate large language models into client-facing workflows, orchestrated with Dify.",
            "Designed hybrid storage: PostgreSQL for relational data and Neo4j for graph-based AI features.",
            "Built Next.js interfaces that expose the AI features to end users; shipped everything as Docker containers.",
          ],
        },
        {
          name: "Radix & WGBH",
          role: "Data Engineer / Backend Developer",
          stack: ["Python", "Azure Functions", "Blob Storage", "Django", "Wagtail", "PostgreSQL", "MySQL", "AWS", "Docker"],
          bullets: [
            "Built serverless data processing with Azure Functions, reading from and writing to Azure Blob Storage.",
            "Built and maintained Python data pipelines and Django/Wagtail platforms on PostgreSQL and MySQL.",
            "Deployed containerized workloads to AWS.",
          ],
        },
        {
          name: "Tripwire (cybersecurity SaaS)",
          role: "Technical Lead / Module Lead",
          stack: ["Python", "Django", "GraphQL", "Next.js", "React", "TypeScript", "PostgreSQL", "AWS", "Kubernetes"],
          bullets: [
            "Led a team of 6 engineers building a SaaS product for security reporting and vulnerability analysis on AWS microservices.",
            "Owned a product module end to end and worked directly with the client on scope and priorities.",
            "Built Django + GraphQL APIs and Next.js/React/TypeScript UIs; wrote unit tests for every new feature.",
            "Ran technical interviews, mentored new engineers and led knowledge transfer.",
          ],
        },
      ],
    },
    {
      role: "Full Stack Developer",
      company: "IBM (IBM Systems – Storage)",
      period: "Aug 2017 – Jul 2021",
      bullets: [
        "Built the web application and integrated system for an enterprise storage product used by thousands of customers, combining web tools, REST APIs and a CLI into one platform.",
        "Developed features across Java/Spring Boot backends and React frontends.",
        "Wrote Python automation and regression scripts that improved team processes; did data analysis with Python and IBM Watson.",
        "Mentored new team members and led knowledge transfer.",
      ],
    },
    {
      role: "Full Stack Developer & Team Lead",
      company: "Consejo Estatal de Seguridad Pública",
      period: "Jan 2014 – Aug 2017",
      bullets: [
        "Led a 5-developer team and designed the system architecture for multiple state public-security applications.",
        "Built secure Java (JSF) web systems for process and information management, with Python unit and regression tests.",
        "Administered PostgreSQL/MySQL databases and configured the team's own servers for security and performance.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "SAGARPA (Ministry of Agriculture)",
      period: "Oct 2011 – Jan 2014",
      bullets: [
        "Built Java web systems for georeferencing and large-scale data management in the agricultural sector, designed to be easy for non-technical users.",
      ],
    },
    {
      role: "University Lecturer",
      company: "Centro Universitario de Monterrey",
      period: "2014 – 2016",
      bullets: ["Taught web programming, multimedia and operating systems."],
    },
  ],

  education: [
    { degree: "M.Sc. Computer Science", school: "Universidad Autónoma de Guadalajara" },
    { degree: "B.Eng. Software Systems Engineering", school: "Universidad de Guadalajara" },
  ],

  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
};
