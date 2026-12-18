export const filipino: Record<
  string,
  { title: string; intro: string; items: Record<string, [string, string]> }
> = {
  financial: {
    title: 'Pagsisiwalat ng yaman at pondo',
    intro:
      'Suriin sa mga pampublikong rekord ang yaman, mga negosyo at pondo sa kampanya ng kandidato.',
    items: {
      'published-salns': [
        'Mga SALN na isinapubliko',
        'Hanapin ang Statement of Assets, Liabilities and Net Worth (SALN) ng kandidato para sa bawat taon ng panunungkulan. Itala kung aling mga taon ang nahanap mo.',
      ],
      'net-worth': [
        'Pagbabago sa idineklarang yaman',
        'Ihambing ang mga ari-arian at utang sa mga SALN sa iba’t ibang taon. Tingnan kung nagbago ang paraan ng pagtaya sa halaga ng ari-arian at kung may paliwanag ang kandidato.',
      ],
      'business-interests': [
        'Mga negosyo at ugnayang pinansyal',
        'Sa bahagi ng SALN tungkol sa negosyo at ugnayang pinansyal, tingnan ang pangalan ng kumpanya, papel ng kandidato at petsa ng pagsisimula ng ugnayan.',
      ],
      'company-ownership': [
        'Pagmamay-ari at kontrol sa mga kumpanya',
        'Hanapin ang General Information Sheet (GIS) na inihain sa SEC at ang anumang makukuhang rekord ng beneficial ownership. Alamin kung sino ang may mga sapi at kung sino ang talagang may kontrol sa kumpanya.',
      ],
      'linked-contracts': [
        'Kontrata ng gobyerno sa mga kaugnay na kumpanya',
        'Itugma ang rehistradong pangalan ng kumpanya sa mga rekord ng paggawad ng kontrata. Alamin kung may ugnayan ang kandidato sa kumpanya noong makuha nito ang kontrata.',
      ],
      'potential-conflicts': [
        'Posibleng salungatan ng interes',
        'Ihambing ang mga personal na interes sa negosyo sa mga desisyong maaaring maimpluwensyahan ng kandidato sa puwesto. Hanapin kung kailan niya isiniwalat ang ugnayan o iniwasang makilahok sa pagdedesisyon.',
      ],
      'major-donors': [
        'Mga nagbigay ng malalaking donasyon',
        'Hanapin ang listahan ng mga nag-ambag sa kampanya, kasama ang petsa at halaga. Isama sa paghahambing ang iniulat na halaga ng mga donasyong produkto at serbisyo.',
      ],
      'campaign-soce': [
        'Mga ambag at gastos sa kampanya (SOCE)',
        'Hanapin ang Statement of Contributions and Expenditures (SOCE) sa mga nakaraang halalan. Tiyakin ang taon bago ihambing ang iniulat na mga ambag at gastos sa mga pahayag ng kampo ng kandidato.',
      ],
      'tax-disclosure': [
        'Kusang paglalabas ng rekord sa buwis',
        'Tingnan kung kusang naglabas ang kandidato ng patunay na tumupad siya sa mga obligasyon sa buwis. Itala ang sakop na panahon at huwag isulat ang TIN o iba pang pribadong detalye.',
      ],
    },
  },
  independence: {
    title: 'Kalayaan sa pagpapasyang pampulitika',
    intro:
      'Alamin ang mga ugnayan sa pamilya, partido at negosyo. Hindi sapat ang magkaparehong apelyido para masabing magkamag-anak ang dalawa.',
    items: {
      dynasty: [
        'Ugnayan sa dinastiyang politikal',
        'Gamit ang patunay ng pagkakamag-anak at resulta ng halalan, alamin kung sabay o sunod-sunod na nanungkulan ang mga kamag-anak. Itala ang mga puwesto at petsa ng panunungkulan.',
      ],
      'elected-relatives': [
        'Mga kamag-anak na nahalal',
        'Tingnan sa opisyal na talambuhay at resulta ng halalan kung sinong mga kamag-anak ang nahalal noon o ngayon. Tiyakin ang relasyon nila sa kandidato at ang lugar o grupong kinatawan nila.',
      ],
      'appointed-relatives': [
        'Mga kamag-anak na itinalaga sa gobyerno',
        'Hanapin ang mga kamag-anak sa mga anunsyo ng paghirang at direktoryo ng ahensya. Itala ang posisyon, kung sino ang nagtalaga at ang tagal ng panunungkulan kung nakasaad.',
      ],
      'party-switches': [
        'Paglipat ng partido',
        'Ihambing ang partido ng kandidato sa bawat halalan sa mga pahayag tungkol sa pagpasok o pag-alis niya sa partido. Suriin kung pansamantalang alyansa lang ang nabuo.',
      ],
      endorsements: [
        'Mga kaalyado at suportang pampulitika',
        'Hanapin ang orihinal na pahayag o buong rekording ng pag-endorso. Itala kung sino ang sumuporta kanino, kailan at para sa anong posisyon.',
      ],
      'political-business-ties': [
        'Negosyo kasama ang ibang pulitiko',
        'Ihambing ang mga dokumento ng kumpanya at SALN para malaman kung may kapwa pulitikong kasosyo o kasama sa lupon ng mga direktor. Tiyaking tugma ang mga tao at petsa.',
      ],
      'family-power': [
        'Lawak ng kapangyarihan ng pamilya',
        'Ilista ang mga puwestong hinawakan ng magkakamag-anak sa iisang lugar sa bawat termino. Ilan sa lahat ng puwesto ang sabay-sabay nilang hawak?',
      ],
    },
  },
  integrity: {
    title: 'Integridad at pananagutan',
    intro:
      'Alamin ang pinakahuling desisyon sa bawat kaso. Hindi sapat ang reklamo, nakabinbing kaso o puna sa audit para masabing may sala ang isang tao.',
    items: {
      convictions: [
        'Mga hatol na “guilty” sa kasong kriminal',
        'Tiyaking ang kandidato ang tinutukoy sa hatol ng korte at tugma ang numero ng kaso. Alamin kung pinal na ang hatol o nabago ito sa sumunod na desisyon.',
      ],
      'pending-cases': [
        'Mga nakabinbing kasong kriminal o administratibo',
        'Tingnan ang numero ng kaso, paratang at katayuan sa pinakahuling rekord ng korte o ahensya. Isama ang sagot ng kandidato at kung ibinasura na ang kaso.',
      ],
      'ombudsman-decisions': [
        'Mga desisyon ng Ombudsman',
        'Basahin ang kautusan at tukuyin ang pasya ng Ombudsman tungkol mismo sa kandidato. Suriin kung may mosyon para sa rekonsiderasyon, apela o desisyong bumaligtad sa unang pasya.',
      ],
      'sandiganbayan-decisions': [
        'Mga desisyon ng Sandiganbayan',
        'Basahin ang pasya ng Sandiganbayan para sa mismong kandidato. Gamitin ang numero ng kaso para masundan ang anumang apela.',
      ],
      'election-rulings': [
        'Mga pasya tungkol sa paglabag sa halalan',
        'Hanapin ang desisyon ng Commission on Elections (COMELEC) o ng korte. Itala kung aling halalan ang sakop, ano ang pinagpasiyahan at kung may apela.',
      ],
      'audit-findings': [
        'Mga natuklasan sa audit ng COA',
        'Basahin ang mga ulat ng Commission on Audit (COA) para sa tanggapan at mga taon ng panunungkulan. Tingnan ang sagot ng pamunuan, mga sumunod na aksyon at kung ang kandidato mismo ang tinutukoy.',
      ],
      'unresolved-conflicts': [
        'Mga salungatan ng interes na hindi pa nalulutas',
        'Sundan ang isang dokumentadong usapin sa mga tala ng pulong, deklarasyon at opisyal na desisyon. Itala ang mga paliwanag, ginawang pagwawasto at tanong na wala pang sagot.',
      ],
      'required-disclosures': [
        'Pagsusumite ng mga kinakailangang deklarasyon',
        'Alamin kung aling mga dokumento ang kailangang isumite para sa posisyon at taong iyon. Hanapin ang patunay ng pagtanggap na may petsa o ang opisyal na pasya dahil may mga dokumentong wala sa internet.',
      ],
    },
  },
  performance: {
    title: 'Pagganap sa tungkulin at kakayahan',
    intro:
      'Kung nanungkulan na ang kandidato, alamin ang saklaw ng bawat posisyong hinawakan niya at ang mga resultang kaya niyang maimpluwensyahan.',
    items: {
      attendance: [
        'Pagdalo at pakikilahok',
        'Ihambing ang listahan ng mga dumalo sa buong iskedyul ng mga sesyon. Basahin ang mga tala para sa mga ambag ng kandidato, opisyal na lakad at pagliban na pinahintulutan.',
      ],
      votes: [
        'Mga boto sa mga panukala',
        'Tingnan sa journal ng sesyon ang bersyon ng panukala at petsa ng botohan. Pabor ba ang kandidato, tutol, nagpasyang hindi bumoto o hindi dumalo?',
      ],
      legislation: [
        'Mga panukalang isinulat, itinaguyod at naging batas',
        'Hanapin ang numero ng panukala, papel ng kandidato at pinakahuling katayuan nito. Kung naging batas, basahin ang pinal na teksto at itala ang numero ng batas.',
      ],
      committees: [
        'Mga nagawa sa komite',
        'Tiyakin kung saang komite at kailan nagsilbi ang kandidato. Tingnan ang mga tala ng pagdinig, listahan ng dumalo at ulat para matukoy ang mga usaping tinulungan niyang isulong.',
      ],
      'budget-use': [
        'Paggamit ng badyet',
        'Ihambing ang magagamit na badyet, halagang inilaan na sa mga obligasyon at aktuwal na binayaran sa parehong panahon. Alamin kung ano ang naidulot ng paggastos at kung bakit may pondong hindi nagamit.',
      ],
      infrastructure: [
        'Pagkumpleto ng mga proyektong imprastraktura',
        'Ihambing ang halaga at takdang petsa sa kontrata sa ulat ng pagkumpleto at aktuwal na pagbubukas. Alamin ang papel ng tanggapan sa pagpopondo, pag-apruba o pagpapatupad ng proyekto.',
      ],
      'promises-kept': [
        'Pagtupad sa mga dating pangako',
        'Hanapin ang orihinal na pangako at takdang petsa. Ihambing sa mga ipinatupad na patakaran, badyet at natapos na gawain, kasama ang mga naantala o bahagya pa lang natupad.',
      ],
      'service-outcomes': [
        'Pagbuti ng mga serbisyong publiko',
        'Ihambing ang iisang sukatan, gaya ng tagal ng paghihintay sa klinika, bago at habang nanunungkulan ang kandidato. Tingnan kung nagbago ang sakop na lugar o paraan ng pagsukat.',
      ],
      'competitive-bidding': [
        'Kumpetisyon sa pagkuha ng kontrata',
        'Ihambing ang mga anunsyo, paraan ng pagbili, bilang ng mga lumahok at nanalo sa magkakatulad na kontrata. Hanapin ang paliwanag kung iisa ang kalahok o paulit-ulit ang nananalo.',
      ],
      experience: [
        'Mga kwalipikasyon at karanasan',
        'Itugma ang mga nakasaad na kwalipikasyon at dating trabaho sa rekord ng paaralan, samahang propesyonal o pinasukan. Alamin kung aling mga tungkulin ang may kaugnayan sa posisyong tinatakbuhan.',
      ],
    },
  },
  openness: {
    title: 'Pagiging bukas ng pamahalaan',
    intro:
      'Subukan mong hanapin at gamitin ang mga rekord. Madali bang suriin ng mamamayan ang mga desisyon at magpahayag ng mga alalahanin?',
    items: {
      'voluntary-salns': [
        'Kusang pagsasapubliko ng SALN',
        'Hanapin sa website at mga anunsyo ng kandidato ang mga SALN na kusa niyang inilabas. Kumpleto ba ang mga SALN para sa bawat taon ng panunungkulan niya?',
      ],
      'freedom-of-information': [
        'Suporta sa karapatan sa impormasyon',
        'Hanapin ang mga boto, patakaran o pahayag tungkol sa Freedom of Information (FOI). Kung may rekord, tingnan kung paano tumugon ang tanggapan sa mga kahilingan.',
      ],
      'open-budgets': [
        'Bukas na datos sa badyet at pagbili',
        'Alamin kung ano ang ginawa ng kandidato para maisapubliko ang mga rekord ng badyet at pagbili. Subukang sundan ang isang gastos mula sa badyet hanggang sa anunsyo ng bidding at paggawad ng kontrata.',
      ],
      'office-spending': [
        'Paglalathala ng gastos ng tanggapan',
        'Hanapin ang mga regular na ulat na nagsasaad ng panahon, halaga at pinagkagastusan. Kung maaari, ihambing ang kabuuan sa mga rekord na sinuri ng auditor.',
      ],
      'published-votes': [
        'Paglalathala ng mga boto sa lehislatura',
        'Naglalabas ba ang mambabatas ng tala o link sa mga boto niya? Ihambing ang ilan sa opisyal na journal, pati ang mga boto sa pag-amyenda.',
      ],
      'progress-reports': [
        'Mga ulat sa takbo ng proyekto',
        'Hanapin ang mga ulat na may petsa, badyet, takdang panahon at nagawa na. Kasama ba sa ulat ang mga pagkaantala at pagbabago sa saklaw ng proyekto?',
      ],
      'open-formats': [
        'Datos na madaling suriin sa computer',
        'Tingnan kung may datos na puwedeng ayusin at suriin, gaya ng CSV file. Subukang buksan ito at hanapin ang petsa ng huling pagbabago at kahulugan ng bawat kolum.',
      ],
      'accessible-records': [
        'Madaling makuhang mga pampublikong rekord',
        'Maghanap ng lumang rekord sa website ng tanggapan. Gumagana ba ang mga link, puwede bang maghanap ng salita sa dokumento at malinaw ba kung paano hihiling ng kopyang wala sa site?',
      ],
      'meeting-disclosures': [
        'Mga pulong sa mga lobbyist at negosyante',
        'Hanapin sa pampublikong iskedyul, talaan ng bisita o tala ng pulong ang mga lobbyist at kinatawan ng malalaking negosyo. Tingnan ang petsa, mga dumalo at paksang tinalakay.',
      ],
      'citizen-feedback': [
        'Paraan ng pagsusumbong ng mamamayan',
        'Hanapin ang form para sa reklamo, hotline o help desk ng tanggapan. Alamin kung paano masusubaybayan ang reklamo at kailan aasahan ang sagot.',
      ],
    },
  },
  campaign: {
    title: 'Paraan ng pangangampanya',
    intro:
      'Ihambing ang mga pahayag sa kampanya sa mga orihinal na dokumento, buong rekording at ulat ng mga independiyenteng mamamahayag.',
    items: {
      debates: [
        'Pakikilahok sa mga pampublikong debate',
        'Suriin ang mga imbitasyon, iskedyul at buong rekording mula sa mga tagapag-organisa. Itala ang mga debateng dinaluhan ng kandidato at paliwanag niya kung bakit hindi siya nakadalo sa iba.',
      ],
      platform: [
        'Inilathalang plataporma',
        'Hanapin ang platapormang may petsa at itabi ang orihinal na link. Tingnan kung ipinaliwanag ang mga plano, pagkukunan ng pondo at responsibilidad ng tanggapan.',
      ],
      'measurable-pledges': [
        'Mga pangakong nasusukat',
        'Pumili ng pangako at alamin ang kasalukuyang kalagayan, target, takdang petsa at iminungkahing pondo. Aling pampublikong rekord ang magpapakita kung natupad ang pangako?',
      ],
      'campaign-funding': [
        'Pinagmulan ng pondo sa kampanya',
        'Hanapin ang mga isiniwalat habang nangangampanya tungkol sa sariling pondo, suporta ng partido at donasyong pera, produkto o serbisyo. Ihambing sa mga ulat na isinumite pagkalipas ng halalan kung mayroon.',
      ],
      credentials: [
        'Katumpakan ng mga kredensyal',
        'Ihambing ang mismong sinabi tungkol sa pinag-aralan, trabaho at parangal sa rekord ng kinauukulang institusyon. Tiyakin ang mga petsa, kung nakapagtapos at kung may paglilinaw.',
      ],
      misinformation: [
        'Maling impormasyon at pagwawasto',
        'Balikan ang buong konteksto ng pahayag at suriin ang ebidensyang ginamit ng mga independiyenteng fact-checker. Itala kung naglabas ng pagwawasto ang kandidato at kung kailan.',
      ],
      'vote-buying': [
        'Mga reklamo sa pagbili ng boto at iba pang paglabag',
        'Ihambing ang mga ulat na may petsa sa rekord ng COMELEC at mga desisyon ng korte. Alamin kung sino ang sangkot at kung may awtoridad na nagpatunay ng paglabag.',
      ],
      'public-resources': [
        'Paggamit ng yaman ng bayan sa kampanya',
        'Ihambing ang mga aktibidad sa kampanya sa opisyal na iskedyul, ulat ng gastos o tala ng paggamit ng sasakyan. Hanapin ang anumang pasya tungkol sa maling paggamit at isama ang sagot ng kandidato.',
      ],
      epal: [
        'Pangalan o mukha sa proyekto ng bayan (epal)',
        'Tiyakin ang lokasyon at petsa ng karatulang may pangalan, larawan o slogan ng kandidato. Suriin sa mga rekord kung sino ang gumastos para sa proyekto at karatula.',
      ],
    },
  },
  commitments: {
    title: 'Mga pangako sa pamamahala',
    intro:
      'Hilingin sa mga kandidato na ihayag sa publiko ang mga pangako nila. Itala ang mga sagot at petsa. Pagkatapos ng halalan, suriin kung natupad ang mga ito.',
    items: {
      'pledge-saln': [
        'Taunang pagsasapubliko ng SALN',
        'Kusa bang ilalabas ng kandidato ang SALN niya bawat taon ng panunungkulan? Itanong kung saan at kailan ito makikita ng mamamayan.',
      ],
      'pledge-interests': [
        'Pagsisiwalat ng lahat ng interes sa negosyo',
        'Isisiwalat ba ng kandidato ang lahat ng interes niya sa negosyo, pati ang di-tuwirang pagmamay-ari? Paano niya iuulat ang mga pagbabago habang nanunungkulan?',
      ],
      'pledge-recusal': [
        'Pagsisiwalat ng salungatan ng interes at pag-atras sa desisyon',
        'Isisiwalat ba ng kandidato ang salungatan ng interes at iiwas ba siyang makilahok sa pagdedesisyon kung kailangan? Saan makikita ng publiko ang rekord ng mga ito?',
      ],
      'pledge-open-contracts': [
        'Bukas na pagbili at pagkontrata',
        'Ilalabas ba ng kandidato ang mga rekord ng pagbili mula sa pagpaplano hanggang sa pagkumpleto? Paano masusundan ang mga alok, paggawad at pagbabago ng kontrata at mga bayad?',
      ],
      'pledge-whistleblowers': [
        'Proteksyon sa mga nagsisiwalat ng katiwalian',
        'Paano poprotektahan ng kandidato ang mga nagsusumbong ng maling gawain? Itanong kung paano mapananatiling lihim ang pagkakakilanlan nila at maiiwasan ang paghihiganti.',
      ],
      'pledge-no-branding': [
        'Pagbabawal sa pag-epal sa proyekto ng bayan',
        'Ipagbabawal ba ng kandidato ang paglalagay ng pangalan, larawan o slogan ng pulitiko sa mga proyektong pinondohan ng buwis? Sino ang magbabantay sa pagsunod at aasikaso sa mga reklamo?',
      ],
      'pledge-performance': [
        'Taunang ulat sa mga nagawa',
        'Maglalabas ba ang kandidato ng taunang ulat na naghahambing sa mga target at aktuwal na resulta, kasama ang mga hindi nakamit at perang ginastos? Kailan at saan ito ilalabas?',
      ],
      'pledge-monitoring': [
        'Malayang pagsubaybay sa mga pangako',
        'Papayagan ba ng kandidato ang mga independiyenteng grupo na subaybayan ang mga pangako sa kampanya? Anong mga rekord ang makukuha nila at gaano kadalas maglalabas ng ulat ang tanggapan?',
      ],
    },
  },
}
