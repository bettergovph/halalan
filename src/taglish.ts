export const taglish: Record<
  string,
  { title: string; intro: string; items: Record<string, [string, string]> }
> = {
  financial: {
    title: 'Transparency sa pera at negosyo',
    intro:
      'Alamin sa public records kung ano ang mga ari-arian at negosyo ng kandidato at saan galing ang pondo sa kampanya.',
    items: {
      'published-salns': [
        'Mga SALN na inilabas sa publiko',
        'Hanapin ang Statement of Assets, Liabilities and Net Worth (SALN) ng kandidato para sa bawat taon niya sa puwesto. Aling mga taon ang may available na kopya?',
      ],
      'net-worth': [
        'Pagbabago sa idineklarang net worth',
        'Ihambing ang assets at utang sa mga SALN sa iba’t ibang taon. Nagbago ba ang paraan ng pagtantiya sa halaga ng mga ari-arian? May paliwanag ba ang kandidato?',
      ],
      'business-interests': [
        'Mga negosyo at financial connections',
        'Sa bawat SALN, basahin ang section tungkol sa business interests at financial connections. Tingnan ang pangalan ng kumpanya, ang role ng kandidato at kung kailan nagsimula ang ugnayan nila.',
      ],
      'company-ownership': [
        'Mga shareholder at tunay na may kontrol',
        'Hanapin ang General Information Sheet (GIS) ng kumpanya sa SEC at ang beneficial ownership records kung available. Sino ang may hawak ng shares at sino talaga ang may kontrol sa kumpanya?',
      ],
      'linked-contracts': [
        'Mga kontrata ng kumpanyang konektado sa kandidato',
        'Gamitin ang registered name ng kumpanya sa paghahanap ng government contract awards. May koneksyon ba ang kandidato sa kumpanya noong makuha nito ang kontrata?',
      ],
      'potential-conflicts': [
        'Posibleng conflict of interest',
        'Alin sa mga desisyong kaya niyang impluwensyahan sa puwesto ang puwedeng makaapekto sa sarili niyang negosyo o investments? Tingnan kung kailan niya ito idineklara at kung umiwas siyang makilahok sa desisyon.',
      ],
      'major-donors': [
        'Malalaking donor sa kampanya',
        'Hanapin ang listahan ng donors na may petsa at halaga ng bawat ambag. Sa pagkumpara ng pinakamalalaking donasyon, isama ang iniulat na halaga ng mga produkto at serbisyong ibinigay nang libre.',
      ],
      'campaign-soce': [
        'Campaign contributions at gastos (SOCE)',
        'Para sa mga nakaraang eleksyon, hanapin ang inilabas na Statement of Contributions and Expenditures (SOCE). Tiyakin muna ang election year bago ikumpara ang mga ambag at gastos sa sinabi ng kampo ng kandidato.',
      ],
      'tax-disclosure': [
        'Kusang paglalabas ng patunay ng tax compliance',
        'Tingnan kung kusang naglabas ang kandidato ng patunay na tumupad siya sa mga obligasyon sa buwis. Alamin kung anong period ang sakop at huwag kopyahin ang TIN o iba pang private details.',
      ],
    },
  },
  independence: {
    title: 'Mga koneksyon at political independence',
    intro:
      'Kilalanin ang mga kaanak, kapartido at business partner ng kandidato. Hindi sapat ang parehong apelyido para masabing magkamag-anak ang dalawang tao.',
    items: {
      dynasty: [
        'Koneksyon sa political dynasty',
        'Kapag kumpirmado na ang pagkakamag-anak, tingnan sa election results kung sabay silang nanungkulan o nagpalitan sa puwesto. Aling mga posisyon ang hawak nila at kailan?',
      ],
      'elected-relatives': [
        'Mga kamag-anak na elected official',
        'Sa official profiles at election results, hanapin kung sino sa mga kamag-anak ang nahalal noon o ngayon. Tiyakin kung paano sila magkamag-anak at kung anong lugar o grupo ang kinatawan ng bawat isa.',
      ],
      'appointed-relatives': [
        'Mga kamag-anak na na-appoint sa gobyerno',
        'Hanapin sa appointment notices at agency directories ang mga kumpirmadong kamag-anak. Tingnan ang posisyon, kung sino ang nag-appoint at kung gaano katagal ang termino, kung nakasaad.',
      ],
      'party-switches': [
        'Paglipat ng political party',
        'Ikumpara ang partido ng kandidato sa bawat eleksyon sa mga announcement kung kailan siya sumali o umalis. Lumipat ba talaga siya ng partido o pansamantalang alyansa lang iyon?',
      ],
      endorsements: [
        'Mga endorsement at kaalyado',
        'Hanapin ang orihinal na announcement o buong recording ng endorsement. Sino ang nag-endorso kanino, kailan at para sa anong posisyon?',
      ],
      'political-business-ties': [
        'Business ties sa ibang pulitiko',
        'Tingnan sa company filings at financial disclosures kung may ibang pulitikong kasosyo ang kandidato o kasama sa board. Siguraduhing tugma ang mga pangalan, pagkakakilanlan at petsa.',
      ],
      'family-power': [
        'Mga puwestong hawak ng iisang pamilya',
        'Para sa bawat termino, tingnan kung aling mga posisyon ang hawak ng magkakamag-anak sa iisang lugar. Sa lahat ng available na puwesto, ilan ang sabay-sabay nilang hawak?',
      ],
    },
  },
  integrity: {
    title: 'Integridad at accountability',
    intro:
      'Alamin ang latest status ng bawat kaso. Hindi sapat ang reklamo, pending na kaso o audit observation para sabihing may sala ang isang tao.',
    items: {
      convictions: [
        'Hatol na guilty sa kasong kriminal',
        'Tiyaking ang kandidato nga ang tinutukoy sa court decision at tugma ang case number. Final na ba ang hatol o binago ito sa sumunod na desisyon?',
      ],
      'pending-cases': [
        'Pending na kasong kriminal o administratibo',
        'Tingnan ang case number, mga paratang at status sa pinakabagong record ng korte o ahensya na may petsa. Basahin din ang sagot ng kandidato at alamin kung na-dismiss na ang kaso.',
      ],
      'ombudsman-decisions': [
        'Mga ruling ng Ombudsman',
        'Kung may kopya ng order, basahin kung ano mismo ang desisyon ng Ombudsman tungkol sa kandidato. May motion for reconsideration o apela ba? Nabago ba ang desisyon?',
      ],
      'sandiganbayan-decisions': [
        'Mga ruling ng Sandiganbayan',
        'Basahin ang desisyon ng Sandiganbayan para malaman ang naging resulta para sa mismong kandidato. Gamitin ang case number para masundan kung may apela at ano ang kinalabasan nito.',
      ],
      'election-rulings': [
        'Mga desisyon sa election violations',
        'Hanapin ang ruling ng Commission on Elections (COMELEC) o ng korte. Anong eleksyon at aksyon ang sakop ng kaso? Tingnan ang desisyon at status ng anumang apela.',
      ],
      'audit-findings': [
        'Mga audit finding ng COA',
        'Basahin ang Commission on Audit (COA) reports para sa opisina at mga taon ng panunungkulan ng kandidato. Tingnan ang sagot ng management, mga follow-up at kung ang kandidato mismo ang tinukoy sa report.',
      ],
      'unresolved-conflicts': [
        'Mga conflict of interest na hindi pa nalulutas',
        'Balikan ang meeting minutes, disclosures at official decisions tungkol sa isyu. Ano ang paliwanag, ano ang ginawang pagwawasto at alin ang wala pang sagot?',
      ],
      'required-disclosures': [
        'Pagsunod sa required disclosures',
        'Alamin kung anong mga dokumento ang kailangang i-file para sa posisyon at taong iyon. Dahil may mga filing na wala online, hanapin ang resibong may petsa o official findings para makumpirma kung nakasunod ang kandidato.',
      ],
    },
  },
  performance: {
    title: 'Track record at kakayahan',
    intro:
      'Kung nanungkulan na ang kandidato, alamin ang responsibilities niya sa bawat posisyon at kung aling mga resulta ang kaya niyang impluwensyahan.',
    items: {
      attendance: [
        'Attendance at pakikilahok sa mga sesyon',
        'Ikumpara ang roll call sa buong session calendar. Sa minutes, tingnan kung ano ang naiambag ng kandidato at kung paano itinala ang official duties at excused absences.',
      ],
      votes: [
        'Voting record sa mga panukala',
        'Sa session journal, tingnan ang petsa at kung aling version ng bill ang pinagbotohan. Pabor ba ang kandidato, tutol, nag-abstain o absent?',
      ],
      legislation: [
        'Mga panukala at papel ng kandidato',
        'Gamitin ang bill number para malaman kung author o sponsor ang kandidato at kung ano na ang status ng panukala. Kung naging batas ito, tingnan ang final text at numero ng batas.',
      ],
      committees: [
        'Mga nagawa sa committee',
        'Saang committee nagsilbi ang kandidato at kailan? Hanapin sa hearing records, attendance at reports kung aling mga usapin ang tinulungan niyang isulong.',
      ],
      'budget-use': [
        'Paggamit ng budget',
        'Sa parehong period, ikumpara ang available na budget, pondong inilaan na sa mga obligasyon at halagang aktuwal na binayaran. Ano ang naipatupad at bakit may pondong hindi nagamit?',
      ],
      infrastructure: [
        'Pagkumpleto ng infrastructure projects',
        'Ikumpara ang deadline at gastos sa kontrata sa completion report at aktuwal na petsa ng pagbubukas. Anong bahagi ng pagpopondo, pag-apruba o pagpapatupad ang hawak ng opisina ng kandidato?',
      ],
      'promises-kept': [
        'Pagtupad sa mga dating campaign promise',
        'Balikan ang mismong pangako at deadline, saka ikumpara sa mga ipinatupad na policy, budget at natapos na trabaho. Alin ang natupad, naantala o bahagi pa lang ang nagawa?',
      ],
      'service-outcomes': [
        'Pagbuti ng public services',
        'Gamitin ang parehong sukatan bago at habang nanunungkulan ang kandidato, gaya ng waiting time sa clinic. Tingnan kung nagbago ang sakop na lugar o paraan ng pagsukat.',
      ],
      'competitive-bidding': [
        'Kumpetisyon sa bidding',
        'Sa magkakatulad na kontrata, ikumpara ang bid notices, procurement method, bilang ng bidders at mga nanalo. May nakasulat bang paliwanag kung iisa ang bidder o paulit-ulit ang nananalo?',
      ],
      experience: [
        'Qualifications at karanasan sa trabaho',
        'Itugma ang qualifications at dating trabaho ng kandidato sa records ng paaralan, professional organization o employer. Aling mga tungkulin niya noon ang may kinalaman sa posisyong tinatakbuhan niya?',
      ],
    },
  },
  openness: {
    title: 'Transparency sa gobyerno',
    intro:
      'Subukan mong maghanap at gumamit ng public records. Madali bang suriin ang mga desisyon ng opisina at mag-report ng problema?',
    items: {
      'voluntary-salns': [
        'Kusang pag-share ng SALN',
        'Hanapin sa website at public announcements ng kandidato ang mga SALN na kusa niyang inilabas. May kopya ba para sa bawat taon niya sa puwesto?',
      ],
      'freedom-of-information': [
        'Suporta sa Freedom of Information',
        'Tingnan ang mga boto, policy o pahayag ng kandidato tungkol sa Freedom of Information (FOI). Kung may available na records, paano tumugon ang opisina sa mga FOI request?',
      ],
      'open-budgets': [
        'Public access sa budget at procurement data',
        'Ano ang ginawa ng kandidato para maging bukas sa publiko ang budget at procurement records? Pumili ng isang budget item at subukang hanapin ang katumbas na bid notice at contract award.',
      ],
      'office-spending': [
        'Mga report sa gastos ng opisina',
        'Hanapin ang regular na spending reports na may sakop na panahon, halaga at pinagkagastusan. Kung available, ikumpara ang total sa audited financial statements ng opisina.',
      ],
      'published-votes': [
        'Paglalabas ng voting record',
        'Naglalabas ba ang mambabatas ng sarili niyang voting record o link dito? Pumili ng ilang boto, pati sa mga amendment, at itugma sa official journal.',
      ],
      'progress-reports': [
        'Mga update sa proyekto',
        'Hanapin ang mga update na may petsa, budget, deadline at mga natapos na trabaho. Kasama ba sa progress reports ang mga delay at pagbabago sa sakop ng proyekto?',
      ],
      'open-formats': [
        'Open data na puwedeng suriin sa spreadsheet',
        'May files ba ang opisina na puwede mong i-sort at suriin, gaya ng CSV? Magbukas ng isang dataset at hanapin kung kailan ito huling na-update at ano ang ibig sabihin ng bawat column.',
      ],
      'accessible-records': [
        'Access sa public records',
        'Subukang maghanap ng lumang dokumento sa website ng opisina. Gumagana ba ang mga link, searchable ba ang text at malinaw ba kung paano mag-request ng dokumentong wala sa site?',
      ],
      'meeting-disclosures': [
        'Mga meeting sa lobbyists at malalaking negosyo',
        'Hanapin sa public calendar, visitor logs o meeting minutes ang mga lobbyist at kinatawan ng malalaking kumpanya. Kailan ang meeting, sino ang dumalo at ano ang pinag-usapan?',
      ],
      'citizen-feedback': [
        'Paraan para mag-report ng problema',
        'Hanapin ang complaint form, hotline o help desk ng opisina. Paano mo malalaman ang status ng report mo at kailan ka makakaasa ng sagot?',
      ],
    },
  },
  campaign: {
    title: 'Mga pahayag at kilos sa kampanya',
    intro:
      'Ikumpara ang campaign claims sa mga orihinal na dokumento, buong recording at ulat ng independent journalists.',
    items: {
      debates: [
        'Pagsali sa public debates',
        'Tingnan ang mga imbitasyon, public schedule at buong recording mula sa organizers. Aling mga debate ang dinaluhan ng kandidato at ano ang paliwanag niya sa mga hindi niya nadaluhan?',
      ],
      platform: [
        'Platapormang inilabas sa publiko',
        'Hanapin ang platform ng kandidato na may petsa at itabi ang original link. Nakasaad ba ang gagawin, saan kukunin ang pondo at ano ang responsibilidad ng opisina?',
      ],
      'measurable-pledges': [
        'Mga pangakong may malinaw na target',
        'Pumili ng isang pangako. Ano ang sitwasyon ngayon, target, deadline at planong pagkukunan ng pondo? Aling public record ang magpapakita kung natupad ang pangako?',
      ],
      'campaign-funding': [
        'Pinagmulan ng campaign funds',
        'Habang nangangampanya, ano ang idineklara ng kandidato tungkol sa sariling pondo, suporta ng partido at donasyong pera, produkto o serbisyo? Ikumpara ito sa mga report na inihain pagkatapos ng eleksyon kung available.',
      ],
      credentials: [
        'Katumpakan ng credentials',
        'Ikumpara ang mismong sinabi ng kandidato tungkol sa pinag-aralan, trabaho at awards sa records ng kinauukulang institusyon. Tingnan ang mga petsa, kung natapos ang programa at kung may inilabas na paglilinaw.',
      ],
      misinformation: [
        'Maling impormasyon at public corrections',
        'Balikan ang buong konteksto ng pahayag at tingnan ang ebidensyang ginamit ng independent fact-checkers. Naglabas ba ng correction ang kandidato? Kailan?',
      ],
      'vote-buying': [
        'Mga reklamo sa vote-buying at iba pang election violations',
        'Itugma ang mga report na may petsa sa COMELEC records at mga desisyon ng korte. Sino ang sangkot at may opisyal na bang pasya na may naganap na paglabag?',
      ],
      'public-resources': [
        'Paggamit ng public resources sa kampanya',
        'Ikumpara ang mga campaign event sa official schedules, spending reports o vehicle logs ng gobyerno. Hanapin ang findings tungkol sa posibleng maling paggamit at basahin din ang sagot ng kandidato.',
      ],
      epal: [
        'Personal branding sa proyekto ng bayan (epal)',
        'Kumpirmahin kung kailan at saan nakita ang signage na may pangalan, larawan o slogan ng kandidato. Tingnan sa project records kung sino ang nagbayad para sa proyekto at sa signage.',
      ],
    },
  },
  commitments: {
    title: 'Mga commitment sa pamamahala',
    intro:
      'Hilingin sa mga kandidato na ihayag sa publiko ang mga pangako nila. Itabi ang sagot na may petsa at mag-follow up pagkatapos ng eleksyon para malaman kung ano na ang natupad.',
    items: {
      'pledge-saln': [
        'Taunang paglalabas ng SALN',
        'Kusa bang maglalabas ng SALN ang kandidato bawat taon niya sa puwesto? Saan at kailan ito magiging available sa publiko?',
      ],
      'pledge-interests': [
        'Full disclosure ng mga interes sa negosyo',
        'Idedeklara ba ng kandidato ang lahat ng business interests niya, pati ang indirect ownership o pagmamay-ari sa pamamagitan ng iba? Paano niya iuulat ang mga pagbabago habang nasa puwesto?',
      ],
      'pledge-recusal': [
        'Pagdeklara ng conflict of interest at pag-atras sa desisyon',
        'Idedeklara ba ng kandidato ang mga conflict of interest at iiwas ba siyang makilahok sa pagdedesisyon kung kailangan? Saan makikita ng publiko ang records ng mga ito?',
      ],
      'pledge-open-contracts': [
        'Bukas na procurement at mga kontrata',
        'Ilalabas ba ng kandidato ang procurement records mula sa pagpaplano hanggang sa pagkumpleto ng proyekto? Paano masusundan ng mga residente ang bids, awards, pagbabago sa kontrata at mga bayad?',
      ],
      'pledge-whistleblowers': [
        'Proteksyon para sa mga whistleblower',
        'Paano poprotektahan ng kandidato ang mga nagsusumbong ng maling gawain? Itanong kung paano mananatiling confidential ang report at kung paano maiiwasan ang paghihiganti sa nagsumbong.',
      ],
      'pledge-no-branding': [
        'Pagbabawal sa personal branding sa public projects',
        'Ipagbabawal ba ng kandidato ang paglalagay ng pangalan, larawan at campaign slogan ng mga pulitiko sa mga proyektong pinondohan ng buwis? Sino ang magbabantay sa pagsunod at aasikaso sa mga reklamo?',
      ],
      'pledge-performance': [
        'Taunang performance report para sa publiko',
        'Maglalabas ba ang kandidato ng annual report na kumukumpara sa targets at aktuwal na resulta, kasama ang mga hindi naabot at perang ginastos? Kailan at saan ito ilalabas?',
      ],
      'pledge-monitoring': [
        'Independent monitoring ng mga pangako',
        'Papayagan ba ng kandidato ang independent groups na subaybayan ang mga pangako sa kampanya? Anong records ang puwede nilang makita at gaano kadalas maglalabas ng updates ang opisina?',
      ],
    },
  },
}
