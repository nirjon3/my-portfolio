import Navbar from "@/components/Navbar";

const competencies = [
  "Team Coordination",
  "Communication",
  "Adaptability & Time Management",
  "Event & Activity Coordination",
  "Technical & IT Support",
  "Research & Data Analysis",
  "Documentation & Reporting",
  "Humanitarian & Volunteer Service",
];

const education = [
  {
    year: "2026",
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Daffodil International University (DIU), Dhaka",
    grade: "CGPA: 3.13 / 4.00",
  },
  {
    year: "2020",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Patuakhali Government College, Patuakhali",
    grade: "GPA: 5.00 / 5.00",
  },
  {
    year: "2018",
    degree: "Secondary School Certificate (SSC)",
    institution: "Patuakhali Govt Jubilee High School, Patuakhali",
    grade: "GPA: 5.00 / 5.00",
  },
];

const experiences = [
  {
    period: "Jan 2026 — Present",
    role: "Membership Development Coordinator",
    org: "IEEE Computer Society DIU Student Branch Chapter",
    description:
      "Support membership engagement and recruitment; assist in organizing technical events, workshops, and professional development programs that promote student participation, communication, and networking.",
  },
  {
    period: "2024 — Present",
    role: "IoT & Embedded Systems Developer / Researcher",
    org: "IoT Lab, Daffodil International University",
    description:
      "Contribute to IoT research, embedded system development, hardware prototyping, project implementation, testing, and technical documentation.",
  },
  {
    period: "2023 — 2026",
    role: "IT Support & System Coordinator",
    org: "Daffodil International University Blood Donor Club",
    description:
      "Provide IT support for organizational activities and events, assist in maintaining systems and technical infrastructure, and support the technical execution and coordination of programs.",
  },
];

