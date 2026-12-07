import { useEffect, useState } from 'react';
import GitHubStarsProvider from './context/GitHubStarsProvider';
import { useTheme } from './hooks/useTheme';
import { useReveal } from './hooks/useReveal';
import { useScrollSpy } from './hooks/useScrollSpy';
import Header from './components/Header/Header';
import EmberCanvas from './components/Background/EmberCanvas';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import ProjectArchive from './components/Projects/ProjectArchive';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import WritingSection from './components/Writing/WritingSection';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import CommandPalette from './components/CommandPalette/CommandPalette';
import './App.css';

const SECTION_IDS = ['work', 'projects', 'experience', 'stack', 'writing', 'about'];

function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(SECTION_IDS);
  const [commandOpen, setCommandOpen] = useState(false);

  useReveal();

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <GitHubStarsProvider>
      <EmberCanvas theme={theme} />
      <div className="site">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          activeSection={activeSection}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main id="main" className="main" tabIndex={-1}>
          <Hero />
          <Projects />
          <ProjectArchive />
          <Experience />
          <Skills />
          <WritingSection />
          <About />
        </main>

        <Footer />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>
    </GitHubStarsProvider>
  );
}

export default App;
