import { sections } from './checklist'
import { filipino } from './filipino'
import { taglish } from './taglish'
import { bisaya } from './bisaya'
import { taglishLessons, taglishSources, taglishSteps } from './taglishResources'
import { bisayaLessons, bisayaSources, bisayaSteps } from './bisayaResources'
import { lessons } from './lessons'
import { sources, type SourceId } from './sources'
import type { Language } from './ui'

export function getLesson(id: string, language: Language) {
  if (language === 'bisaya') return bisayaLessons[id]
  if (language === 'taglish') return taglishLessons[id]
  const { question, why, example } = lessons[id]
  const i = language === 'en' ? 0 : 1
  return { question: question[i], why: why[i], example: example[i] }
}

export function getSourceDescription(id: SourceId, language: Language) {
  if (language === 'bisaya') return bisayaSources[id]
  if (language === 'taglish') return taglishSources[id]
  return language === 'fil' ? sources[id].descriptionFil : sources[id].description
}

function translate(copy: typeof filipino) {
  return sections.map(section => {
    const { title, intro, items } = copy[section.id]
    return {
      ...section,
      title,
      intro,
      items: section.items.map(item => {
        const [label, guidance] = items[item.id]
        return { ...item, label, guidance }
      }),
    }
  })
}
const guides = {
  en: sections,
  fil: translate(filipino),
  taglish: translate(taglish),
  bisaya: translate(bisaya),
}

export function getSections(language: Language) {
  return guides[language]
}

const steps = [
  [
    [
      'Identify the exact claim',
      'Write down what the candidate said, when they said it and which office they were talking about. Find the full speech, platform or interview so you can check what came before and after the quotation.',
    ],
    [
      'Match the person and the dates',
      'Look for a full name, office, district and term. A shared surname alone does not establish a family connection. Check which duties belonged to the office at that time.',
    ],
    [
      'Find the original record',
      'Look for the signed report, session journal, contract award or court decision. Save the document title, page number, date and link. A record missing from an online archive may still exist.',
    ],
    [
      'Check what changed',
      'Search for corrections, appeals, follow-up audits and the candidate’s response. A pending case or audit observation alone does not establish wrongdoing.',
    ],
    [
      'Compare the evidence fairly',
      'Use the same questions and time periods for each candidate. Separate a pledge from a completed project. If someone has never held office, look at their professional record and how they plan to deliver their promises.',
    ],
  ],
  [
    [
      'Alamin ang eksaktong pahayag',
      'Itala kung ano ang sinabi ng kandidato, kailan ito sinabi at aling tungkulin ang tinutukoy. Hanapin ang buong talumpati, plataporma o panayam para malaman ang konteksto.',
    ],
    [
      'Itugma ang tao at mga petsa',
      'Alamin ang buong pangalan, posisyon, distrito at termino. Hindi sapat ang magkaparehong apelyido para masabing magkamag-anak. Alamin kung ano ang saklaw ng tungkulin ng opisyal noon.',
    ],
    [
      'Hanapin ang orihinal na rekord',
      'Basahin ang nilagdaang ulat, tala ng sesyon, abiso ng paggawad ng kontrata o desisyon ng korte. Itabi ang pamagat, pahina, petsa at link. Maaaring may rekord kahit hindi ito makita online.',
    ],
    [
      'Alamin ang pinakabagong resulta',
      'Tingnan kung may pagwawasto, apela, kasunod na pagsusuri o tugon ang kandidato. Ang nakabinbing kaso o puna ng auditor ay hindi sapat na patunay ng pagkakasala.',
    ],
    [
      'Ihambing nang patas',
      'Gamitin ang parehong mga tanong at panahon para sa bawat kandidato. Ihiwalay ang pangako sa natapos na proyekto. Kung hindi pa siya nanungkulan, suriin ang karanasan niya sa trabaho at plano sa pagtupad ng mga pangako.',
    ],
  ],
]

export function getSteps(language: Language) {
  if (language === 'bisaya') return bisayaSteps
  return language === 'taglish' ? taglishSteps : steps[language === 'en' ? 0 : 1]
}
