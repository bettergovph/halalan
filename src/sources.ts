const projects = {
  dynasties: {
    name: 'Dynasties',
    url: 'https://dynasties.bettergov.ph/',
    description:
      'Look up local officials by place and election year. Confirm family ties separately, since unrelated people can share a surname.',
    descriptionFil:
      'Hanapin ang mga lokal na opisyal ayon sa lugar at taon ng halalan. Hindi sapat ang parehong apelyido para masabing magkamag-anak sila.',
  },
  batasWatch: {
    name: 'BatasWatch',
    url: 'https://bills.juris.ph/',
    description:
      'Search House and Senate bills by author or committee. Check the bill’s status and the role each lawmaker played.',
    descriptionFil:
      'Hanapin ang mga panukala sa Kamara at Senado ayon sa may-akda o komite. Suriin ang katayuan ng panukala at ang papel ng bawat mambabatas.',
  },
  juris: {
    name: 'Juris.ph',
    url: 'https://juris.ph/',
    description:
      'Search Supreme Court decisions and Republic Acts. Match the case or law number and date to the original document.',
    descriptionFil:
      'Maghanap ng mga desisyon ng Korte Suprema at mga batas ng Republika. Itugma ang numero at petsa sa orihinal na dokumento.',
  },
  saln: {
    name: 'SALN Tracker',
    url: 'https://saln.bettergov.ph/',
    description:
      'Compare declared assets and net worth by year. This volunteer archive has gaps, so check the linked sources.',
    descriptionFil:
      'Ihambing ang idineklarang ari-arian at net worth bawat taon. Hindi kumpleto ang talaan ng mga boluntaryo, kaya tingnan din ang mga sanggunian.',
  },
  audits: {
    name: 'Public Audits',
    url: 'https://audits.bettergov.ph/',
    description:
      'Find COA findings by agency or local government and year. Read the full report to see who was responsible and how the office responded.',
    descriptionFil:
      'Hanapin ang ulat ng COA ayon sa ahensiya o lokal na pamahalaan at taon. Basahin kung kanino nakatalaga ang tungkulin at paano tumugon ang tanggapan.',
  },
  budget: {
    name: 'Budget Portal',
    url: 'https://budget.bettergov.ph/gaa',
    description:
      'Look up how much Congress approved for a program. Compare the allocation with the agency’s actual spending for that year.',
    descriptionFil:
      'Alamin kung magkano ang inilaan ng Kongreso sa isang programa. Ihambing ito sa aktuwal na ginastos ng ahensiya noong taong iyon.',
  },
  procurement: {
    name: 'Transparency Portal · PhilGEPS',
    url: 'https://transparency.bettergov.ph/procurement',
    description:
      'Search contract awards by supplier or agency. Match the amount and award date to the original PhilGEPS notice.',
    descriptionFil:
      'Hanapin ang mga kontrata ayon sa tagapagtustos o ahensiya. Itugma ang halaga at petsa ng paggawad sa orihinal na abiso sa PhilGEPS.',
  },
  bisto: {
    name: 'Bisto Proyekto',
    url: 'https://bisto.ph/projects?view=table',
    description:
      'Find infrastructure projects by location and year. Compare the reported status with completion records and conditions on the ground.',
    descriptionFil:
      'Hanapin ang mga proyektong pang-imprastraktura ayon sa lugar at taon. Ihambing ang ulat ng pagkumpleto sa aktuwal na kalagayan sa lugar.',
  },
  salaries: {
    name: 'Salaries & Allowances',
    url: 'https://salaries.bettergov.ph/people',
    description:
      'Look up pay and allowances reported by COA for covered officials. An official may also have income from other sources.',
    descriptionFil:
      'Tingnan ang sahod at mga benepisyong iniulat ng COA para sa mga opisyal na sakop nito. Maaaring may iba pang pinagkukunan ng kita ang opisyal.',
  },
  betterLgu: {
    name: 'BetterLGU',
    url: 'https://lgu.bettergov.ph/budget',
    description:
      'Find budget portals for participating provinces, cities and municipalities. Compare local project allocations with the LGU’s own reports.',
    descriptionFil:
      'Hanapin ang mga talaan ng badyet ng mga kasaling lalawigan, lungsod at bayan. Ihambing ang laan sa bawat proyekto sa ulat ng lokal na pamahalaan.',
  },
  statistics: {
    name: 'Statistics Explorer',
    url: 'https://statistics.bettergov.ph/',
    description:
      'Compare Philippine Statistics Authority figures across years. Check whether the indicator and area match the candidate’s claim.',
    descriptionFil:
      'Ihambing ang mga bilang mula sa Philippine Statistics Authority sa iba’t ibang taon. Tingnan kung tugma ang sukatan at lugar sa pahayag ng kandidato.',
  },
  openData: {
    name: 'Open Data Portal',
    url: 'https://data.bettergov.ph/datasets',
    description:
      'Find downloadable datasets and trace them to the agency that published them. Check the coverage dates before comparing figures.',
    descriptionFil:
      'Maghanap ng datos na maaaring i-download at alamin kung aling ahensiya ang naglabas nito. Tingnan ang saklaw na panahon bago maghambing.',
  },
}

