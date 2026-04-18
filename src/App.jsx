import { useRef, useState } from 'react';
import './App.css';
import { FaAws, FaEnvelope, FaFileAlt, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import {
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGnubash,
  SiGrafana,
  SiKubernetes,
  SiLinux,
  SiMariadb,
  SiNginx,
  SiOllama,
  SiPrometheus,
  SiPython,
  SiTerraform,
  SiWordpress,
} from 'react-icons/si';

import Orb from './components/Orb';
import Dock from './components/Dock';
import LogoLoop from './components/LogoLoop';
import Particles from './components/Particles';
import TrueFocus from './components/TrueFocus';

import { projects } from './data/projects';
import { stackItems } from './data/stack';

function App() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);
  const projectDetailRef = useRef(null);
  const iconMap = {
    aws: FaAws,
    docker: SiDocker,
    kubernetes: SiKubernetes,
    terraform: SiTerraform,
    linux: SiLinux,
    'github-actions': SiGithubactions,
    fastapi: SiFastapi,
    python: SiPython,
    nginx: SiNginx,
    bash: SiGnubash,
    mariadb: SiMariadb,
    wordpress: SiWordpress,
    ollama: SiOllama,
    prometheus: SiPrometheus,
    grafana: SiGrafana,
  };

  const handleProjectSelect = (index) => {
    setSelectedProject(projects[index]);
    window.requestAnimationFrame(() => {
      projectDetailRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  return (
    <main className="site-shell">
      <section className="hero-section">
        <div className="hero-stage">
          <div className="hero-orb">
            <Orb
              hoverIntensity={2}
              rotateOnHover
              hue={0}
              forceHoverState={false}
              backgroundColor="#000000"
            />
          </div>

          <div className="hero-content">
            <h1>Buket Çoban</h1>
            <p>Associate DevOps / Cloud Engineer</p>

            <div className="hero-actions">
              <a className="hero-action hero-action--primary" href="#projects">
                View projects
              </a>
              <a className="hero-action" href="#contact">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-head">
          <span className="section-kicker">Selected Work</span>
          <h2>Highlighted Projects</h2>
        </div>

        <div className="projects-shell">
          <div className="projects-focus-panel">
            <span className="projects-focus-kicker">Choose a Project</span>
            <TrueFocus
              items={projects.map((project) => ({
                id: project.id,
                label: project.title,
              }))}
              manualMode
              blurAmount={3}
              borderColor="#5a34ff"
              glowColor="rgba(90, 52, 255, 0.35)"
              animationDuration={0.35}
              selectedIndex={projects.findIndex(
                (project) => project.id === selectedProject.id
              )}
              onSelect={handleProjectSelect}
            />
          </div>

          <div className="project-detail-wrap is-open" ref={projectDetailRef}>
            <article className="project-card">
              <div className="project-card-head">
                <span className="project-type">{selectedProject.type}</span>
                <span className="project-year">{selectedProject.year}</span>
              </div>

              <h3>{selectedProject.title}</h3>
              <p className="project-description">{selectedProject.description}</p>

              <div className="project-stack">
                {selectedProject.stack.slice(0, 4).map((item) => (
                  <span key={item} className="project-chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {selectedProject.live && (
                  <a href={selectedProject.live} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    className="project-link-repo"
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Repo
                  </a>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <div className="section-head">
          <span className="section-kicker">Core Tools</span>
          <h2>Tech Stack</h2>
        </div>

        <div className="stack-loop-shell">
          <LogoLoop
            logos={stackItems.map((item) => {
              const Icon = iconMap[item.id];
              return {
                node: Icon ? <Icon /> : <span>{item.title}</span>,
                title: item.title,
                href: item.href,
              };
            })}
            speed={80}
            direction="left"
            logoHeight={42}
            gap={40}
            hoverSpeed={18}
            scaleOnHover
            fadeOut
            fadeOutColor="#050505"
            ariaLabel="Tech stack"
            renderItem={(item) => (
              <a
                className="stack-logo-item"
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={item.title}
                title={item.title}
              >
                <span className="stack-logo-icon">{item.node}</span>
                <span className="stack-logo-tooltip">{item.title}</span>
              </a>
            )}
          />
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-head">
          <span className="section-kicker">Get in Touch</span>
          <h2>Contact</h2>
        </div>

        <div className="contact-dock-wrap">
          <div className="contact-particles" aria-hidden="true">
            <Particles
              particleColors={['#ffffff', '#bca7ff', '#7aa2ff']}
              particleCount={90}
              particleSpread={8}
              speed={0.06}
              particleBaseSize={74}
              alphaParticles
              disableRotation={false}
              pixelRatio={1}
            />
          </div>
          <Dock
            items={[
              {
                icon: <FaEnvelope size={20} />,
                label: 'Email',
                href: 'mailto:buuketcoban@gmail.com',
              },
              {
                icon: <FaLinkedinIn size={20} />,
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/buket-coban',
                external: true,
              },
              {
                icon: <FaGithub size={20} />,
                label: 'GitHub',
                href: 'https://github.com/buketcoban',
                external: true,
              },
              {
                icon: <FaFileAlt size={20} />,
                label: 'Resume',
                href: '/BuketCoban.pdf',
                external: true,
              },
            ]}
            panelHeight={68}
            baseItemSize={54}
            magnification={74}
            distance={150}
            dockHeight={140}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
