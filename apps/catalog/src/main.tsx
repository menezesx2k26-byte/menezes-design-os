import React from "react";
import { createRoot } from "react-dom/client";
import { useState } from "react";
import { themes, themeNames, isTheme } from "@menezes-design/tokens";
import { DesignButton, DesignPanel } from "@menezes-design/ui";
import { EditorialHero } from "@menezes-design/blocks";
import "@menezes-design/tokens/themes.css";
import "@menezes-design/ui/styles.css";
import "@menezes-design/blocks/styles.css";
import "@menezes-design/motion/motion.css";
import "./site.css";

function App() {
  const [theme, setTheme] = useState("orbit");
  const [count, setCount] = useState(0);
  return <main data-design-theme={theme} className="site-shell">
    <div className="site-wrap">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Menezes Design OS - início"><span className="brand-icon" aria-hidden="true">✳</span><span>menezes<span className="brand-light">/design-os</span></span></a>
        <span className="status"><span className="status-dot" aria-hidden="true"/> PRIVATE WORKSPACE • V0.1</span>
      </header>
      <nav aria-label="Trocar identidade visual" className="themes">
        <div className="themes-lead"><span className="micro-heading">SISTEMAS VISUAIS</span><p>Uma base. Identidades distintas.</p></div>
        <div className="theme-options">{themeNames.map(name => <button key={name} type="button" aria-pressed={theme === name} onClick={() => { if (isTheme(name)) setTheme(name); }} className={"theme-option" + (theme === name ? " active" : "")}><span className="theme-swatch" style={{ backgroundColor: themes[name as keyof typeof themes].accent }} aria-hidden="true" />{themes[name as keyof typeof themes].label}</button>)}</div>
      </nav>
      <div id="inicio"><EditorialHero eyebrow="DESIGN ENGINEERING SYSTEM • 2026" title="Interfaces com identidade própria." description="Tokens, componentes, movimento e inteligência de design organizados para agentes e produtos diferentes — sem perder personalidade, desempenho ou acessibilidade." onAction={() => document.getElementById("componentes")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} actionLabel="Ver componentes" /></div>
      <section id="componentes" className="components-section" aria-label="Demonstração de componentes">
        <div className="section-head"><div><span className="micro-heading">BUILDING BLOCKS / 001</span><h2>Peças que se adaptam.</h2></div><p>Primitivos próprios, sem copiar bibliotecas de terceiros.</p></div>
        <div className="card-grid">
          <DesignPanel className="showcase-card"><span className="card-index">01 — UI</span><div className="card-graphic"><span className="graphic-orb" aria-hidden="true"/></div><h3>Componentes reais</h3><p>Botões semânticos, estados de foco e feedback verificável.</p><div className="card-actions"><DesignButton onClick={() => setCount(n => n + 1)}>Testar ação {count ? "(" + count + ")" : ""}</DesignButton><DesignButton intent="secondary" onClick={() => setCount(0)}>Limpar</DesignButton></div></DesignPanel>
          <DesignPanel className="showcase-card"><span className="card-index">02 — TOKENS</span><div className="palette-row">{["--ds-bg","--ds-panel","--ds-elevated","--ds-glow","--ds-accent"].map(v => <span key={v} title={v} style={{backgroundColor:"var("+v+")"}}/>)}</div><h3>Quatro linguagens</h3><p>Identidades Orbit, Atelier, Civic e Ritual usando variáveis semânticas.</p><span className="card-foot">Troque o tema acima para comparar</span></DesignPanel>
          <DesignPanel className="showcase-card"><span className="card-index">03 — QUALITY</span><div className="quality-metric"><span>UX</span><span className="metric-bars" aria-hidden="true"><i/><i/><i/><i/></span></div><h3>Qualidade é gate</h3><p>Contraste, teclado, movimento reduzido, build e regressão visual.</p><span className="card-foot">Sem declarar certificação automática</span></DesignPanel>
        </div>
      </section>
      <footer><span>MENEZES DESIGN OS</span><span>Arte e engenharia, com evidência.</span></footer>
    </div>
  </main>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);

