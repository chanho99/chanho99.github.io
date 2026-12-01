import Header from './components/Header'
import Introduction from './components/Introduction'
import AboutMe from './components/AboutMe'
import TechStack from './components/TechStack'
import Portfolio from './components/Portfolio'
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
        <Portfolio />
      </main>
      <footer className="footer">© {year} DDANO</footer>
      <BackToTop />
    </>
  )
}
