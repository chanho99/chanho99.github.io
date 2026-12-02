import { useState } from 'react'
import Section from './Section'
import Reveal from './Reveal'
import PreviewModal from './PreviewModal'
import { GitHubIcon, ImageIcon } from './icons'
import { projects, type Project as ProjectItem } from '../data/projects'

export default function Project() {
  const [previewing, setPreviewing] = useState<ProjectItem | null>(null)

  return (
    <Section id="project" title="Project">
      <div className="cards">
        {projects.map((p, i) => (
          <Reveal key={p.title} className="card" delay={i * 120}>
            <div className="card-title">
              <h3>{p.title}</h3>
              {p.highlight && <span className="highlight">{p.highlight}</span>}
            </div>
            <p className="desc">{p.description}</p>
            <p className="meta">{p.period} · {p.team}</p>
            <h4>주요 기능</h4>
            <ul className="bullets">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {/* 혼자 만든 프로젝트는 "구현 내용", 팀 프로젝트는 "담당 역할" */}
            <h4>{p.team === '1명' ? '구현 내용' : '담당 역할'}</h4>
            <ul className="bullets">
              {p.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <ul className="chips">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="card-links">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  GitHub
                </a>
              )}
              {p.preview && (
                <button type="button" onClick={() => setPreviewing(p)}>
                  <ImageIcon />
                  Preview
                </button>
              )}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
            </div>
          </Reveal>
        ))}
      </div>

      {previewing?.preview && (
        <PreviewModal
          title={previewing.title}
          src={previewing.preview}
          onClose={() => setPreviewing(null)}
        />
      )}
    </Section>
  )
}
