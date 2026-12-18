import type { SourceId } from './sources'

export const taglishLessons: Record<string, { question: string; why: string; example: string }> = {
  financial: {
    question: 'Sino ang mga donor sa kampanya, at ano ang ambag nila?',
    why: 'Puwedeng makaapekto ang desisyon ng kandidato sa isang donor o sa negosyo ng pamilya niya. Kapag alam mo ang mga koneksyong ito, puwede mong itanong kung paano niya haharapin ang isang conflict of interest.',
    example:
      'Sabi ng isang kandidato, “Ako ang sumagot sa lahat ng gastos sa nakaraan kong kampanya.” Tingnan sa campaign finance report para sa eleksyong iyon kung may nagbigay ng libreng gamit o serbisyo. Kung may supporter na nagpahiram ng tatlong van nang libre, ambag din iyon kahit walang cash na ibinigay.',
  },
  independence: {
    question: 'Sino sa pamilya o partido ang puwedeng makaimpluwensya sa desisyon ng kandidato?',
    why: 'Kapag magkakamag-anak ang ilang opisyal sa isang bayan, minsan kailangan nilang suriin ang trabaho ng isa’t isa. Sa voting records, makikita kung kailan sila pareho o magkaiba ng boto.',
    example:
      'May post na nagsasabing kamag-anak ng mayor ang tatlong konsehal sa bayan. Tingnan ang election results para sa parehong termino at hanapin sa mga official profile kung paano sila magkamag-anak. Kahit pare-pareho ang apelyido nila, kailangan pa rin ng ebidensya ng relasyon.',
  },
  integrity: {
    question: 'Ano ang findings ng imbestigasyon, at ano ang sagot ng kandidato?',
    why: 'Baka may bagong desisyon o correction na hindi mo makikita sa lumang headline. Hanapin ang latest update sa kaso para malaman kung aling mga pahayag ang may ebidensya.',
    example:
      'Ayon sa isang post, nagnakaw daw ang mayor ng ₱2 milyon batay sa audit ng lungsod. Basahin ang audit findings, ang sagot ng lungsod at anumang follow-up report. Kung kulang na resibo lang ang binanggit ng mga auditor, hindi iyon sapat para sabihing may nagnakaw o tukuyin kung sino ang responsable.',
  },
  performance: {
    question: 'Ano ang nagbago para sa mga residente noong term ng kandidato?',
    why: 'Kahit on time natapos ang proyekto, puwedeng kulang pa rin ang serbisyo. Alamin kung sino ang nakagamit nito at kung ano ang ginawa ng opisina ng kandidato para gumana ito.',
    example:
      'Sabi ng isang gobernador, “Nagbukas kami ng sampung clinic noong nakaraang taon.” Ihambing ang opening date ng bawat clinic sa schedule ng staff at sa bilang ng mga pasyente kada buwan. May litrato ng ribbon-cutting, pero kailan talaga sila nagsimulang tumanggap ng pasyente?',
  },
  openness: {
    question: 'Masusundan mo ba ang proyekto mula sa budget hanggang sa final payment?',
    why: 'Puwede mong tingnan ang public records kasama ng mga kapitbahay mo. Gamit ang mga petsa, halaga at project number, makikita ninyo kung ano ang nagbago sa plano at maitatanong kung bakit.',
    example:
      'Sabi ng isang mayor, “Makikita online ang bawat pisong ginastos namin sa road repairs.” Pumili ng isang kalye at hanapin ang kontrata, anumang pagbabago rito at ang record ng huling bayad. Kung ₱5 milyon ang budget, magkano ang talagang ibinayad ng munisipyo?',
  },
  campaign: {
    question: 'Tugma ba ang campaign messages sa mismong sinabi at ginawa ng kandidato?',
    why: 'Kahit ilang salita lang ang tinanggal sa video, puwedeng mag-iba ang kahulugan ng pangako. Panoorin ang original video para malaman ang buong alok ng kandidato at kung may itinama siya.',
    example:
      'Sa isang campaign video, may pangakong “libreng sakay para sa lahat ng estudyante.” Panoorin ang buong debate at ihambing ang sinabi sa nakasulat na platform. Kung dalawang ruta lang ng bus ang sakop tuwing may pasok, kailangan pa ring mag-budget ng pamasahe ang mga estudyante sa ibang ruta.',
  },
  commitments: {
    question: 'Paano mo malalaman kung tinupad ng kandidato ang campaign promises niya?',
    why: 'Kapag may deadline ang pangako sa publiko, alam ng mga residente kung kailan sila puwedeng sabay-sabay na mag-follow up. Kung malinaw sa simula kung ano ang dapat ilabas na report, mas madaling makita kung may delay at humingi ng paliwanag.',
    example:
      'Nangako ang isang kandidato na magbibigay ng update sa bawat campaign promise tuwing Disyembre. Itanong kung saan ilalabas ang report at kung kasama ang mga target na hindi naabot. Pagdating ng Disyembre, ihambing ang report sa original na platform para makita kung may mga pangakong hindi nabanggit.',
  },
}

