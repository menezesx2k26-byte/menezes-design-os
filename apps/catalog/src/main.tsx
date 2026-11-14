import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { themes, themeNames } from "@menezes-design/tokens";
import { DesignButton, DesignPanel } from "@menezes-design/ui";
import { EditorialHero } from "@menezes-design/blocks";
import system from "./generated/system.json";
import "@menezes-design/tokens/themes.css";
import "@menezes-design/ui/styles.css";
import "@menezes-design/blocks/styles.css";
import "@menezes-design/motion/motion.css";
import "./portal.css";

type Screen = "overview" | "components" | "themes" | "intelligence" | "architecture";
const validScreens: Screen[] = ["overview","components","themes","intelligence","architecture"];
const initialScreen = (): Screen => {
  const value = window.location.hash.replace(/^#\/?/, "") as Screen;
  return validScreens.includes(value) ? value : "overview";
};
const menu: {key: Screen; label: string; small: string; icon: string}[] = [
  {key:"overview",label:"Visão geral",small:"Overview",icon:"◈"},
  {key:"components",label:"Componentes",small:"UI Library",icon:"▦"},
  {key:"themes",label:"Identidades",small:"Themes",icon:"◉"},
  {key:"intelligence",label:"Inteligência",small:"Sources",icon:"✧"},
  {key:"architecture",label:"Arquitetura",small:"Platform",icon:"⌘"}
];
const categories = [
  {id:"strategy",title:"Direção e pesquisa",subtitle:"Defina uma intenção antes de desenhar",mark:"01"},
  {id:"foundation",title:"Fundação de UI",subtitle:"Primitivos reutilizáveis e consistentes",mark:"02"},
  {id:"motion",title:"Movimento",subtitle:"Animações com propósito e acessíveis",mark:"03"},
  {id:"sections",title:"Seções e composição",subtitle:"Estrutura sem aparência genérica",mark:"04"},
  {id:"critique",title:"Revisão visual",subtitle:"Auditoria e refinamento",mark:"05"},
  {id:"accessibility",title:"Acessibilidade",subtitle:"Teclado, semântica e contraste",mark:"06"},
];
const routeNames: Record<string,string> = {
  strategy:"Direção visual",foundation:"Componentes",motion:"Movimento",
  sections:"Seções",critique:"Crítica",accessibility:"Acessibilidade"
};

function App() {
  const [view,setView] = useState<Screen>(initialScreen);
  const [theme,setTheme] = useState<string>("orbit");
  const [count,setCount] = useState(0);
  const [selectedIntent,setSelectedIntent] = useState<"primary"|"secondary"|"quiet">("primary");
  const [search,setSearch] = useState("");
  const [copied,setCopied] = useState(false);
  useEffect(()=>{
    const onHash = () => { setView(initialScreen()); window.scrollTo({top:0,behavior:"instant"}); };
    window.addEventListener("hashchange",onHash);
    return ()=>window.removeEventListener("hashchange",onHash);
  },[]);
  useEffect(()=>{
    const nav = document.querySelector<HTMLElement>(".mobile-navigation");
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if(nav && current && nav.clientWidth>0) {
      const left = Math.max(0,current.offsetLeft - nav.offsetLeft + current.offsetWidth/2 - nav.clientWidth/2);
      nav.scrollTo({left,behavior:"instant"});
    }
  },[view]);
  const go = (target:Screen) => {
    if(window.location.hash !== "#/"+target) window.location.hash="/"+target;
    else { setView(target); window.scrollTo({top:0,behavior:"instant"}); }
  };
  const filteredSources = system.sources.filter(source=>(source.name+" "+source.role).toLowerCase().includes(search.toLowerCase()));
  const copyImport = async () => {
    const sample = 'import { DesignButton, DesignPanel } from "@menezes-design/ui";';
    try {await navigator.clipboard.writeText(sample);setCopied(true);}catch{setCopied(false);}
  };
  return <main className="portal" data-design-theme={theme}>
    <a href="#content" className="skip-link" onClick={event=>{event.preventDefault();document.getElementById("content")?.focus();}}>Ir ao conteúdo</a>
    <div className="portal-grid">
      <aside className="sidebar">
        <div className="brand-box">
          <a className="brand" href="#/overview" aria-label="Menezes Design OS, início"><span className="brand-emblem" aria-hidden="true">✳</span><span>menezes<span className="brand-muted">/design-os</span></span></a>
          <span className="sidebar-eyebrow">DESIGN ENGINEERING SYSTEM</span>
        </div>
        <div className="sidebar-heading">WORKSPACE <span className="tiny-pill">v{system.version}</span></div>
        <nav className="sidebar-nav" aria-label="Navegação principal">
          {menu.map(item=><a href={"#/"+item.key} key={item.key} onClick={()=>go(item.key)} aria-current={view===item.key?"page":undefined} className={"sidebar-link "+(view===item.key?"is-active":"")}><span className="sidebar-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span><span className="sidebar-chevron" aria-hidden="true">›</span></a>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-panel">
            <span className="pulsing-dot" aria-hidden="true"/>
            <div><strong>Catálogo online</strong><small>Componentes conectados aos workspaces</small></div>
          </div>
          <p>Repositório, registry e Storybook permanecem privados.</p>
          <a className="text-link" href={system.repository} target="_blank" rel="noopener noreferrer">Abrir repositório privado <span aria-hidden="true">↗</span></a>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumbs"><span>MEN / DESIGN</span><span className="breadcrumb-slash">/</span><strong>{menu.find(x=>x.key===view)?.small}</strong></div>
          <div className="topbar-right"><span className="topbar-public"><span className="pulsing-dot"/>LIVE PREVIEW</span><span className="topbar-version">v{system.version}</span></div>
        </header>
        <nav className="mobile-navigation" aria-label="Navegação móvel">{menu.map(item=><a key={item.key} aria-current={view===item.key?"page":undefined} href={"#/"+item.key} onClick={()=>go(item.key)}>{item.label}</a>)}</nav>
        <div id="content" className="content" tabIndex={-1}>
          {view==="overview" && <div className="page-enter">
            <div className="eyebrow"><span className="eyebrow-mark"/> O SISTEMA POR TRÁS DAS INTERFACES</div>
            <div className="hero-section">
              <div className="hero-copy"><span className="hero-kicker">ONE SOURCE. MULTIPLE IDENTITIES.</span>
                <h1>Design que<br/><em>vira sistema.</em></h1>
                <p>Um espaço conectado ao monorepo: componentes reais, tokens compartilhados, referências de design e decisões verificáveis. Cada produto mantém a própria identidade.</p>
                <div className="hero-buttons"><DesignButton onClick={()=>go("components")}>Explorar componentes <span aria-hidden="true">↗</span></DesignButton><button className="ghost-button" onClick={()=>go("architecture")}>Conhecer a estrutura <span aria-hidden="true">→</span></button></div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="art-orbit art-orbit-a"/><div className="art-orbit art-orbit-b"/>
                <div className="art-blur"/><div className="art-card back"><span>FOUNDATION</span><i/><i/><i/></div>
                <div className="art-card front"><div className="art-top"><span>DESIGN KIT</span><strong>✳</strong></div><div className="art-figure"/><div className="art-bottom"><span>UI / UX</span><span>2026</span></div></div>
                <div className="art-dot art-dot-a"/><div className="art-dot art-dot-b"/>
              </div>
            </div>
            <div className="stats-bar"><div><strong>{system.workspaces.length.toString().padStart(2,"0")}</strong><span>WORKSPACES</span></div><div><strong>{system.themes.length.toString().padStart(2,"0")}</strong><span>IDENTIDADES</span></div><div><strong>{system.sources.length.toString().padStart(2,"0")}</strong><span>FONTES CURADAS</span></div><div><strong>{system.registry.length.toString().padStart(2,"0")}</strong><span>ITENS NO REGISTRY</span></div></div>
            <div className="section-heading"><div><span className="eyebrow muted-eyebrow">ECOSSISTEMA / 01</span><h2>Um fluxo, não oito ferramentas isoladas.</h2></div><button className="inline-link" onClick={()=>go("intelligence")}>Ver especialistas <span aria-hidden="true">↗</span></button></div>
            <div className="workflow-cards">
              <article className="workflow-card"><span>01 / ESTRATÉGIA</span><div className="flow-symbol">✦</div><h3>Definir</h3><p>Direção visual com UI/UX Pro Max, referências e identidade própria.</p></article>
              <article className="workflow-card"><span>02 / CONSTRUIR</span><div className="flow-symbol">▦</div><h3>Implementar</h3><p>Tokens, UI, blocos e movimento compartilhados entre projetos compatíveis.</p></article>
              <article className="workflow-card"><span>03 / VALIDAR</span><div className="flow-symbol">◎</div><h3>Verificar</h3><p>Crítica visual, testes de build, acessibilidade e desempenho sem alegações fictícias.</p></article>
            </div>
            <div className="bottom-banner"><div><span className="eyebrow muted-eyebrow">ARQUITETURA REUTILIZÁVEL</span><h2>Componentes compartilhados.<br/>Produtos independentes.</h2><p>O Design OS fornece uma base. As aplicações preservam seus próprios repositórios e deploys.</p></div><button onClick={()=>go("architecture")} className="banner-cta">Ver arquitetura <span aria-hidden="true">↗</span></button></div>
          </div>}
          {view==="components" && <div className="page-enter">
            <PageIntro tag="UI LIBRARY / WORKSPACE REAL" title={<>Componentes<br/><em>em funcionamento.</em></>} subtitle="Estes exemplos importam código dos pacotes do monorepo. Não são imagens ou mockups de bibliotecas externas."/>
            <div className="panel-row">
              <DesignPanel className="demo-panel"><div className="demo-head"><span>01 / DESIGN BUTTON</span><span>INTERATIVO</span></div><div className="demo-body"><span className="demo-eyebrow">Escolha uma variante</span><div className="variant-picker">{(["primary","secondary","quiet"] as const).map(intent=><button key={intent} aria-pressed={selectedIntent===intent} className={"variant "+(intent===selectedIntent?"picked":"")} onClick={()=>setSelectedIntent(intent)}>{intent}</button>)}</div><div className="demo-preview"><DesignButton intent={selectedIntent} onClick={()=>setCount(c=>c+1)}>Testar interação <span aria-hidden="true">↗</span></DesignButton><span className="click-label">Cliques: <strong>{count}</strong></span></div><button className="reset-action" onClick={()=>setCount(0)}>Reiniciar contador</button></div></DesignPanel>
              <DesignPanel className="demo-panel"><div className="demo-head"><span>02 / DESIGN PANEL</span><span>TOKENS SEMÂNTICOS</span></div><div className="nested-preview"><span className="panel-overline">CONTENT SURFACE</span><strong>Consistência, sem rigidez.</strong><p>Uma superfície que responde ao tema sem alterar o componente.</p><div className="nested-chips"><span>Surface</span><span>Border</span><span>Radius</span></div></div></DesignPanel>
            </div>
            <div className="section-heading"><div><span className="eyebrow muted-eyebrow">03 / BLOCKS</span><h2>Seções compostas.</h2></div></div>
            <div className="hero-demo"><EditorialHero headingLevel={2} eyebrow="EDITORIAL HERO / COMPONENTE REAL" title="Estrutura para criar algo único." description="O pacote de blocos importa o botão do pacote UI. O tema controla a identidade sem duplicar componentes." actionLabel="Testar ação" onAction={()=>setCount(c=>c+1)}/></div>
            <div className="code-panel"><div><span>EXEMPLO DE IMPORTAÇÃO</span><button onClick={copyImport}>{copied?"Copiado":"Copiar"} <span aria-hidden="true">⧉</span></button></div><pre><code>{'import { DesignButton, DesignPanel } from "@menezes-design/ui";'}</code></pre><p>O uso em outros repositórios exige distribuição versionada e autenticação. O registry de origem não foi aberto ao público.</p></div>
          </div>}
          {view==="themes" && <div className="page-enter">
            <PageIntro tag="TOKENS / DESIGN LANGUAGE" title={<>Uma base.<br/><em>Quatro identidades.</em></>} subtitle="Alterne o tema e veja os mesmos componentes herdarem uma linguagem visual diferente. Os valores vêm diretamente do pacote de tokens."/>
            <div className="theme-gallery">{system.themes.map(item=><button aria-pressed={theme===item.id} key={item.id} onClick={()=>setTheme(item.id)} className={"theme-gallery-card "+(theme===item.id?"chosen":"")}><span className="theme-card-top"><span>{item.id.toUpperCase()}</span><span>{theme===item.id?"SELECIONADO":"EXPLORAR"} ↗</span></span><span className="theme-art" style={{background:item.surface}}><i style={{background:item.accent}}/><i style={{background:item.glow}}/></span><strong>{item.label}</strong><span className="theme-colors"><i style={{background:item.surface}}/><i style={{background:item.accent}}/><i style={{background:item.glow}}/></span></button>)}</div>
            <div className="section-heading"><div><span className="eyebrow muted-eyebrow">LIVE TOKEN INSPECTOR</span><h2>Tokens que respondem.</h2></div></div>
            <div className="token-inspector">{["--ds-bg","--ds-panel","--ds-fg","--ds-muted","--ds-border","--ds-accent","--ds-on-accent","--ds-glow","--ds-focus"].map(value=><div className="token-item" key={value}><span className="token-color" style={{backgroundColor:"var("+value+")"}}/><code>{value}</code><span className="token-source">CSS variable</span></div>)}</div>
          </div>}
          {view==="intelligence" && <div className="page-enter">
            <PageIntro tag="DESIGN INTELLIGENCE / LINK-ONLY" title={<>Especialistas,<br/><em>sob demanda.</em></>} subtitle="Oito fontes externas de referência e componentes, organizadas no monorepo. Consultar não significa instalar nem copiar código de terceiros."/>
            <div className="source-toolbar"><span>{filteredSources.length} / {system.sources.length} FONTES</span><label><span className="sr-only">Buscar ferramenta</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar ferramenta ou especialidade…" /></label></div>
            <div className="source-grid">{filteredSources.map((item,index)=><a href={item.url} target="_blank" rel="noopener noreferrer" key={item.name} className="source-card"><span className="source-card-top"><span>{String(index+1).padStart(2,"0")} / SOURCE</span><span aria-hidden="true">↗</span></span><h3>{item.name}</h3><p>{item.role}</p><span className="source-license">{item.license}</span></a>)}</div>
            {filteredSources.length===0 && <p className="empty-state">Nenhuma fonte encontrada para esta busca.</p>}
            <div className="section-heading"><div><span className="eyebrow muted-eyebrow">ROTEAMENTO DE AGENTES</span><h2>Qual ferramenta para qual tarefa?</h2></div></div>
            <div className="route-grid">{categories.map(item=>{const r=system.routes.find(x=>x.need===item.id);return <article className="route-card" key={item.id}><span>{item.mark} / {routeNames[item.id]}</span><h3>{item.title}</h3><p>{item.subtitle}</p><div>{r?.specialists.map(s=><b key={s}>{s}</b>)}</div></article>})}</div>
          </div>}
          {view==="architecture" && <div className="page-enter">
            <PageIntro tag="PLATFORM / MONOREPO" title={<>Uma arquitetura<br/><em>que evolui.</em></>} subtitle="Workspaces reais do pnpm/Turborepo, fonte única de componentes e um deploy estático com rollback na VPS Hostinger existente."/>
            <div className="architecture-hero"><div><span>PACKAGE GRAPH</span><strong>6 workspaces.<br/>Uma fonte confiável.</strong><p>O portal é compilado a partir dos pacotes e metadados do monorepo. Os projetos consumidores continuam independentes.</p></div><div className="graph" aria-hidden="true"><span className="graph-center">DESIGN<br/>OS</span><span className="graph-point a">UI</span><span className="graph-point b">TOKENS</span><span className="graph-point c">BLOCKS</span><span className="graph-point d">MOTION</span><span className="graph-point e">DOCS</span></div></div>
            <div className="section-heading"><div><span className="eyebrow muted-eyebrow">SOURCES OF TRUTH</span><h2>Pacotes conectados.</h2></div></div>
            <div className="workspace-list">{system.workspaces.map((item,index)=><div className="workspace-item" key={item.id}><span>{String(index+1).padStart(2,"0")}</span><div><strong>{item.name}</strong><p>{item.description}</p></div><span className="workspace-kind">{item.id==="catalog"?"PUBLIC PREVIEW":item.id==="storybook"?"PRIVATE":"INTERNAL MODULE"}</span></div>)}</div>
            <div className="access-callout"><div><span>POLÍTICA DE ACESSO</span><h3>Publicar o catálogo não é publicar o código.</h3><p>Este domínio apresenta conteúdo seguro de visualização. O repositório GitHub, o registry de fontes e o Storybook não são servidos anonimamente. Não há autenticação ou console administrativo expostos.</p></div><span className="lock-symbol" aria-hidden="true">⌁</span></div>
            <div className="command-box"><span>COMANDOS DO MONOREPO</span><pre><code>pnpm install --frozen-lockfile{"\n"}pnpm check{"\n"}pnpm dev{"\n"}pnpm design:route --need strategy</code></pre></div>
          </div>}
        </div>
        <footer className="site-footer"><span>© 2026 MENEZES DESIGN OS</span><span>DESIGN ENGINEERING · BUILT FROM THE MONOREPO</span><span>PUBLIC CATALOG / PRIVATE SOURCE</span></footer>
      </div>
    </div>
  </main>;
}

function PageIntro({tag,title,subtitle}:{tag:string;title:React.ReactNode;subtitle:string}) {
 return <div className="page-intro"><div className="eyebrow"><span className="eyebrow-mark"/>{tag}</div><h1>{title}</h1><p>{subtitle}</p></div>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>);
