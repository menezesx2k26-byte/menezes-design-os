import { DesignButton } from "@menezes-design/ui";
export interface EditorialHeroProps { eyebrow: string; title: string; description: string; onAction?: () => void; actionLabel?: string; }
export function EditorialHero({ eyebrow, title, description, onAction, actionLabel = "Explorar sistema" }: EditorialHeroProps) {
  return <section className="ds-hero ds-enter" aria-labelledby="ds-hero-title">
    <span className="ds-hero-eyebrow">{eyebrow}</span>
    <h1 id="ds-hero-title">{title}</h1>
    <p>{description}</p>
    <div className="ds-hero-actions"><DesignButton onClick={onAction}>{actionLabel}<span aria-hidden="true">↗</span></DesignButton><span className="ds-hero-note">Design verificável, não decoração automática.</span></div>
  </section>;
}

