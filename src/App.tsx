import Header from './components/Header'
import Introduction from './components/Introduction'
import AboutMe from './components/AboutMe'
import TechStack from './components/TechStack'
import Project from './components/Project'
import BackToTop from './components/BackToTop'
import { useSpotlight } from './hooks/useSpotlight'

const year = new Date().getFullYear()

export default function App() {
  useSpotlight()

  return (
    <>
      <Header />
      <main>
        <Introduction />
        <AboutMe />
        <TechStack />
        <Project />
      </main>
      <footer className="footer">© {year} DDANO</footer>
      <BackToTop />
    </>
  )
}
