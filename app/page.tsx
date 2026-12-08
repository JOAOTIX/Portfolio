import type { Metadata } from "next";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowRight,
  FileText,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { PortfolioNav } from "@/components/PortafolioNav";
import {
  projects,
  skills,
  experience,
  education,
  certificates,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Lima, Perú • Full Stack & Cloud
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-balance">
                Joao Urteaga Sanchez
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-6">
                Full Stack Developer
              </p>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Especializado en crear arquitecturas robustas, escalables y
                seguras. Desarrollando soluciones empresariales con Java y
                Spring Boot para el backend y React (TypeScript) para el
                frontend.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/cv-joao-urteaga.pdf"
                download="CV - Joao Urteaga Sanchez.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <FileText className="w-4 h-4" />
                Descargar CV
              </a>
              <a
                href="https://github.com/JOAOTIX"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/joao-urteaga-sanchez-724740369"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:joao.software.dev@gmail.com"
                className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <PortfolioNav />

      <main className="max-w-6xl mx-auto px-6 py-16 space-y-24">
        {/* About Section */}
        <section id="about" className="space-y-12 scroll-mt-24">
          <div>
            <h2 className="text-3xl font-bold mb-6">Sobre Mí</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy un desarrollador Full Stack apasionado por construir
                sistemas escalables, seguros y eficientes. Con experiencia en
                Java (Spring Boot) para el backend y React (TypeScript) para el
                frontend, he participado en proyectos de diversa índole, desde
                aplicaciones empresariales hasta plataformas de e-commerce.
              </p>
              <p>
                Mi especialidad es la arquitectura de software: diseño patrones
                robustos, implemento seguridad enterprise y optimizo performance
                en sistemas de alta concurrencia. Creo que el buen código es
                aquel que es mantenible, testeable y escalable.
              </p>
              <p>
                Aunque mi fortaleza reside en el ecosistema Java, soy pragmático
                a la hora de elegir herramientas. Tengo la versatilidad para
                desarrollar integraciones con Node.js o colaborar en el frontend
                con React y Next.js cuando el proyecto lo requiere, manteniendo
                siempre una visión integral del producto.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">
                Filosofía de Desarrollo
              </h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>SOLID Principles:</strong> Código desacoplado y
                    fácil de mantener
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Clean Code:</strong> Legibilidad y mantenibilidad
                    como prioridad
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Security First:</strong> Seguridad integrada desde
                    el diseño
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Metodologías</h3>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Agile/Scrum:</strong> Sprints de 2 semanas con
                    retrospectivas
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>Code Review:</strong> Mejora continua del código en
                    equipo
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary">•</span>
                  <span>
                    <strong>DevOps:</strong> Infraestructura como código y
                    automatización
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-8 scroll-mt-24">
          <h2 className="text-3xl font-bold">Habilidades Técnicas</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-card border border-border rounded-lg p-6"
              >
                <h3 className="text-lg font-bold mb-4 text-primary">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-secondary text-foreground rounded text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="space-y-12 scroll-mt-24">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Experiencia */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <Briefcase className="w-7 h-7 text-primary" />
                Experiencia
              </h2>
              <div className="space-y-6">
                {experience.map((job, idx) => (
                  <div
                    key={idx}
                    className="border-l-2 border-primary pl-6 pb-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {job.period}
                    </span>
                    <h3 className="text-xl font-bold mt-1">{job.title}</h3>
                    <p className="text-primary font-medium mb-2">
                      {job.company}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Educación */}
            <div id="education" className="space-y-8 scroll-mt-24">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <GraduationCap className="w-7 h-7 text-primary" />
                Educación
              </h2>
              <div className="space-y-6">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="border-l-2 border-primary pl-6 pb-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {edu.period}
                    </span>
                    <h3 className="text-xl font-bold mt-1">{edu.title}</h3>
                    <p className="text-primary font-medium mb-2">
                      {edu.institution}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-8 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <h2 className="text-3xl font-bold">Proyectos Destacados</h2>
            <p className="text-sm text-muted-foreground">
              Explora la arquitectura y decisiones técnicas en cada caso de
              estudio
            </p>
          </div>

          <div className="grid gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className="bg-card border border-border rounded-lg p-6 md:p-8 hover:border-primary transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-2xl font-bold">
                      <Link
                        href={`/proyectos/${project.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Resumen de puntos clave */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="bg-secondary/30 rounded-md p-4 border border-border/50"
                      >
                        <h4 className="font-bold text-sm mb-1 text-foreground">
                          {highlight.title}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {highlight.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Stack tecnológico */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-secondary/60 rounded text-xs font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-border/60">
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Ver Caso de Estudio <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-md text-sm font-medium hover:border-primary transition-colors"
                  >
                    Ver Código <ExternalLink className="w-4 h-4" />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-md text-sm font-medium hover:bg-primary/10 transition-colors"
                    >
                      Ver Demo <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certificate Section */}
        <section id="certificate" className="space-y-8 scroll-mt-24">
          <h2 className="text-3xl font-bold">Certificados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-lg p-6 flex flex-col justify-between hover:border-primary/60 transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-secondary text-muted-foreground">
                      {cert.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">
                    {cert.company}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground rounded-md text-sm font-medium transition-colors w-full"
                >
                  Ver Certificado <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <p className="text-muted-foreground">
                © {new Date().getFullYear()} Joao Urteaga Sanchez. Full Stack
                Developer.
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://github.com/JOAOTIX"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/joao-urteaga-sanchez-724740369"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:joao.software.dev@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
