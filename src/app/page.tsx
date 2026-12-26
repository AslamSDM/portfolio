import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { GithubGraph } from "@/components/github-graph";
import { ProjectTabs } from "@/components/project-tabs";
import { SideProjects } from "@/components/side-projects";
import resume from "@/data/resume.json";

// Side projects come from sidequest; rebuild the page hourly to pick up changes.
export const revalidate = 3600;

const { experiences, education, projects } = resume;
const skills: Record<string, string[]> = resume.skills;

const socialLinks = [
  { icon: Mail, label: "Email", href: "mailto:aslamprpd@gmail.com" },
  { icon: Github, label: "GitHub", href: "https://github.com/AslamSDM" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/mohammed-aslam-saidummadath" },
  { icon: Phone, label: "Phone", href: "tel:+91-8281794564" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <article className="notion-page fade-in">
        {/* Hero */}
        <section className="pt-20">
          <div className="flex items-start gap-5">
            <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 border border-border bg-muted">
              <Image
                src="/images/aslam.jpeg"
                alt="Mohammed Aslam S"
                fill
                className="object-cover"
                priority
                sizes="80px"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-[34px] leading-[1.15] font-bold tracking-tight text-foreground">
                Mohammed Aslam S
              </h1>
              <p className="text-base text-text-muted mt-1">{resume.headline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mt-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="notion-pill gap-1.5 text-sm hover:text-text-muted transition-colors"
              >
                <link.icon size={14} />
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium bg-foreground text-background rounded-md hover:opacity-80 transition-opacity"
            >
              View Portfolio →
            </Link>
            <a
              href="/Mohammed_Aslam_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-hover transition-colors"
            >
              Download CV
            </a>
          </div>
        </section>

        <hr className="notion-divider" />

        {/* About */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2.5">About</h2>
          <p className="text-[15px] leading-[1.7] text-foreground">
            {resume.about}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-3">Experience</h2>
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.company} className="notion-card">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{exp.role}</h3>
                    <p className="text-sm text-text-muted">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="text-xs text-text-muted shrink-0">{exp.duration}</span>
                </div>
                <ul className="space-y-1">
                  {exp.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="text-[14px] leading-[1.55] text-foreground flex items-start gap-2"
                    >
                      <span className="text-text-muted mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-8">
          <ProjectTabs
            projects={
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  {projects.map((project) => {
                    const card = (
                      <>
                        <h3 className="font-semibold text-foreground group-hover:text-text-muted transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm leading-[1.6] text-text-muted mt-1">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {project.tech.map((tech) => (
                            <span key={tech} className="notion-pill text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </>
                    );
                    return project.href ? (
                      <a
                        key={project.title}
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block notion-card group"
                      >
                        {card}
                      </a>
                    ) : (
                      <div key={project.title} className="notion-card">
                        {card}
                      </div>
                    );
                  })}
                </div>
                <Link href="/portfolio" className="notion-link text-sm inline-block mt-3">
                  View all →
                </Link>
              </>
            }
            sideProjects={<SideProjects />}
          />
        </section>

        {/* GitHub Contributions */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-3">GitHub</h2>
          <div className="notion-card">
            <GithubGraph
              account="AslamSDM"
              months={21}
              animation="cascade"
              animationSpeed={1.4}
              cellSize={10}
              cellGap={2}

              cellRadius={4}
              ambientEffect="twinkle"
              ambientIntensity={0.7}
            />
          </div>
        </section>

        {/* Education */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-3">Education</h2>
          <div className="notion-card">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5">
              <div>
                <h3 className="font-semibold text-foreground">{education.school}</h3>
                <p className="text-sm text-foreground">{education.degree}</p>
              </div>
              <span className="text-xs text-text-muted shrink-0">{education.location}</span>
            </div>
            <p className="text-xs text-text-muted mt-1.5">{education.detail}</p>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground mb-3">Skills</h2>
          <div className="space-y-3">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category}>
                <h3 className="text-xs font-medium text-text-muted mb-1.5 uppercase tracking-wide">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skillList.map((skill) => (
                    <span key={skill} className="notion-pill text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-foreground mb-2">Let&apos;s connect</h2>
          <p className="text-[15px] leading-[1.7] text-foreground">
            Open to new opportunities, collaborations, and interesting projects. Reach out via{" "}
            <a href="mailto:aslamprpd@gmail.com" className="notion-link">
              email
            </a>
            ,{" "}
            <a
              href="https://linkedin.com/in/mohammed-aslam-saidummadath"
              target="_blank"
              rel="noopener noreferrer"
              className="notion-link"
            >
              LinkedIn
            </a>
            , or{" "}
            <a
              href="https://github.com/AslamSDM"
              target="_blank"
              rel="noopener noreferrer"
              className="notion-link"
            >
              GitHub
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
