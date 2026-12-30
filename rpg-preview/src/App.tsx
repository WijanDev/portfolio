import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  contact,
  menuItems,
  portfolioStack,
  profile,
  projects,
  type SectionId,
} from './content'
import { playTone } from './audio'

const SECTION_IDS = new Set<string>(menuItems.map((item) => item.id))

function sectionFromHash(): SectionId | null {
  const raw = window.location.hash.replace(/^#\/?/, '')
  return SECTION_IDS.has(raw) ? (raw as SectionId) : null
}

export default function App() {
  const [section, setSection] = useState<SectionId | null>(() =>
    typeof window === 'undefined' ? null : sectionFromHash(),
  )
  const [cursor, setCursor] = useState(0)
  const [soundOn, setSoundOn] = useState(false)
  const menuRefs = useRef<(HTMLButtonElement | null)[]>([])

  const goTitle = useCallback(() => {
    setSection(null)
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname)
    }
  }, [])

  const openSection = useCallback(
    (id: SectionId) => {
      playTone('confirm', soundOn)
      setSection(id)
      window.location.hash = `/${id}`
    },
    [soundOn],
  )

  useEffect(() => {
    const onHash = () => setSection(sectionFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && section) {
        event.preventDefault()
        playTone('back', soundOn)
        goTitle()
        return
      }

      if (section) return

      const target = event.target
      if (target instanceof HTMLElement && target.closest('.sound')) {
        return
      }

      if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') {
        event.preventDefault()
        setCursor((value) => {
          const next = (value + 1) % menuItems.length
          playTone('move', soundOn)
          return next
        })
      } else if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') {
        event.preventDefault()
        setCursor((value) => {
          const next = (value - 1 + menuItems.length) % menuItems.length
          playTone('move', soundOn)
          return next
        })
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        openSection(menuItems[cursor].id)
      } else if (/^[1-5]$/.test(event.key)) {
        const item = menuItems[Number(event.key) - 1]
        if (item) {
          setCursor(Number(event.key) - 1)
          openSection(item.id)
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cursor, goTitle, openSection, section, soundOn])

  useEffect(() => {
    if (section) return
    menuRefs.current[cursor]?.focus()
  }, [cursor, menuRefs, section])

  const title = useMemo(
    () => menuItems.find((item) => item.id === section)?.label ?? 'Menú principal',
    [section],
  )

  return (
    <div className="shell">
      <div className="stars" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <header className="topbar">
        <p className="badge">Vista previa · no es el sitio en producción</p>
        <button
          type="button"
          className="sound"
          aria-pressed={soundOn}
          onClick={() => {
            const next = !soundOn
            setSoundOn(next)
            playTone('confirm', next)
          }}
        >
          {soundOn ? 'Sonido: sí' : 'Sonido: no'}
        </button>
      </header>

      {section ? (
        <SectionView id={section} title={title} onBack={goTitle} />
      ) : (
        <TitleScreen
          cursor={cursor}
          menuRefs={menuRefs}
          onHover={setCursor}
          onOpen={openSection}
        />
      )}
    </div>
  )
}

function TitleScreen({
  cursor,
  menuRefs,
  onHover,
  onOpen,
}: {
  cursor: number
  menuRefs: { current: (HTMLButtonElement | null)[] }
  onHover: (index: number) => void
  onOpen: (id: SectionId) => void
}) {
  return (
    <main className="title-screen">
      <p className="kicker">{profile.site}</p>
      <h1 className="game-title">{profile.name}</h1>
      <p className="subtitle">
        {profile.role} · {profile.statusEs}
      </p>

      <nav className="menu" aria-label="Menú principal">
        {menuItems.map((item, index) => {
          const selected = index === cursor
          return (
            <button
              key={item.id}
              ref={(node) => {
                menuRefs.current[index] = node
              }}
              type="button"
              className={selected ? 'menu-item selected' : 'menu-item'}
              aria-current={selected ? 'true' : undefined}
              onMouseEnter={() => onHover(index)}
              onFocus={() => onHover(index)}
              onClick={() => onOpen(item.id)}
            >
              <span className="cursor" aria-hidden="true">
                {selected ? '▶' : ''}
              </span>
              <span className="menu-copy">
                <span className="menu-label">{item.label}</span>
                <span className="menu-hint">{item.hint}</span>
              </span>
              <span className="menu-key">{index + 1}</span>
            </button>
          )
        })}
      </nav>

      <p className="help">
        Flechas o ratón para elegir · Enter o clic para abrir · 1–5 atajos
      </p>
    </main>
  )
}

