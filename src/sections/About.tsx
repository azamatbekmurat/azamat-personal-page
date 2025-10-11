import React from "react";
import { SectionTitle } from "../components/SectionTitle";
import { SUMMARY } from "../data/summary";
import { GITHUB, LINKEDIN } from "../data/site";
import { Github, Linkedin } from "lucide-react";

export function About() {
  const paragraphs = String(SUMMARY ?? "")
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle>About</SectionTitle>
        <div className="grid grid--2col-narrow">
          <div className="muted text">
            {paragraphs.map((p, i) => (
              <p key={i} className={i ? "mt" : undefined}>
                {p}
              </p>
            ))}
            <div className="badges mt">
              {[
                "React",
                "TypeScript",
                ".NET/C#",
                "Java",
                "Spring Boot",
                "Azure",
                "Azure DevOps",
                "CI/CD",
                "Relational DBs (SQL Server, PostgreSQL)",
                "NoSQL (Cosmos DB, MongoDB)",
                "RabbitMQ"
              ].map((t) => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card__header">
              <strong>Links</strong>
            </div>
            <div className="card__content links">
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                <Github size={46} /> GitHub
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                <Linkedin size={46} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
