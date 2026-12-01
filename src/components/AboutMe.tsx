import Section from './Section'
import Reveal from './Reveal'
import { CalendarIcon, GitHubIcon, GraduationCapIcon, MailIcon, MapPinIcon, UserIcon } from './icons'
import { aboutMe, type AboutItem } from '../data/profile'

const icons: Record<AboutItem['icon'], typeof UserIcon> = {
  user: UserIcon,
  calendar: CalendarIcon,
  location: MapPinIcon,
  school: GraduationCapIcon,
  mail: MailIcon,
  github: GitHubIcon,
}

export default function AboutMe() {
  return (
    <Section id="about-me" title="About Me">
      <div className="bento bento-about">
        {aboutMe.map((item, i) => {
          const Icon = icons[item.icon]
          const external = item.href?.startsWith('http')
          return (
            <Reveal key={item.label} className="tile about-tile" delay={i * 80}>
              <span className="tile-icon">
                <Icon />
              </span>
              <div>
                <p className="tile-label">{item.label}</p>
                <p className="tile-value">
                  {item.href ? (
                    <a href={item.href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
