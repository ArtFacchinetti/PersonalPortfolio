import { About } from './components/About'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { portfolio } from './data'

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-zinc-950 antialiased dark:bg-zinc-950 dark:text-zinc-50">
      <Nav owner={portfolio.owner} links={portfolio.navLinks} />
      <main>
        <Hero owner={portfolio.owner} links={portfolio.socialLinks} />
        <About
          body={portfolio.about}
          current={portfolio.current}
          skills={portfolio.skills}
        />
        <Projects projects={portfolio.projects} />
        <Contact owner={portfolio.owner} links={portfolio.socialLinks} />
      </main>
    </div>
  )
}

export default App
