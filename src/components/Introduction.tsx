import Reveal from './Reveal'
import { profile } from '../data/profile'

export default function Introduction() {
  const lastLine = profile.tagline.length - 1

  return (
    <section id="introduction" className="hero">
      <Reveal>
        <p className="eyebrow">{profile.role}</p>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="hero-title">
          {profile.tagline.map((line, i) => (
            <span key={line} className={i === lastLine ? 'accent' : undefined}>
              {line}
            </span>
          ))}
        </h1>
      </Reveal>
      <Reveal delay={200} className="hero-intro">
        {profile.intro.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </Reveal>
      <Reveal delay={300} className="hero-actions">
        <a href="#portfolio" className="btn btn-primary">프로젝트 보기</a>
        <a href="#about-me" className="btn btn-ghost">About Me</a>
      </Reveal>
    </section>
  )
}