function SectionView({
  id,
  title,
  onBack,
}: {
  id: SectionId
  title: string
  onBack: () => void
}) {
  return (
    <main className="panel">
      <div className="panel-head">
        <button type="button" className="back" onClick={onBack}>
          ← Menú
        </button>
        <h2>{title}</h2>
      </div>
      {id === 'presentacion' && <Presentacion />}
      {id === 'proyectos' && <Proyectos />}
      {id === 'blog' && <Blog />}
      {id === 'cv' && <Cv />}
      {id === 'contacto' && <Contacto />}
      <p className="help">Esc o el botón Menú vuelven a la pantalla de título.</p>
    </main>
  )
}

function Presentacion() {
  return (
    <article className="prose">
      <p className="lead">Hola, soy {profile.name}.</p>
      <dl className="stats">
        <div>
          <dt>Clase</dt>
          <dd>{profile.role}</dd>
        </div>
        <div>
          <dt>Estado</dt>
          <dd>{profile.statusEs}</dd>
        </div>
      </dl>
      <p>{profile.intro}</p>
      <p>{profile.welcome}</p>
    </article>
  )
}

function Proyectos() {
  return (
    <div className="cards">
      {projects.map((project) => (
        <article key={project.id} className="card">
          <p className="card-kicker">{project.kind}</p>
          <h3>{project.title}</h3>
          <p>{project.descriptionEs}</p>
          <p className="muted">{project.description}</p>
          <ul className="tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="card-links">
            <a href={project.github} target="_blank" rel="noreferrer">
              Código
            </a>
            <a href={project.live} target="_blank" rel="noreferrer">
              Demo
            </a>
          </div>
        </article>
      ))}
      <p className="muted">Más proyectos, próximamente. El portfolio actual solo publica Toolbox.</p>
    </div>
  )
}

function Blog() {
  return (
    <article className="prose">
      <p className="lead">Diario de viaje</p>
      <p>
        El repositorio del portfolio no tiene entradas de blog. Esta página queda lista para
        publicar notas más adelante, sin inventar artículos.
      </p>
    </article>
  )
}

function Cv() {
  return (
    <article className="prose">
      <p className="lead">{profile.name}</p>
      <dl className="stats">
        <div>
          <dt>Rol publicado</dt>
          <dd>{profile.role}</dd>
        </div>
        <div>
          <dt>Disponibilidad</dt>
          <dd>{profile.status}</dd>
        </div>
      </dl>
      <p>{profile.intro}</p>
      <h3>Stack del portfolio actual</h3>
      <ul className="tags">
        {portfolioStack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="muted">
        El repositorio no documenta empleadores, fechas ni títulos académicos. Esta ficha no
        los inventa.
      </p>
      <h3>Enlaces públicos</h3>
      <ul className="link-list">
        <li>
          <a href={contact.github.url} target="_blank" rel="noreferrer">
            {contact.github.text}
          </a>
        </li>
        <li>
          <a href={contact.linkedin.url} target="_blank" rel="noreferrer">
            {contact.linkedin.text}
          </a>
        </li>
      </ul>
    </article>
  )
}

function Contacto() {
  const [sent, setSent] = useState(false)

  return (
    <article className="prose">
      <p>
        Los canales publicados en el portfolio son GitHub y LinkedIn. El formulario de
        producción envía correo; esta vista previa no llama a ese servicio.
      </p>
      <ul className="link-list">
        <li>
          <a href={contact.github.url} target="_blank" rel="noreferrer">
            {contact.github.label}: {contact.github.text}
          </a>
        </li>
        <li>
          <a href={contact.linkedin.url} target="_blank" rel="noreferrer">
            {contact.linkedin.label}: {contact.linkedin.text}
          </a>
        </li>
      </ul>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <label>
          Nombre
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Mensaje
          <textarea name="message" rows={5} required />
        </label>
        <button type="submit">Registrar en la vista previa</button>
        {sent && (
          <p className="notice" role="status">
            Mensaje guardado solo en esta pantalla. Para contactar de verdad, usa GitHub o
            LinkedIn.
          </p>
        )}
      </form>
    </article>
  )
}