export const taglishSources: Record<SourceId, string> = {
  dynasties:
    'Hanapin ang local officials ayon sa lugar at election year. I-check din ang family ties sa ibang sources. Puwedeng magkapareho ang apelyido kahit hindi magkamag-anak.',
  batasWatch:
    'Mag-search ng House at Senate bills ayon sa author o committee. I-check ang status ng bill at kung ano mismo ang naging role ng bawat mambabatas.',
  juris:
    'Mag-search ng Supreme Court decisions at Republic Acts. Itugma ang case number o numero ng batas at ang petsa sa original na dokumento.',
  saln: 'Ihambing ang idineklarang assets at net worth kada taon. May kulang pa sa archive ng mga volunteer, kaya tingnan din ang mga link sa original na sources.',
  audits:
    'Hanapin ang COA findings ayon sa ahensya o LGU at taon. Basahin ang buong report para malaman kung kaninong trabaho iyon at paano sumagot ang opisina.',
  budget:
    'Tingnan kung magkano ang inaprubahan ng Kongreso para sa programa. Ihambing ito sa actual na gastos ng ahensya sa parehong taon.',
  procurement:
    'Hanapin ang mga kontrata ayon sa supplier o ahensya. I-check ang halaga at award date sa original na PhilGEPS notice.',
  bisto:
    'Hanapin ang infrastructure projects ayon sa lugar at taon. Ihambing ang reported status sa completion records at sa aktuwal na makikita sa lugar.',
  salaries:
    'Tingnan ang sahod at allowances sa COA records ng mga sakop na opisyal. Puwede rin silang may ibang source of income.',
  betterLgu:
    'Hanapin ang budget portal ng mga kasaling probinsya, lungsod at bayan. Ikumpara ang budget ng proyekto sa mga report ng LGU.',
  statistics:
    'Ikumpara ang data ng Philippine Statistics Authority kada taon. Tugma ba ang sukatan at lugar sa claim ng kandidato?',
  openData:
    'Maghanap ng downloadable datasets at tingnan kung aling ahensya ang naglabas ng mga ito. I-check ang sakop na panahon bago magkumpara.',
  sec: 'May bayad ang pag-request ng General Information Sheet ng kumpanya. Posibleng limitado ang access sa ilang detalye ng pagmamay-ari.',
  philgeps:
    'Gumamit ng keyword at petsa para mahanap ang mga bagong contract award. Tingnan kung sino ang supplier, aling ahensya ang nagbigay ng kontrata at magkano ang halaga.',
  comelec:
    'Piliin ang election year para sa listahan ng mga kandidato, Political Finance para sa gabay sa pag-file o Resource Center para sa updates sa mga kaso.',
  senate:
    'Hanapin ang mga panukalang batas sa Legislative Document Search. Tingnan sa session journals kung sino ang dumalo at paano sila bumoto.',
  house:
    'Hanapin ang House bills, committee reports at session journals ng Kongreso noong term ng kandidato.',
  coa: 'Piliin ang ahensya o local government at ang taon. Basahin ang audit findings kasama ng sagot ng opisinang sinuri.',
  courts:
    'Piliin ang taon at hanapin ang kaso. Tingnan kung tugma ang mga pangalan at case number sa bawat desisyon at resolusyon.',
  supreme:
    'Gamitin ang case title para mahanap ang mga bagong desisyon. Tingnan sa E-Library ang mga naunang desisyon at alamin ang resulta kung may apela.',
  ombudsman:
    'Alamin kung paano mag-request ng records sa Ombudsman. May mga confidential na case file at posibleng may bayad ang mga kopya.',
  foi: 'Hanapin ang mga dating request at sagot ng mga ahensya. Tingnan sa portal ang pinakabagong instructions sa pag-request ng records.',
  dbm: 'Tingnan ang national budget para sa taong iyon. Magkano ang obligasyong bayaran ng bawat ahensya, at magkano na ang aktuwal na binayaran?',
  dilg: 'Hanapin ang mga sagot tungkol sa local officials at mga gastusin. Tingnan din ang mga report na inilabas mismo ng lokal na pamahalaan.',
}

export const taglishSteps: [string, string][] = [
  [
    'Linawin ang eksaktong claim',
    'Isulat kung ano ang sinabi ng kandidato, kailan niya sinabi at anong posisyon ang tinutukoy niya. Hanapin ang buong speech, platform o interview para makita ang konteksto bago at pagkatapos ng pahayag.',
  ],
  [
    'I-check ang pangalan at mga petsa',
    'Hanapin ang buong pangalan, posisyon, distrito at term ng kandidato. Hindi sapat ang parehong apelyido para masabing magkamag-anak ang dalawang tao. Alamin din kung ano ang sakop ng trabaho ng opisyal noong panahong iyon.',
  ],
  [
    'Hanapin ang original na record',
    'Hanapin ang pirmadong report, session journal, notice of award ng kontrata o desisyon ng korte. I-save ang pamagat, page number, petsa at link. Puwedeng may record kahit wala ito sa online archive.',
  ],
  [
    'Tingnan ang mga update',
    'Alamin kung may correction, apela, follow-up audit o sagot ang kandidato. Hindi sapat ang pending na kaso o obserbasyon ng auditor para sabihing may ginawang mali ang kandidato.',
  ],
  [
    'Maging patas sa pagkumpara',
    'Gamitin ang parehong mga tanong at saklaw ng panahon para sa bawat kandidato. Ihiwalay ang pangako sa natapos na proyekto. Kung hindi pa siya nakahawak ng public office, tingnan ang work experience niya at ang plano niyang tuparin ang mga pangako sa kampanya.',
  ],
]
