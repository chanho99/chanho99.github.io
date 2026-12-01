import Section from './Section'
import Reveal from './Reveal'
import TechLogo from './TechLogo'
import { CodeIcon, MonitorIcon, ServerIcon, WrenchIcon } from './icons'
import { techStack, type TechGroup } from '../data/techStack'

const icons: Record<TechGroup['icon'], typeof CodeIcon> = {
  code: CodeIcon,
  monitor: MonitorIcon,
  server: ServerIcon,
  wrench: WrenchIcon,
}

export default function TechStack() {
  return (
    <Section id="tech-stack" title="Tech Stack">
      <div className="bento bento-tech">
        {techStack.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.category} className="tile tech-tile" delay={i * 80}>
              <div className="tech-category">
                <span className="tile-icon">
                  <Icon />
                </span>
                <h3 className="tile-label">{group.category}</h3>
              </div>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>
                    <TechLogo name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
