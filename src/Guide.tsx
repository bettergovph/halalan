import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Search } from 'lucide-react'
import { getSections, getSteps, getLesson, getSourceDescription } from './content'
import { ui, type Language } from './ui'
import { posterPreview } from './Poster'
import { projectIds, recordIds, sources, type SourceId } from './sources'

function Illustration({ index }: { index: number }) {
  const x = (index % 3) * 50
  const y = Math.floor(index / 3) * 50
  return (
    <div aria-hidden="true" className="spot" style={{ backgroundPosition: x + '% ' + y + '%' }} />
  )
}

function serial(index: number) {
  return String(index + 1).padStart(2, '0')
}

function searchText(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

const englishLabels = Object.fromEntries(
  getSections('en').flatMap(section => section.items.map(item => [item.id, item.label]))
)

function SourceDirectory({
  language,
  ids,
  featured = false,
}: {
  language: Language
  ids: SourceId[]
  featured?: boolean
}) {
  return (
    <div className={featured ? 'directory featured-tools' : 'directory'}>
      {ids.map(id => {
        const source = sources[id]
        return (
          <a className="card" key={id} href={source.url} target="_blank" rel="noreferrer">
            <h3>
              {source.name} <ArrowUpRight size={18} />
            </h3>
            <small>{new URL(source.url).hostname}</small>
            <p>{getSourceDescription(id, language)}</p>
          </a>
        )
      })}
    </div>
  )
}

type HomeProps = {
  language: Language
  query: string
  setQuery: (query: string) => void
  openPoster: () => void
}

export function Home({ language, query, setQuery, openPoster }: HomeProps) {
  const copy = ui[language]
  const sections = getSections(language)
  const term = searchText(query.trim())
  const results = term
    ? sections.flatMap(section =>
        section.items
          .filter(item => {
            const text = [
              section.title,
              item.label,
              englishLabels[item.id],
              item.guidance,
              ...item.sources.map(id => sources[id].name + ' ' + sources[id].url),
            ].join(' ')
            const searchable = searchText(text)
            return term.split(/\s+/).every(word => searchable.includes(word))
          })
          .map(item => ({ section, item }))
      )
    : []

  return (
    <>
      <div className="hero">
        <img className="hero-art" alt="" src="/ballot.webp" width="1536" height="1024" />
        <div className="container">
          <div className="hero-copy">
            <div className="overline">
              <span aria-hidden="true">★★★</span>
              {copy.overline}
            </div>
            <h1>
              {copy.firstLine} <br />
              {copy.secondLinePrefix}
              <span>{copy.emphasis}</span>
            </h1>
            <p>{copy.introduction}</p>
          </div>
        </div>
      </div>
      <div className="container overview">
        <div className="heading">
          <h2>{copy.whatToCheck}</h2>
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              aria-label={copy.search}
              placeholder={copy.search}
            />
          </label>
        </div>
        {term ? (
          <div className="results">
            <p role="status">
              {results.length} {copy.results(results.length)} “{query}”
              <button className="text-button" onClick={() => setQuery('')}>
                {copy.clear}
              </button>
            </p>
            {!results.length && <p>{copy.searchHint}</p>}
            {results.map(({ section, item }) => (
              <a className="result card" key={item.id} href={'#' + section.id + '/' + item.id}>
                <small>{section.title}</small>
                <h3>
                  {item.label} <ArrowRight size={19} />
                </h3>
                <p>{item.guidance}</p>
              </a>
            ))}
          </div>
        ) : (
          <div className="topics">
            {sections.map((section, index) => (
              <a key={section.id} className="card topic-card" href={'#' + section.id}>
                <div className="card-top">
                  <div>
                    <span className="ordinal">{serial(index)}</span>
                    <h3>{section.title}</h3>
                  </div>
                  <Illustration index={index} />
                </div>
                <p>{getLesson(section.id, language).question}</p>
                <div className="card-action">
                  {section.items.length} {copy.checks} <ArrowRight />
                </div>
              </a>
            ))}
            <div className="card feature">
              <div>
                <h3>{copy.posterTitle}</h3>
                <p>{copy.posterIntro}</p>
                <button type="button" className="button primary" onClick={openPoster}>
                  <Download />
                  {copy.getPoster}
                </button>
              </div>
              <img width="680" height="850" loading="lazy" src={posterPreview(language)} alt="" />
            </div>
          </div>
        )}
        {!term && (
          <section className="source-group">
            <div className="heading">
              <h2>{copy.tools}</h2>
              <a href="#sources">
                {copy.allSources}
                <ArrowRight size={18} />
              </a>
            </div>
            <SourceDirectory
              language={language}
              ids={['dynasties', 'batasWatch', 'juris']}
              featured
            />
          </section>
        )}
      </div>
    </>
  )
}

type TopicProps = { language: Language; index: number; highlight?: string; clear: () => void }

export function Topic({ language, index, highlight, clear }: TopicProps) {
  const copy = ui[language]
  const sections = getSections(language)
  const section = sections[index]
  const lesson = getLesson(section.id, language)
  const next = sections[index + 1]
  return (
    <div className="container reading">
      <a className="back" href="#guide" onClick={clear}>
        <ArrowLeft />
        {copy.allTopics}
      </a>
      <div className="article-grid">
        <article>
          <div className="article-head">
            <div>
              <span className="ordinal">
                {copy.topic} {serial(index)} / 07
              </span>
              <h1>{section.title}</h1>
              <p>{lesson.why}</p>
            </div>
            <Illustration index={index} />
          </div>
          <aside className="example">
            <h2>{copy.example}</h2>
            <p>{lesson.example}</p>
          </aside>
          <h2>{copy.whatToCheck}</h2>
          <p>{section.intro}</p>
          <ol className="lessons">
            {section.items.map((item, n) => (
              <li
                className={'lesson' + (highlight === item.id ? ' highlight' : '')}
                key={item.id}
                id={'lesson-' + item.id}
                tabIndex={-1}
              >
                <span className="lesson-number">{serial(n)}</span>
                <div>
                  <h3>
                    <a href={'#' + section.id + '/' + item.id}>{item.label}</a>
                  </h3>
                  <p>{item.guidance}</p>
                  {item.sources.length > 0 && (
                    <div className="links">
                      {item.sources.map(key => (
                        <a href={sources[key].url} key={key} target="_blank" rel="noreferrer">
                          {sources[key].name} <ArrowUpRight size={15} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <a className="next" href={next ? '#' + next.id : '#verify'}>
            {next ? copy.nextTopic : copy.keepReading}
            <strong>
              {next?.title ?? copy.verifyTitle} <ArrowRight />
            </strong>
          </a>
        </article>
        <nav className="sidebar card" aria-label={copy.topics}>
          <h2>{copy.inGuide}</h2>
          {sections.map((group, i) => (
            <a href={'#' + group.id} key={group.id} aria-current={i === index ? 'page' : undefined}>
              <span>{serial(i)}</span>
              {group.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}

export function Resources({ language, page }: { language: Language; page: 'verify' | 'sources' }) {
  const copy = ui[language]
  const verify = page === 'verify'
  return (
    <div className="container reading resources">
      <a className="back" href="#guide">
        <ArrowLeft />
        {copy.backToGuide}
      </a>
      <div className="article-head">
        <div>
          <h1>{verify ? copy.verifyTitle : copy.sourcesTitle}</h1>
          <p>{verify ? copy.verifyIntro : copy.sourcesIntro}</p>
          {!verify && (
            <a className="jump-records" href="#sources/records">
              <ArrowDown size={16} />
              {copy.jumpToRecords}
            </a>
          )}
        </div>
        <Illustration index={verify ? 7 : 8} />
      </div>
      {verify ? (
        <>
          <ol className="lessons">
            {getSteps(language).map(([title, copy], i) => (
              <li className="lesson" key={title}>
                <span className="lesson-number">{serial(i)}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
          <a className="button primary" href="#sources">
            {copy.exploreSources}
            <ArrowRight />
          </a>
        </>
      ) : (
        <>
          <section className="source-group">
            <div className="heading">
              <h2>{copy.tools}</h2>
              <a href="https://about.bettergov.ph/projects/" target="_blank" rel="noreferrer">
                {copy.allProjects}
                <ArrowUpRight size={18} />
              </a>
            </div>
            <SourceDirectory language={language} ids={projectIds} />
          </section>
          <section className="source-group" id="sources/records" tabIndex={-1}>
            <div className="heading">
              <h2>{copy.records}</h2>
            </div>
            <SourceDirectory language={language} ids={recordIds} />
          </section>
        </>
      )}
    </div>
  )
}
