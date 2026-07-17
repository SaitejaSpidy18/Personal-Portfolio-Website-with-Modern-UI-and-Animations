import { useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDocker,
  FaGitAlt,
  FaJava,
  FaPython,
  FaReact,
} from 'react-icons/fa'
import {
  SiApacheairflow,
  SiApachekafka,
  SiPostgresql,
  SiTailwindcss,
  SiSpringboot,
  SiJavascript,
} from 'react-icons/si'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const skills = [
  { name: 'Python', icon: FaPython },
  { name: 'Java', icon: FaJava },
  { name: 'React', icon: FaReact },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Apache Kafka', icon: SiApachekafka },
  { name: 'Apache Airflow', icon: SiApacheairflow },
  { name: 'Docker', icon: FaDocker },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'Git', icon: FaGitAlt },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
]

const projects = [
  {
    title: 'Real-Time Event Streaming Platform',
    description:
      'Built a streaming workflow using Kafka and Spring Boot for event-driven communication between services, with structured producers, consumers, and scalable service design.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Docker'],
    github: 'https://github.com/your-username/project-1',
    demo: '#',
  },
  {
    title: 'Airflow ETL Pipeline',
    description:
      'Designed an ETL workflow that ingests, validates, transforms, and loads data into PostgreSQL using Airflow DAGs, modular Python scripts, and SQL quality checks.',
    stack: ['Python', 'Airflow', 'PostgreSQL', 'SQL'],
    github: 'https://github.com/your-username/project-2',
    demo: '#',
  },
  {
    title: 'Containerized Data Platform',
    description:
      'Created a reproducible local development environment for data engineering projects using Docker Compose, database services, and automation-oriented tooling.',
    stack: ['Docker', 'PostgreSQL', 'PowerShell', 'Git'],
    github: 'https://github.com/your-username/project-3',
    demo: '#',
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, setRef] = useState(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={setRef}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState('dark')
  const { scrollY } = useScroll()
  const gridY = useTransform(scrollY, [0, 1000], [0, 180])
  const orbY = useTransform(scrollY, [0, 1000], [0, -120])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-slate-950"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="container-width section-padding flex h-16 items-center justify-between">
          <a href="#home" className="font-display text-lg font-bold tracking-wide text-white">
            Saiteja.dev
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="link-underline text-sm text-slate-300">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="rounded-full border border-white/15 px-3 py-2 text-xs text-slate-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              className="rounded-md border border-white/15 p-2 text-white md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <HiOutlineX size={22} /> : <HiOutlineMenu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="section-padding border-t border-white/10 bg-slate-950/95 py-4 md:hidden">
            <div className="container-width flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        <section id="home" className="section-padding relative overflow-hidden py-20 md:py-28">
          <motion.div
            style={{ y: gridY }}
            className="grid-bg absolute inset-0 opacity-30"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: orbY }}
            className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="container-width relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-sky-300">
                Data Engineer • Software Developer
              </p>

              <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                I build <span className="text-gradient">data systems</span> and developer workflows that are fast, reliable, and production-ready.
              </h1>

              <p className="mb-8 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                I’m Saiteja from Andhra Pradesh, focused on ETL pipelines, event-driven systems, Kafka,
                Airflow, Docker, and practical engineering that turns ideas into running software.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#projects"
                  className="rounded-full bg-sky-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  View My Work
                </a>

                <a
                  href="mailto:your-email@example.com"
                  className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-sky-400 hover:text-sky-300"
                >
                  Contact Me
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass card-hover rounded-3xl p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Available for opportunities
                  </span>
                  <span className="text-xs text-slate-400">2026 Portfolio</span>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Primary Focus</p>
                    <p className="mt-2 text-lg font-semibold text-white">Data pipelines and streaming systems</p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Core Stack</p>
                      <p className="mt-2 text-sm text-slate-200">Python, Java, SQL, React</p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Tooling</p>
                      <p className="mt-2 text-sm text-slate-200">Kafka, Airflow, Docker, Git</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section-padding py-16 md:py-24">
          <div className="container-width grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="glass rounded-3xl p-6 md:p-8">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-sky-400/15 text-3xl font-bold text-sky-300">
                  S
                </div>
                <h2 className="mb-4 text-3xl font-bold text-white">About Me</h2>
                <p className="text-slate-300">
                  I enjoy building backend-heavy applications that move and transform data reliably.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5">
                <p className="text-base leading-8 text-slate-300">
                  I am a developer focused on data engineering, automation, and modern software systems.
                  My work often involves ETL pipelines, SQL design, Kafka-based event processing, and
                  containerized local development.
                </p>

                <p className="text-base leading-8 text-slate-300">
                  I like solving practical engineering problems with clear architecture, structured code,
                  and reproducible workflows. I also use VS Code extensively and prefer building projects
                  step by step until they are production-ready.
                </p>

                <p className="text-base leading-8 text-slate-300">
                  Right now, I am strengthening my frontend skills so I can present my technical work
                  through polished user-facing products as well.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section-padding py-16 md:py-24">
          <div className="container-width">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <h2 className="mb-4 text-3xl font-bold text-white">Skills</h2>
                <p className="text-slate-300">
                  These are the technologies I use most often when building data platforms, backend
                  services, and developer tooling.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, index) => {
                const Icon = skill.icon

                return (
                  <Reveal key={skill.name} delay={index * 0.05}>
                    <div className="glass card-hover flex items-center gap-4 rounded-2xl p-5">
                      <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-300">
                        <Icon size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{skill.name}</p>
                        <p className="text-sm text-slate-400">Production-focused usage</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section-padding py-16 md:py-24">
          <div className="container-width">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <h2 className="mb-4 text-3xl font-bold text-white">Projects</h2>
                <p className="text-slate-300">
                  A few projects that reflect my interest in reliable systems, automation, and scalable
                  engineering workflows.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 0.08}>
                  <article className="glass card-hover flex h-full flex-col rounded-3xl p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-300">
                        Featured
                      </span>
                      <span className="text-xs text-slate-400">0{index + 1}</span>
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-white">{project.title}</h3>
                    <p className="mb-5 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>

                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                      >
                        GitHub
                      </a>

                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-400 hover:text-sky-300"
                      >
                        Live Demo
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding py-16 md:py-24">
          <div className="container-width">
            <Reveal>
              <div className="glass rounded-3xl p-8 md:p-10">
                <h2 className="mb-4 text-3xl font-bold text-white">Contact</h2>
                <p className="mb-8 max-w-2xl text-slate-300">
                  I’m interested in software engineering and data engineering opportunities where I can
                  build useful systems and keep learning through real projects.
                </p>

                <div className="grid gap-4 md:grid-cols-3">
                  <a
                    href="mailto:your-email@example.com"
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white transition hover:border-sky-400"
                  >
                    <FaEnvelope className="mb-3 text-sky-300" size={22} />
                    <p className="font-semibold">Email</p>
                    <p className="mt-1 text-sm text-slate-400">your-email@example.com</p>
                  </a>

                  <a
                    href="https://github.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white transition hover:border-sky-400"
                  >
                    <FaGithub className="mb-3 text-sky-300" size={22} />
                    <p className="font-semibold">GitHub</p>
                    <p className="mt-1 text-sm text-slate-400">github.com/your-username</p>
                  </a>

                  <a
                    href="https://linkedin.com/in/your-linkedin-id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white transition hover:border-sky-400"
                  >
                    <FaLinkedin className="mb-3 text-sky-300" size={22} />
                    <p className="font-semibold">LinkedIn</p>
                    <p className="mt-1 text-sm text-slate-400">linkedin.com/in/your-linkedin-id</p>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="section-padding border-t border-white/10 py-8">
        <div className="container-width flex flex-col gap-3 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Saiteja. Built with React, Vite, Tailwind, and Framer Motion.</p>
          <p>Designed and developed in VS Code.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
