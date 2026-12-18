export const lessons: Record<
  string,
  { question: [string, string]; why: [string, string]; example: [string, string] }
> = {
  financial: {
    question: [
      'Who helped pay for the campaign, and what did they contribute?',
      'Sino ang tumulong sa gastos sa kampanya, at ano ang iniambag nila?',
    ],
    why: [
      'A candidate may have a say in decisions that affect a donor or a family business. Knowing about those ties helps you ask how the candidate would handle a conflict of interest.',
      'Maaaring makaapekto ang mga desisyon ng kandidato sa isang nagbigay ng donasyon o sa negosyo ng pamilya. Kapag alam mo ang mga ugnayang ito, puwede mong itanong kung paano niya haharapin ang salungatan ng interes.',
    ],
    example: [
      'A candidate says, “I paid for my entire last campaign.” Look for their campaign finance report for that election and check for donated goods and services. If a supporter lent the campaign three vans for free, that was help even if no cash changed hands.',
      'Sabi ng isang kandidato, “Ako lang ang gumastos sa huli kong kampanya.” Tingnan sa ulat ng mga ambag at gastos noong halalang iyon kung may nagbigay ng libreng gamit o serbisyo. Kung may tagasuportang nagpahiram ng tatlong van nang libre, ambag din iyon kahit walang ibinigay na pera.',
    ],
  },
  independence: {
    question: [
      'Which family and party ties could influence the candidate’s decisions?',
      'Sino sa pamilya o partido ang maaaring makaimpluwensya sa mga desisyon ng kandidato?',
    ],
    why: [
      'When relatives hold several seats in one town, they may have to scrutinise each other’s work. Their voting records can show where they agreed or challenged one another.',
      'Kapag maraming magkamag-anak ang nakaupo sa isang bayan, maaari silang maatasang suriin ang trabaho ng isa’t isa. Makikita sa tala ng mga boto kung kailan sila nagkasundo o nagkaiba ng paninindigan.',
    ],
    example: [
      'A post says the mayor’s family holds three seats on the municipal council. Check the election results for the same term and look for biographies confirming each relationship. Three matching surnames alone cannot tell you how many relatives serve together.',
      'Sabi sa isang post, tatlo sa mga konsehal ay kamag-anak ng alkalde. Tingnan ang resulta ng halalan para sa terminong iyon at basahin sa mga talambuhay kung paano sila magkamag-anak. Kahit pare-pareho ang apelyido nila, kailangan pa ring patunayan ang relasyon.',
    ],
  },
  integrity: {
    question: [
      'What did the investigation find, and how did the candidate respond?',
      'Ano ang natuklasan sa imbestigasyon, at paano tumugon ang kandidato?',
    ],
    why: [
      'An old headline can leave out a later decision or correction. Following a case to its latest update helps you judge which claims the evidence supports.',
      'Maaaring may sumunod na desisyon o pagwawasto sa nabasa mong lumang balita. Alamin ang pinakahuling nangyari sa kaso para makita kung aling mga pahayag ang may ebidensya.',
    ],
    example: [
      'A post claims a mayor stole ₱2 million, citing a city audit. Read the audit finding, the city’s reply and any follow-up report. If the auditors only flagged missing receipts, that finding alone cannot establish theft or who was responsible.',
      'Sabi sa isang post, nagnakaw ang alkalde ng ₱2 milyon batay sa audit ng lungsod. Basahin ang puna ng mga auditor, sagot ng lungsod at anumang sumunod na ulat. Kung kulang na mga resibo lang ang binanggit, hindi iyon sapat para sabihing may nagnakaw o tukuyin kung sino ang responsable.',
    ],
  },
  performance: {
    question: [
      'What changed for residents while the candidate was in office?',
      'Ano ang nagbago para sa mga residente noong nanungkulan ang kandidato?',
    ],
    why: [
      'A project can finish on time and still fall short of what people need. Look at who could use the service and what the candidate’s office did to make it work.',
      'Kahit natapos sa oras ang proyekto, maaaring kulang pa rin ang serbisyo. Alamin kung sino ang nakinabang at ano ang ginawa ng tanggapan ng kandidato para gumana ito.',
    ],
    example: [
      'A governor says, “We opened ten clinics last year.” Compare the opening dates with staff schedules and monthly patient counts at each site. A ribbon-cutting photo shows when the ceremony happened, but when did patients first receive care?',
      'Sabi ng isang gobernador, “Nagbukas kami ng sampung klinika noong nakaraang taon.” Ihambing ang mga petsa ng pagbubukas sa iskedyul ng mga kawani at buwanang bilang ng pasyente sa bawat klinika. May litrato ng inagurasyon, pero kailan talaga nagsimulang tumanggap ng pasyente?',
    ],
  },
  openness: {
    question: [
      'Can you trace a public project from budget to final payment?',
      'Masusundan mo ba ang isang proyekto mula sa badyet hanggang sa huling bayad?',
    ],
    why: [
      'Public records let neighbours check the same facts for themselves. Dates, amounts and project numbers help you see where plans changed and ask why.',
      'Kung bukas sa publiko ang mga tala, puwede rin itong suriin ng mga kapitbahay mo. Gamit ang mga petsa, halaga at numero ng proyekto, matutukoy ninyo kung ano ang nagbago sa plano at maitatanong kung bakit.',
    ],
    example: [
      'A mayor says, “Every peso we spent on road repairs is online.” Pick one street and look for its contract, any changes and the final payment record. A budget of ₱5 million tells you how much the town set aside, but how much did it actually pay?',
      'Sabi ng isang alkalde, “Makikita online ang bawat pisong ginastos namin sa pagkukumpuni ng mga kalsada.” Pumili ng isang kalye at hanapin ang kontrata, mga pagbabago rito at tala ng huling bayad. Kung ₱5 milyon ang inilaan sa badyet, magkano ang aktuwal na ibinayad ng bayan?',
    ],
  },
  campaign: {
    question: [
      'Do campaign messages match what the candidate actually said and did?',
      'Tugma ba ang mga mensahe sa kampanya sa sinabi at ginawa ng kandidato?',
    ],
    why: [
      'A few words cut from a video can change a promise. Checking the original helps you decide what the candidate offered and spot any corrections.',
      'Puwedeng magbago ang kahulugan ng pangako kapag may ilang salitang tinanggal sa video. Sa orihinal na rekording, maririnig mo ang buong alok ng kandidato at anumang paglilinaw.',
    ],
    example: [
      'A campaign clip promises “free rides for all students.” Watch the full debate and compare it with the written platform. If the offer covers only two bus routes on school days, students on other routes still need to budget for fares.',
      'Sa isang maikling video ng kampanya, may pangakong “libreng sakay para sa lahat ng estudyante.” Panoorin ang buong debate at ihambing ang sinabi sa nakasulat na plataporma. Kung dalawang ruta lang ng bus ang sakop tuwing may pasok, kailangan pa ring maglaan ng pamasahe ang mga estudyante sa ibang ruta.',
    ],
  },
  commitments: {
    question: [
      'How will you know if the candidate keeps a promise after election day?',
      'Paano mo malalaman kung tinupad ng kandidato ang pangako pagkatapos ng halalan?',
    ],
    why: [
      'A public promise with a deadline gives residents a reason to follow up together. Agreeing in advance on what to publish makes it easier to spot delays and ask for an explanation.',
      'Kapag may takdang petsa ang pangako sa publiko, alam ng mga residente kung kailan sila puwedeng maningil ng pangako. Kung malinaw sa simula kung ano ang iuulat, mas madaling makita ang pagkaantala at humingi ng paliwanag.',
    ],
    example: [
      'A candidate promises to report on every campaign pledge each December. Ask where the report will appear and whether it will list missed targets. In December, compare it with the original platform to see which promises the report left out.',
      'Nangako ang isang kandidato na mag-uulat tuwing Disyembre tungkol sa bawat pangako sa kampanya. Itanong kung saan ilalabas ang ulat at kung isasama ang mga layuning hindi naabot. Sa Disyembre, ihambing ito sa orihinal na plataporma para makita kung may mga pangakong hindi nabanggit.',
    ],
  },
}
