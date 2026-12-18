import { useEffect, useRef, useState, type ReactNode } from 'react'
import { languages, ui, type Language } from './ui'
import { Download, X } from 'lucide-react'

export function Dialog({
  title,
  closeLabel,
  close,
  children,
}: {
  title: string
  closeLabel: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={e => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="dialog-content">
        <div className="dialog-top">
          <h2 id="dialog-title">{title}</h2>
          <button type="button" className="square" onClick={close} aria-label={closeLabel}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

const editions = ['en', 'taglish', 'bisaya'] as const
type Edition = (typeof editions)[number]

function posterEdition(language: Language): Edition {
  return language === 'fil' ? 'taglish' : language
}

function posterSuffix(edition: Edition) {
  return edition === 'en' ? '' : '-' + edition
}

export function posterPreview(language: Language) {
  return '/poster-preview' + posterSuffix(posterEdition(language)) + '.webp'
}

export function Poster({ language }: { language: Language }) {
  const copy = ui[language]
  const [edition, setEdition] = useState(() => posterEdition(language))
  const suffix = posterSuffix(edition)
  return (
    <div className="poster">
      <div className="poster-languages">
        {editions.map(id => (
          <button
            key={id}
            lang={languages[id].code}
            aria-pressed={edition === id}
            onClick={() => setEdition(id)}
          >
            {languages[id].name}
          </button>
        ))}
      </div>
      <img
        alt={copy.posterAlt + ' · ' + languages[edition].name}
        src={posterPreview(edition)}
        width="680"
        height="850"
      />
      <p>{copy.posterDescription}</p>
      <div className="actions">
        <a className="button primary" href={'/2028-candidate-checklist' + suffix + '.pdf'} download>
          <Download /> {copy.pdf}
        </a>
        <a
          className="button secondary"
          href={'/2028-candidate-checklist' + suffix + '.png'}
          download
        >
          <Download /> {copy.png}
        </a>
      </div>
    </div>
  )
}
