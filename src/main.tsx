import { StrictMode, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ChevronDown, Download, Globe2, Menu, X } from 'lucide-react'
import { Dialog, Poster } from './Poster'
import { Home, Topic, Resources } from './Guide'
import { getSections } from './content'
import { languages, ui, type Language } from './ui'
import './styles.css'

function initialLanguage(): Language {
  let language = new URLSearchParams(location.search).get('lang')
  try {
    language ??= localStorage.getItem('halalan-language')
  } catch {
    /* No storage. */
  }
  if (language === 'ceb') return 'bisaya'
  return language && Object.hasOwn(languages, language) ? (language as Language) : 'en'
}

function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const copy = ui[language]
  const { download, navigation } = copy
  const [poster, setPoster] = useState(false)
  const [menu, setMenu] = useState(false)
  const [route, setRoute] = useState(location.hash)
  const [query, setQuery] = useState('')
  const [page, item] = route.slice(1).split('/')
  const sections = getSections(language)
  const topic = sections.findIndex(section => section.id === page)
  const resource = page === 'verify' || page === 'sources'
  const active = resource ? page : 'guide'
  useEffect(() => {
    document.documentElement.lang = languages[language].code
    try {
      localStorage.setItem('halalan-language', language)
    } catch {
      /* The guide also works with browser storage turned off. */
    }
  }, [language])

  useEffect(() => {
    const navigate = () => {
      setRoute(location.hash)
      setMenu(false)
      setPoster(false)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useLayoutEffect(() => {
    const target =
      item && document.getElementById(page === 'sources' ? route.slice(1) : 'lesson-' + item)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
      if (route) document.querySelector('main')?.focus({ preventScroll: true })
    }
  }, [route, page, item])

  useEffect(() => {
    document.title =
      (sections[topic]?.title ?? navigation[active]) + ' · Halalan 2028 · BetterGov.ph'
  })

  function openPoster() {
    setMenu(false)
    setPoster(true)
  }

  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={e => {
          e.preventDefault()
          document.querySelector('main')?.focus()
          document.getElementById('content')?.scrollIntoView()
        }}
      >
        {copy.skip}
      </a>
      <header
        className="masthead"
        onKeyDown={event => {
          if (event.key === 'Escape') setMenu(false)
        }}
      >
        <div className="container topbar">
          <a href="https://halalan.bettergov.ph/" className="brand">
            <img src="/bettergov.webp" alt="BetterGov.ph" width="172" height="43" />
          </a>
          <a className="site-name" href="#guide" onClick={() => setQuery('')}>
            Halalan <span>2028</span>
          </a>
          <nav className={menu ? 'main-nav visible' : 'main-nav'} id="navigation">
            {Object.entries(navigation).map(([id, title]) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={active === id ? 'page' : undefined}
                onClick={() => {
                  setMenu(false)
                  if (id === 'guide') setQuery('')
                  if (route === '#' + id) window.scrollTo(0, 0)
                }}
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="bar-actions">
            <label className="language">
              <Globe2 size={18} />
              <span>{languages[language].short}</span>
              <ChevronDown size={14} />
              <select
                id="language"
                aria-label={copy.language}
                value={language}
                onChange={event => {
                  const next = event.target.value as Language
                  setLanguage(next)
                  const url = new URL(location.href)
                  url.searchParams.set('lang', next)
                  history.replaceState(null, '', url)
                }}
              >
                {Object.entries(languages).map(([id, { name, code }]) => (
                  <option lang={code} key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <button aria-label={download} className="button primary download" onClick={openPoster}>
              <Download /> <span>{download}</span>
            </button>
            <button
              className="square menu-toggle"
              aria-label={copy.menu}
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="content" tabIndex={-1} onClick={() => setMenu(false)}>
        {resource ? (
          <Resources language={language} page={page} />
        ) : topic >= 0 ? (
          <Topic language={language} index={topic} highlight={item} clear={() => setQuery('')} />
        ) : (
          <Home language={language} query={query} setQuery={setQuery} openPoster={openPoster} />
        )}
      </main>
      <footer className="footer">
        <div className="container">
          <a href="https://halalan.bettergov.ph/">
            <img src="/bettergov.webp" width="146" height="37" alt="BetterGov.ph" />
          </a>
          <p>{copy.disclaimer}</p>
          <a href="#verify">{navigation.verify}</a>
          <a href="#sources">{navigation.sources}</a>
        </div>
      </footer>
      {poster && (
        <Dialog title={download} closeLabel={copy.close} close={() => setPoster(false)}>
          <Poster language={language} />
        </Dialog>
      )}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
