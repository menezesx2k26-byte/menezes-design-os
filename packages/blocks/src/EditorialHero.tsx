import { DesignButton } from "@menezes-design/ui";
import { useId } from "react";
export interface EditorialHeroProps { eyebrow: string; title: string; description: string; onAction?: () => void; actionLabel?: string; headingLevel?: 1 | 2; }
export function EditorialHero({ eyebrow, title, description, onAction, actionLabel = "Explorar sistema", headingLevel = 1 }: EditorialHeroProps) {
  const headingId = useId();
  return <section className="ds-hero ds-enter" aria-labelledby={headingId}>
    <span className="ds-hero-eyebrow">{eyebrow}</span>
    {headingLevel === 1 ? <h1 id={headingId}>{title}</h1> : <h2 id={headingId}>{title}</h2>}
    <p>{description}</p>
    <div className="ds-hero-actions"><DesignButton onClick={onAction}>{actionLabel}<span aria-hidden="true">↗</span></DesignButton><span className="ds-hero-note">Design verificável, não decoração automática.</span></div>
  </section>;
}