const records = {
  sec: {
    name: 'SEC Express',
    url: 'https://secexpress.ph/application-form',
    description:
      'Request a company’s General Information Sheet for a fee. Some ownership details may be restricted.',
    descriptionFil:
      'May bayad ang pagkuha ng General Information Sheet ng kumpanya. Maaaring may mga detalye ng pagmamay-ari na hindi bukas sa publiko.',
  },
  philgeps: {
    name: 'PhilGEPS award notices',
    url: 'https://notices.philgeps.gov.ph/GEPS/Tender/SplashOpportunitiesDetailedSearchUI.aspx?ClickFrom=RecentAward&menuIndex=3',
    description:
      'Search recent contract awards by keyword and date. Check the supplier, agency and amount.',
    descriptionFil:
      'Maghanap ng mga kontratang iginawad kamakailan gamit ang susing salita at petsa. Suriin ang supplier, ahensiya at halaga.',
  },
  comelec: {
    name: 'COMELEC',
    url: 'https://www.comelec.gov.ph/',
    description:
      'Choose the election year for candidate lists, Political Finance for filing guidance or Resource Center for case updates.',
    descriptionFil:
      'Piliin ang taon ng halalan para sa listahan ng mga kandidato, Political Finance para sa mga tuntunin sa pag-uulat o Resource Center para sa balita sa mga kaso.',
  },
  senate: {
    name: 'Senate of the Philippines',
    url: 'https://senate.gov.ph/',
    description:
      'Use Legislative Document Search to trace bills. Check session journals for attendance and recorded votes.',
    descriptionFil:
      'Hanapin ang mga panukalang batas sa Legislative Document Search. Tingnan sa tala ng sesyon kung sino ang dumalo at paano sila bumoto.',
  },
  house: {
    name: 'House of Representatives',
    url: 'https://www.congress.gov.ph/legislative-information/for-researchers',
    description:
      'Find House bills, committee reports and session journals for the Congress when the candidate served.',
    descriptionFil:
      'Hanapin ang mga panukalang batas, ulat ng komite at tala ng sesyon ng Kamara noong nanungkulan ang kandidato.',
  },
  coa: {
    name: 'COA annual audit reports',
    url: 'https://www.coa.gov.ph/reports/annual-audit-reports/',
    description:
      'Choose an agency or local government and year. Read audit findings alongside the agency’s response.',
    descriptionFil:
      'Pumili ng ahensiya o lokal na pamahalaan at taon. Basahin ang mga natuklasan ng COA at ang tugon ng sinuri nitong tanggapan.',
  },
  courts: {
    name: 'Sandiganbayan',
    url: 'https://sb.judiciary.gov.ph/decisions-resolutions/',
    description:
      'Open the relevant year and search for the case. Match names and case numbers across decisions and resolutions.',
    descriptionFil:
      'Piliin ang taon at hanapin ang kaso. Tiyaking tugma ang mga pangalan at numero ng kaso sa mga desisyon at resolusyon.',
  },
  supreme: {
    name: 'Supreme Court decisions',
    url: 'https://sc.judiciary.gov.ph/decisions/',
    description:
      'Search recent rulings by case title. Follow the E-Library link for older decisions and check the outcome of any appeal.',
    descriptionFil:
      'Hanapin ang mga bagong desisyon ayon sa pamagat ng kaso. Tingnan sa E-Library ang mga naunang desisyon at alamin ang resulta ng anumang apela.',
  },
  ombudsman: {
    name: 'Ombudsman FOI manual (PDF)',
    url: 'https://www.ombudsman.gov.ph/docs/FOI/OMB_FOI_Manual.pdf',
    description:
      'Check how to request records from the Ombudsman. Some case files are confidential and copies may cost extra.',
    descriptionFil:
      'Alamin kung paano humiling ng mga tala sa Ombudsman. May mga kumpidensiyal na dokumento at maaaring may bayad ang mga kopya.',
  },
  foi: {
    name: 'Freedom of Information',
    url: 'https://www.foi.gov.ph/requests/',
    description:
      'Search past requests and agency replies. Check the portal for current instructions on requesting records.',
    descriptionFil:
      'Hanapin ang mga naunang kahilingan at tugon ng mga ahensiya. Tingnan sa portal ang kasalukuyang paraan ng paghiling ng mga tala.',
  },
  dbm: {
    name: 'DBM budget documents',
    url: 'https://www.dbm.gov.ph/index.php/budget',
    description:
      'Compare the national budget for the year with the amounts agencies committed and paid out.',
    descriptionFil:
      'Ihambing ang pambansang badyet para sa taon sa mga obligasyon at aktuwal na bayad ng mga ahensiya.',
  },
  dilg: {
    name: 'DILG records on eFOI',
    url: 'https://www.foi.gov.ph/agencies/dilg/',
    description:
      'Look for replies about local officials and spending. Check the local government’s own disclosures for details.',
    descriptionFil:
      'Hanapin ang mga tugon tungkol sa mga lokal na opisyal at gastusin. Tingnan din ang mga ulat na inilabas ng lokal na pamahalaan.',
  },
}

export const sources = { ...projects, ...records }
export type SourceId = keyof typeof sources
export const projectIds = Object.keys(projects) as (keyof typeof projects)[]
export const recordIds = Object.keys(records) as (keyof typeof records)[]