const projects = [
  {
    title: "Bangla Hammer",
    subtitle: "Solar-Powered IoT Transformer Monitoring",
    description:
      "Solar-powered, multi-sensor IoT system for real-time monitoring and theft prevention of electrical distribution transformers — tamper detection and human-presence alerts included.",
    tags: ["IoT", "Sensors", "Solar", "Theft Prevention"],
    accent: "from-[#E8EDE0] to-[#D6DFC8]",
    code: "01",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364-1.414 1.414M7.05 16.95l-1.414 1.414m0-12.728 1.414 1.414m9.9 9.9 1.414 1.414M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
      </svg>
    ),
  },
  {
    title: "Stardust",
    subtitle: "Mobile Air Quality Monitoring Device",
    description:
      "Core team member responsible for hardware and embedded-system design for a commercial release-oriented project featuring GPS, LTE, and a Linux server.",
    tags: ["Hardware Design", "GPS", "LTE", "Linux"],
    accent: "from-[#ECEAE4] to-[#DCD8CE]",
    code: "02",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-9.999 5.002 5.002 0 1 0-9.78 2.096A4.001 4.001 0 0 0 3 15Z" />
      </svg>
    ),
  },
  {
    title: "AttendX",
    subtitle: "IoT-Based Attendance Management System",
    description:
      "Designed and developed an IoT-based attendance management platform with a dedicated physical device.",
    tags: ["IoT", "Embedded Systems"],
    accent: "from-[#E5EAE2] to-[#D1DBC9]",
    code: "03",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: "AttendX DIU",
    subtitle: "Campus Attendance Management System",
    description:
      "Collaborated with DIU's CSE Department to customize AttendX for campus deployment at Daffodil International University.",
    tags: ["IoT", "Campus Deployment"],
    accent: "from-[#EAE8E1] to-[#D8D4C8]",
    code: "04",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
      </svg>
    ),
  },
  {
    title: "Aero Sync",
    subtitle: "Distributed Air Quality Monitoring",
    description:
      "Developed a distributed air-quality monitoring system using LoRa and Wi-Fi communication with a star-topology network.",
    tags: ["LoRa", "Wi-Fi", "Star Topology", "Distributed Systems"],
    accent: "from-[#E8EDE0] to-[#D6DFC8]",
    code: "05",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" />
      </svg>
    ),
  },
  {
    title: "DIU Bus E-Ticketing",
    subtitle: "Campus Transportation System",
    description:
      "Designed a user-friendly campus bus e-ticketing interface and built an IoT GPS-tracking device for real-time bus location monitoring, integrating ticketing with vehicle tracking.",
    tags: ["IoT", "GPS Tracking", "UI/UX"],
    accent: "from-[#ECEAE4] to-[#DCD8CE]",
    code: "06",
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
  {
    title: "EzyHouse",
    subtitle: "Property Finding & Listing Application",
    description:
      "Built a Flutter property-listing platform for homes, offices, PG accommodations, and shops. Implemented smart search and filtering, Firebase Authentication, Firestore, Cloud Storage, in-app messaging, and interactive maps with a responsive glassmorphism UI.",
    tags: ["Flutter", "Dart", "Firebase", "Provider"],
    accent: "from-[#E5EAE2] to-[#D1DBC9]",
    code: "07",
    fullWidth: true,
    icon: (
      <svg className="w-12 h-12 text-[#4A5D23]" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
];

const skillCategories = [
  {
    category: "Programming & ML",
    items: [
      "Python",
      "C",
      "Java (Basic)",
      "Machine Learning",
      "Deep Learning",
      "Predictive Analytics",
      "Association Rule Mining",
      "Explainable AI (XAI)",
    ],
  },
  {
    category: "Web & Data",
    items: [
      "HTML5",
      "CSS3",
      "Data Analysis",
      "Data Cleaning",
      "Data Preprocessing",
      "Feature Engineering",
      "Data Augmentation",
    ],
  },
  {
    category: "AI & Prompt Engineering",
    items: [
      "ChatGPT",
      "Gemini",
      "DeepSeek",
      "Microsoft Copilot",
      "Claude",
      "Perplexity",
      "Llama",
    ],
  },
  {
    category: "Networks & Systems",
    items: [
      "TCP/IP",
      "IPv4 / IPv6",
      "DNS & DHCP",
      "Routing & Switching",
      "Subnetting & VLAN",
      "Firewall Configuration",
      "Cisco Packet Tracer",
      "Linux (Ubuntu)",
      "macOS & Windows",
    ],
  },
  {
    category: "Tools & Design",
    items: [
      "Git & GitHub",
      "Figma",
      "Adobe Photoshop",
      "Canva",
      "Filmora",
      "Google Colab",
      "Google Workspace",
      "MS Office Suite",
    ],
  },
  {
    category: "Languages",
    items: [
      "English (Advanced Reading/Listening, Intermediate Speaking/Writing)",
      "Bangla (Native Proficiency)",
    ],
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#030908] text-white flex flex-col justify-between"
        >
          {/* Full-bleed Hero Banner Background */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src="/hero-banner.jpg"
              alt="Abdul Ahad"
              className="h-full w-full object-cover object-right md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030908]/90 via-[#030908]/45 to-transparent lg:from-[#030908]/75 lg:via-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030908] to-transparent" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 flex items-center px-6 pt-12 pb-8 lg:px-12">
            {/* Left Side */}
            <div className="max-w-xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#20E878] shadow-[0_0_15px_#20E878]" />
                <span className="text-sm text-gray-200">
                  Software Engineer • CSE Graduate
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl lg:text-7xl">
                Hi, I&apos;m
                <span className="mt-3 block text-[#20E878] drop-shadow-[0_0_20px_rgba(32,232,120,0.25)]">
                  Abdul Ahad
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">
                A Passionate Software Engineer, AI/ML Enthusiast and Problem
                Solver from Bangladesh.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-[#20E878] px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(32,232,120,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(32,232,120,0.5)]"
                >
                  Explore My Work →
                </a>

                <a
                  href="/abdul-ahad-cv.pdf"
                  download
                  className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 font-medium backdrop-blur-md transition duration-300 hover:border-[#20E878] hover:text-[#20E878]"
                >
                  ↓ Download CV
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  {
                    name: "GitHub",
                    url: "https://github.com/nirjon3",
                  },
                  {
                    name: "LinkedIn",
                    url: "https://www.linkedin.com/in/abdul-ahad-01b71935b",
                  },
                  {
                    name: "YouTube",
                    url: "https://youtube.com/@potatobikers",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300 transition duration-300 hover:border-[#20E878] hover:text-[#20E878]"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Side Typography */}
            <div className="ml-auto hidden text-right font-serif text-3xl italic leading-snug text-white/90 xl:block">
              <p>Build</p>
              <p>Innovate</p>
              <p>Inspire</p>
              <div className="ml-auto mt-3 h-[2px] w-24 -rotate-12 bg-[#20E878]" />
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="relative z-20 mx-auto w-full max-w-3xl px-6 pb-8">
            <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-[#071410]/85 py-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              {[
                { value: "3.13", label: "CGPA" },
                { value: "7+", label: "Projects" },
                { value: "10+", label: "Achievements" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <h2 className="text-2xl font-bold text-[#20E878] sm:text-3xl">
                    {stat.value}
                  </h2>
                  <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section — Editorial Layout */}
        <section
          id="about"
          className="py-20 md:py-28 bg-[#F3F0EA] border-y border-[#E4E0D8] px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#556B2F]">
                01 / Profile
              </span>
              <div className="h-[1px] flex-1 bg-[#DED9CE]" />
            </div>

            <div className="grid md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-7">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E201E] leading-snug mb-6">
                  Bridging hardware prototyping with data-driven research and community leadership.
                </h2>
                <p className="text-[#4A4E48] text-base sm:text-lg leading-relaxed mb-8">
                  With a foundation in Computer Science and Engineering, my work spans IoT architecture, embedded systems, machine learning, and academic writing. Beyond the lab, I actively contribute to humanitarian and volunteer initiatives through Bangladesh Scouts and the Bangladesh Red Crescent Society.
                </p>

                <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-[#DED9CE]">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6E726B] block mb-1">
                      Degree
                    </span>
                    <strong className="text-sm font-semibold text-[#1E201E]">
                      B.Sc. in CSE (3.13 / 4.00)
                    </strong>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6E726B] block mb-1">
                      University
                    </span>
                    <strong className="text-sm font-semibold text-[#1E201E]">
                      Daffodil International University
                    </strong>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#6E726B] block mb-1">
                      Location
                    </span>
                    <strong className="text-sm font-semibold text-[#1E201E]">
                      Dhaka, Bangladesh
                    </strong>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 bg-[#FAF9F6] p-8 rounded-2xl border border-[#E4E0D8]">
                <h3 className="font-serif text-xl font-semibold text-[#1E201E] mb-5">
                  Core Competencies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {competencies.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-[#F3F0EA] text-[#2E322D] text-xs font-medium rounded-full border border-[#E4E0D8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section — Vertical Timeline */}
        <section id="experience" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#556B2F]">
              02 / Experience
            </span>
            <div className="h-[1px] flex-1 bg-[#E4E0D8]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E201E] mb-14">
            Work &amp; Leadership
          </h2>

          <div className="relative border-l border-[#D4CFC4] ml-3 md:ml-4 space-y-12">
            {experiences.map((exp) => (
              <div key={exp.role} className="relative pl-8 md:pl-12">
                <span className="absolute -left-[6.5px] top-1.5 w-3 h-3 rounded-full bg-[#556B2F] ring-4 ring-[#FAF9F6]" />
                <span className="text-xs font-semibold tracking-wider uppercase text-[#556B2F]">
                  {exp.period}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#1E201E] mt-1">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[#6E726B] mt-0.5 mb-3">
                  {exp.org}
                </p>
                <p className="text-[#4A4E48] text-sm sm:text-base max-w-2xl leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section — Visual Cards with Project Image & Tags */}
        <section
          id="projects"
          className="py-20 md:py-28 bg-[#F3F0EA] border-y border-[#E4E0D8] px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#556B2F]">
                03 / Selected Work
              </span>
              <div className="h-[1px] flex-1 bg-[#DED9CE]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E201E] mb-12">
              Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className={`bg-[#FAF9F6] rounded-2xl border border-[#E4E0D8] overflow-hidden flex flex-col hover:border-[#556B2F]/50 transition-colors ${
                    project.fullWidth ? "md:col-span-2" : ""
                  }`}
                >
                  {/* Visual Project Cover */}
                  <div
                    className={`h-44 bg-gradient-to-br ${project.accent} relative flex items-center justify-center border-b border-[#E4E0D8]`}
                  >
                    <span className="absolute top-4 left-5 font-serif text-sm font-semibold text-[#556B2F]/70">
                      {project.code}
                    </span>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6]/70 backdrop-blur-sm border border-[#FAF9F6] shadow-xs">
                      {project.icon}
                    </div>
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-serif text-2xl font-semibold text-[#1E201E] mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#556B2F] mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-[#4A4E48] text-sm leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-[#EFECE6]">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2.5 py-1 bg-[#F3F0EA] text-[#2E322D] rounded-full border border-[#E4E0D8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section — Category-Based Clean Layout */}
        <section id="skills" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#556B2F]">
              04 / Capabilities
            </span>
            <div className="h-[1px] flex-1 bg-[#E4E0D8]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E201E] mb-12">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="bg-[#F3F0EA]/60 p-7 rounded-2xl border border-[#E4E0D8]"
              >
                <h3 className="font-serif text-lg font-semibold text-[#1E201E] mb-4 pb-3 border-b border-[#E4E0D8]">
                  {group.category}
                </h3>
                <ul className="space-y-2 text-sm text-[#4A4E48]">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#556B2F] mt-2 shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Volunteer Section */}
        <section
          id="education"
          className="py-20 md:py-28 bg-[#F3F0EA] border-t border-[#E4E0D8] px-6"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#556B2F]">
                05 / Background
              </span>
              <div className="h-[1px] flex-1 bg-[#DED9CE]" />
            </div>

            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#1E201E] mb-8">
                  Education
                </h2>
                <div className="space-y-5">
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="bg-[#FAF9F6] p-6 rounded-2xl border border-[#E4E0D8]"
                    >
                      <span className="text-xs font-semibold text-[#556B2F]">
                        {edu.year}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#1E201E] mt-1 mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[#6E726B] mb-2">
                        {edu.institution}
                      </p>
                      <p className="text-sm font-medium text-[#2E322D]">
                        {edu.grade}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-3xl font-semibold text-[#1E201E] mb-8">
                  Humanitarian &amp; Volunteer
                </h2>
                <div className="space-y-5">
                  <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-[#E4E0D8]">
                    <span className="text-xs font-semibold text-[#556B2F]">
                      Community Service
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#1E201E] mt-1 mb-1">
                      Volunteer
                    </h3>
                    <p className="text-sm text-[#6E726B] mb-3">
                      Bangladesh Red Crescent Society
                    </p>
                    <p className="text-sm text-[#4A4E48] leading-relaxed">
                      Participate in humanitarian and community-service
                      activities, including medical camp activities; collaborate
                      with people from diverse backgrounds on community-oriented
                      initiatives.
                    </p>
                  </div>
                  <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-[#E4E0D8]">
                    <span className="text-xs font-semibold text-[#556B2F]">
                      2016
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#1E201E] mt-1 mb-1">
                      Unit Leader
                    </h3>
                    <p className="text-sm text-[#6E726B] mb-3">
                      6th District Scout Jamboree, Bangladesh Scouts ·
                      Patuakhali Govt Jubilee High School
                    </p>
                    <p className="text-sm text-[#4A4E48] leading-relaxed">
                      Served as Unit Leader representing the school at a
                      district-level scout jamboree; volunteer activities
                      developed lasting discipline, teamwork, and
                      community-service skills.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Footer */}
      <footer
        id="contact"
        className="bg-[#1E201E] text-[#FAF9F6] py-16 px-6 text-center"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-3">
            Let&apos;s Connect
          </h2>
          <p className="text-[#B8B5AD] text-sm sm:text-base mb-6">
            Feel free to reach out for collaboration, research, or professional
            opportunities.
          </p>
          <a
            href="mailto:contactwithnirjon@gmail.com"
            className="inline-block text-[#D6DFC8] hover:text-white font-medium text-lg underline underline-offset-4 decoration-[#556B2F] mb-6 transition-colors"
          >
            contactwithnirjon@gmail.com
          </a>

          <div className="mb-8">
            <a
              href="https://wa.me/qr/FEOXOVW4V3L4B1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#556B2F] hover:bg-[#667F3A] text-white text-sm font-medium transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="flex justify-center items-center space-x-6 mb-8">
            <a
              href="mailto:contactwithnirjon@gmail.com"
              className="text-[#B8B5AD] hover:text-white transition-colors"
              aria-label="Send email"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m22 7-10 6L2 7" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-ahad-01b71935b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B8B5AD] hover:text-white transition-colors"
              aria-label="Abdul Ahad on LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://github.com/nirjon3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B8B5AD] hover:text-white transition-colors"
              aria-label="Abdul Ahad on GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.111.82-.261.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.55 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@potatobikers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B8B5AD] hover:text-white transition-colors"
              aria-label="Abdul Ahad on YouTube"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
          <p className="text-xs text-[#8C8980]">
            &copy; 2026 Abdul Ahad. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
