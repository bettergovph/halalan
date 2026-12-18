export const bisaya: Record<
  string,
  { title: string; intro: string; items: Record<string, [string, string]> }
> = {
  financial: {
    title: 'Pagpadayag sa kabtangan ug pondo',
    intro:
      'Susiha sa mga rekord nga bukas sa publiko ang kabtangan ug mga negosyo sa kandidato ug kon asa gikan ang pondo sa iyang kampanya.',
    items: {
      'published-salns': [
        'Mga SALN nga gipagawas sa publiko',
        'Pangitaa ang Statement of Assets, Liabilities and Net Worth (SALN) sa kandidato sa matag tuig nga naglingkod siya sa gobyerno. Ilista ang mga tuig nga sakop sa mga kopyang imong nakuha.',
      ],
      'net-worth': [
        'Kausaban sa gideklarang net worth',
        'Itandi ang kabtangan ug utang sa mga SALN sa lainlaing tuig. Nausab ba ang paagi sa pagbanabana sa bili sa kabtangan? Unsay katin-awan sa kandidato bahin niini?',
      ],
      'business-interests': [
        'Mga negosyo ug kalabotan sa panalapi',
        'Basaha ang bahin sa matag SALN nga naghisgot sa business interests ug financial connections. Tan-awa ang ngalan sa kompanya, unsay papel sa kandidato ug kanus-a nagsugod ang ilang relasyon sa negosyo.',
      ],
      'company-ownership': [
        'Mga tag-iya ug nagkontrol sa kompanya',
        'Pangitaa ang General Information Sheet (GIS) nga gisumite sa kompanya sa SEC ug ang mga rekord sa beneficial ownership kon makuha kini. Kinsay naghupot sa mga shares ug kinsay nagkontrol gyod sa kompanya?',
      ],
      'linked-contracts': [
        'Mga kontrata sa mga kompanyang may kalabotan sa kandidato',
        'Gamita ang rehistradong ngalan sa kompanya sa pagpangita sa mga kontratang nakuha niini sa gobyerno. May kalabotan ba ang kandidato sa kompanya sa dihang gihatag ang kontrata?',
      ],
      'potential-conflicts': [
        'Posibleng panagsumpaki sa interes',
        'Unsang mga desisyon sa opisina ang maimpluwensyahan sa kandidato nga makaapekto sab sa iyang negosyo o puhunan? Susiha kon gipadayag ba niya ang iyang interes ug kon kanus-a siya wala moapil sa pagdesisyon tungod niini.',
      ],
      'major-donors': [
        'Mga naghatag og dagkong donasyon',
        'Pangitaa ang listahan sa mga nag-amot sa kampanya, apil ang petsa ug kantidad sa matag amot. Sa pagtandi sa kinadak-ang mga donasyon, iapil ang gitahong bili sa mga butang ug serbisyong gihatag nga libre.',
      ],
      'campaign-soce': [
        'Mga amot ug gasto sa kampanya (SOCE)',
        'Pangitaa ang Statement of Contributions and Expenditures (SOCE) nga gipagawas sa miaging mga eleksyon. Siguroha una ang tuig sa eleksyon sa dili pa nimo itandi ang mga amot ug gasto sa gisulti sa kampo sa kandidato.',
      ],
      'tax-disclosure': [
        'Kinabubut-ong pagpakita sa pagbayad sa buhis',
        'Tan-awa kon kinabubut-on bang nagpakita ang kandidato og pamatuod nga nagtuman siya sa iyang mga obligasyon sa buhis. Susiha kon unsang panahona ang sakop ug ayaw kopyaha ang TIN o ubang pribadong detalye.',
      ],
    },
  },
  independence: {
    title: 'Kaugalingong baroganan sa politika',
    intro:
      'Ilha ang mga paryente, kapartido ug kauban sa negosyo sa kandidato. Dili igo ang pagkapareho sa apelyido aron makaingon nga paryente ang duha ka tawo.',
    items: {
      dynasty: [
        'Kalabotan sa dinastiya sa politika',
        'Gamita ang mga dokumentong nagpamatuod sa pagkaparyente ug ang resulta sa eleksyon. Nagdungan ba og lingkod ang mga paryente o nagpuli-puli sa puwesto? Unsang mga posisyon ang ilang gihuptan ug kanus-a?',
      ],
      'elected-relatives': [
        'Mga paryenteng napili sa eleksyon',
        'Susiha sa opisyal nga mga profile ug resulta sa eleksyon kon kinsang mga paryente ang napili kaniadto o karon. Tinoa kon unsa sila sa kandidato ug unsang lugar o grupo ang girepresentar sa matag usa.',
      ],
      'appointed-relatives': [
        'Mga paryenteng gitudlo sa gobyerno',
        'Pangitaa ang mga kumpirmadong paryente sa mga pahibalo sa pagtudlo ug sa direktoryo sa ahensya. Kon nakasulat, tan-awa ang posisyon, kinsay nagtudlo nila ug unsa kadugay ang ilang termino.',
      ],
      'party-switches': [
        'Pagbalhinbalhin og partido',
        'Itandi ang nakalistang partido sa kandidato sa matag eleksyon sa mga pahibalo kon kanus-a siya miapil o mibiya sa partido. Mibalhin ba gyod siya o temporaryo lang ang panag-alyansa?',
      ],
      endorsements: [
        'Mga kaalyado ug suporta sa politika',
        'Pangitaa ang orihinal nga pahibalo o ang tibuok rekording sa pag-endorso. Kinsay gisuportahan, kinsay misuporta, kanus-a ug para sa unsang posisyon?',
      ],
      'political-business-ties': [
        'Negosyo kauban ang ubang politiko',
        'Susiha sa mga dokumento sa kompanya ug sa mga deklarasyon sa panalapi kon may kauban bang politiko ang kandidato sa pagpanag-iya o sa board of directors. Siguroha nga motakdo ang mga tawo ug petsa sa duha ka rekord.',
      ],
      'family-power': [
        'Mga puwestong gihuptan sa usa ka pamilya',
        'Ilista ang mga puwestong gihuptan sa mga paryente sa usa ka lugar sa matag termino. Sa tanang puwesto didto, pila ang dungan nilang gihuptan?',
      ],
    },
  },
  integrity: {
    title: 'Integridad ug pagpanubag',
    intro:
      'Tan-awa kon asa na kutob ang matag kaso. Ang reklamo, kasong wala pa mahukmi o obserbasyon sa auditor dili pa igo aron makaingon nga sad-an ang usa ka tawo.',
    items: {
      convictions: [
        'Mga sentensiya sa kasong kriminal',
        'Siguroha nga ang kandidato gyod ang gihukmang sad-an sa korte ug nga tukma ang numero sa kaso. Pinal na ba ang sentensiya o nausab kini sa misunod nga desisyon?',
      ],
      'pending-cases': [
        'Mga kasong kriminal o administratibo nga nagpadayon pa',
        'Tan-awa ang numero sa kaso, mga pasangil ug kahimtang niini sa pinakabag-ong rekord sa korte o ahensya nga may petsa. Basaha sab ang tubag sa kandidato ug susiha kon gibasura na ba ang kaso.',
      ],
      'ombudsman-decisions': [
        'Mga desisyon sa Ombudsman',
        'Kon makakuha kag kopya sa mando, basaha kon unsa gyoy desisyon sa Ombudsman bahin sa kandidato. May hangyo ba nga susihon kini pag-usab o may apela ba? Gibali ba ang unang desisyon?',
      ],
      'sandiganbayan-decisions': [
        'Mga desisyon sa Sandiganbayan',
        'Basaha sa desisyon sa Sandiganbayan ang resulta sa kaso alang sa kandidato mismo. Gamita ang numero sa kaso aron masubay nimo ang mga apela ug ang ilang resulta.',
      ],
      'election-rulings': [
        'Mga desisyon bahin sa paglapas sa lagda sa eleksyon',
        'Pangitaa ang desisyon sa Commission on Elections (COMELEC) o sa korte. Tan-awa kon unsang eleksyon ug binuhatan ang gihisgotan, unsay desisyon ug kon asa na kutob ang apela, kon aduna.',
      ],
      'audit-findings': [
        'Mga nakit-an sa audit sa COA',
        'Basaha ang mga taho sa Commission on Audit (COA) bahin sa opisina sa mga tuig nga naglingkod ang kandidato. Tan-awa ang tubag sa mga nagdumala, ang misunod nga mga lakang ug kon ang kandidato ba mismo ang gihisgotan sa taho.',
      ],
      'unresolved-conflicts': [
        'Mga panagsumpaki sa interes nga wala pa masulbad',
        'Subaya ang dokumentadong isyu sa mga tala sa miting, deklarasyon ug opisyal nga desisyon. Unsay gipasabot sa mga nalambigit, unsay ilang gitul-id ug unsa pay wala matubag?',
      ],
      'required-disclosures': [
        'Pagsumite sa gikinahanglang mga deklarasyon',
        'Susiha kon unsang mga dokumento ang kinahanglang isumite alang sa maong posisyon ug tuig. Dili tanan makita online, busa pangitaa ang resibo sa pagdawat nga may petsa o ang opisyal nga resulta sa pagsusi.',
      ],
    },
  },
  performance: {
    title: 'Kaarang ug mga nahimo sa katungdanan',
    intro:
      'Kon nakaserbisyo na sa gobyerno ang kandidato, susiha ang iyang mga buluhaton sa matag posisyon ug kon unsang mga resulta ang kaya niyang maimpluwensyahan.',
    items: {
      attendance: [
        'Pagtambong ug pag-apil sa mga sesyon',
        'Itandi ang listahan sa mga mitambong sa tibuok iskedyul sa mga sesyon. Basaha sa tala sa sesyon ang mga natampo sa kandidato ug kon giunsa pagrekord ang opisyal nga mga lakaw ug mga pagkawala nga gitugotan.',
      ],
      votes: [
        'Mga boto sa gisugyot nga mga balaod',
        'Sa journal sa sesyon, tan-awa ang petsa ug bersyon sa gisugyot nga balaod nga gibotohan. Pabor ba ang kandidato, supak, mipili nga dili moboto o wala mitambong?',
      ],
      legislation: [
        'Mga gisugyot nga balaod ug ang papel sa kandidato',
        'Gamita ang numero sa matag balaodnon aron masusi kon awtor o sponsor ba ang kandidato ug kon asa na kutob ang proseso. Kon nahimo na kining balaod, basaha ang pinal nga teksto ug tan-awa ang numero sa balaod.',
      ],
      committees: [
        'Mga nahimo sa komite',
        'Unsang mga komite ang giapilan sa kandidato ug kanus-a? Susiha ang mga rekord sa hearing, listahan sa mga mitambong ug mga taho aron masayran kon unsang mga isyu ang iyang gitabangan pagduso.',
      ],
      'budget-use': [
        'Paggamit sa badyet',
        'Itandi ang badyet nga magamit sa opisina, ang kantidad nga gitagana na sa mga obligasyon ug ang aktuwal nga gibayad sa samang panahon. Unsay nahimo sa gigasto ug nganong may pondo nga wala magamit?',
      ],
      infrastructure: [
        'Pagkahuman sa mga proyektong imprastraktura',
        'Itandi ang takdang petsa ug gasto sa kontrata sa taho sa pagkahuman ug sa aktuwal nga petsa sa pag-abli. Unsay papel sa opisina sa pagpondo, pag-aprobar o pagpatuman sa matag proyekto?',
      ],
      'promises-kept': [
        'Pagtuman sa mga saad sa miaging kampanya',
        'Balika ang mismong saad ug ang takdang petsa. Itandi kini sa mga patakarang gipatuman, badyet ug mga trabahong nahuman. Hain ang nalangan o bahin pa lang ang natuman?',
      ],
      'service-outcomes': [
        'Pag-uswag sa serbisyo sa publiko',
        'Gamita ang samang sukdanan, sama sa kadugayon sa paghulat sa klinika, sa wala pa ug samtang naglingkod ang kandidato. Tan-awa kon nausab ba ang lugar nga nasakop o ang paagi sa pagsukod.',
      ],
      'competitive-bidding': [
        'Kompetisyon sa pagkuha og kontrata',
        'Sa susamang mga kontrata, itandi ang mga pahibalo sa bidding, pamaagi sa pagpamalit, gidaghanon sa mga miapil ug kinsay nakadaog. May nakasulat bang pasabot kon nganong usa ray miapil o balikbalik ang nakadaog?',
      ],
      experience: [
        'Mga kwalipikasyon ug kasinatian sa trabaho',
        'Itandi ang gipadayag nga mga kwalipikasyon ug kanhing mga trabaho sa rekord sa eskwelahan, propesyonal nga organisasyon o amo. Hain sa iyang mga buluhaton kaniadto ang may kalabotan sa posisyong iyang gidaganan?',
      ],
    },
  },
  openness: {
    title: 'Pagkabukas sa gobyerno sa publiko',
    intro:
      'Sulayi mismo ang pagpangita ug paggamit sa mga rekord. Sayon ba alang sa mga lumulupyo ang pagsusi sa mga desisyon ug pagpahibalo sa opisina bahin sa mga problema?',
    items: {
      'voluntary-salns': [
        'Kinabubut-ong pagpagawas sa SALN',
        'Pangitaa sa website ug mga pahibalo sa kandidato ang mga SALN nga iya mismong gipagawas. May kopya ba sa matag tuig nga naglingkod siya?',
      ],
      'freedom-of-information': [
        'Suporta sa katungod sa impormasyon',
        'Pangitaa ang mga boto, patakaran o pahayag bahin sa Freedom of Information (FOI). Kon may rekord sa mga tubag, giunsa sa opisina pag-atiman ang mga hangyo alang sa impormasyon?',
      ],
      'open-budgets': [
        'Bukas nga datos sa badyet ug pagpamalit',
        'Unsay gihimo sa kandidato aron makita sa publiko ang mga rekord sa badyet ug pagpamalit? Pagpili og usa ka butang nga gigahinan og pondo ug subaya ang pahibalo sa bidding hangtod sa paghatag sa kontrata.',
      ],
      'office-spending': [
        'Pagpagawas sa mga gasto sa opisina',
        'Pangitaa ang regular nga mga taho nga nagpakita kon kanus-a, pila ug para sa unsa ang gigasto. Kon mahimo, itandi ang kinatibuk-ang gasto sa mga rekord sa opisina nga gisusi sa auditor.',
      ],
      'published-votes': [
        'Pagpagawas sa rekord sa mga boto',
        'Nagpagawas ba ang magbabalaod og rekord o link sa iyang mga boto? Pagpili og pipila ka boto, apil ang bahin sa mga pag-usab sa balaodnon, ug itandi sa opisyal nga journal.',
      ],
      'progress-reports': [
        'Mga taho sa dagan sa proyekto',
        'Pangitaa ang mga taho nga may petsa, badyet, takdang panahon ug lista sa mga trabahong nahuman na. Nahisgotan ba ang mga kalangan ug kausaban sa sakop sa proyekto?',
      ],
      'open-formats': [
        'Datos nga masusi gamit ang kompyuter',
        'May datos ba ang opisina nga mahimo nimong han-ayon ug susihon, sama sa CSV file? Ablihi ang file ug pangitaa kon kanus-a kini kataposang gi-update ug unsay kahulogan sa matag kolum.',
      ],
      'accessible-records': [
        'Kasayon sa pagkuha og publikong rekord',
        'Pangita og daang rekord sa website sa opisina. Mogana ba ang mga link, makapangita ba kag pulong sulod sa dokumento ug klaro ba kon unsaon pagpangayo og kopya kon wala kini sa site?',
      ],
      'meeting-disclosures': [
        'Mga miting sa mga lobbyist ug negosyante',
        'Pangitaa sa publikong iskedyul, lista sa mga bisita o tala sa miting ang mga lobbyist ug representante sa dagkong negosyo. Kanus-a ang miting, kinsay mitambong ug unsay gihisgotan?',
      ],
      'citizen-feedback': [
        'Mga paagi sa pagreport og problema',
        'Pangitaa ang pormularyo sa reklamo, hotline o help desk sa opisina. Unsaon nimo pagsubay sa imong reklamo ug kanus-a ka makapaabot og tubag?',
      ],
    },
  },
  campaign: {
    title: 'Pamaagi sa pagpangampanya',
    intro:
      'Itandi ang gisulti sa kampanya sa orihinal nga mga dokumento, tibuok rekording ug mga taho sa independente nga mga tigbalita.',
    items: {
      debates: [
        'Pag-apil sa publikong mga debate',
        'Susiha ang mga imbitasyon, iskedyul ug tibuok rekording gikan sa mga nag-organisar. Unsang mga debate ang gitambongan sa kandidato ug unsay iyang gihatag nga rason sa mga higayong wala siya makatambong?',
      ],
      platform: [
        'Platapormang gipagawas sa publiko',
        'Pangitaa ang plataporma sa kandidato nga may petsa ug tipigi ang orihinal nga link. Klaro ba kon unsay buhaton, asa kuhaon ang pondo ug unsay katungdanan sa opisina?',
      ],
      'measurable-pledges': [
        'Mga saad nga masukod ang resulta',
        'Pagpili og usa ka saad. Unsay kahimtang karon, unsay tumong, kanus-a kini kab-oton ug asa kuhaon ang pondo? Unsang publikong rekord ang makapakita kon natuman ba ang saad?',
      ],
      'campaign-funding': [
        'Gigikanan sa pondo sa kampanya',
        'Unsay gipadayag sa kandidato samtang nangampanya bahin sa kaugalingong kuwarta, suporta sa partido ug mga donasyong salapi, butang o serbisyo? Itandi kini sa mga taho nga gisumite human sa eleksyon kon makuha nimo.',
      ],
      credentials: [
        'Katukma sa mga kredensyal',
        'Itandi ang eksaktong gisulti sa kandidato bahin sa iyang pag-eskwela, trabaho ug mga pasidungog sa rekord sa hingtungdang institusyon. Susiha ang mga petsa, kon nakahuman ba siya ug kon may gipagawas nga pagpatin-aw.',
      ],
      misinformation: [
        'Sayop nga impormasyon ug pagtul-id niini',
        'Balika ang tibuok pahayag aron masabtan ang konteksto ug susiha ang ebidensyang gigamit sa mga independenteng fact-checker. Gitul-id ba sa kandidato ang sayop sa publiko? Kanus-a?',
      ],
      'vote-buying': [
        'Mga reklamo sa pagpalit og boto ug ubang paglapas',
        'Itandi ang mga taho nga may petsa sa mga rekord sa COMELEC ug mga desisyon sa korte. Kinsay nalambigit ug may opisyal na bang desisyon nga may nahitabong paglapas?',
      ],
      'public-resources': [
        'Paggamit sa kahinguhaan sa gobyerno sa kampanya',
        'Itandi ang mga kalihokan sa kampanya sa opisyal nga iskedyul, mga taho sa gasto o tala sa paggamit sa sakyanan sa gobyerno. Susiha ang resulta sa imbestigasyon sa posibleng sayop nga paggamit ug ang tubag sa kandidato, kon aduna.',
      ],
      epal: [
        'Ngalan o hulagway sa proyekto sa gobyerno (epal)',
        'Tinoa kon asa ug kanus-a nakita ang karatula nga may ngalan, hulagway o slogan sa kandidato. Susiha sa mga rekord kon kinsay migasto sa proyekto ug sa karatula.',
      ],
    },
  },
  commitments: {
    title: 'Mga saad sa pagdumala',
    intro:
      'Hangyoa ang mga kandidato nga ipadayag sa publiko ang ilang mga saad. Tipigi ang ilang mga tubag ug ang petsa. Human sa eleksyon, susiha kon unsay natuman.',
    items: {
      'pledge-saln': [
        'Tinuig nga pagpagawas sa SALN',
        'Kinabubut-on bang magpagawas ang kandidato sa iyang SALN matag tuig nga anaa siya sa katungdanan? Asa ug kanus-a kini makita sa mga lumulupyo?',
      ],
      'pledge-interests': [
        'Pagpadayag sa tanang interes sa negosyo',
        'Ipadayag ba sa kandidato ang tanan niyang interes sa negosyo, apil ang iyang gipanag-iya pinaagi sa laing tawo o kompanya? Unsaon niya pagtaho sa mga kausaban sulod sa iyang termino?',
      ],
      'pledge-recusal': [
        'Paglikay sa pagdesisyon kon may kaugalingong interes',
        'Ipadayag ba sa kandidato ang panagsumpaki sa interes? Kon gikinahanglan, molikay ba siya sa pag-apil sa desisyon? Asa makita sa publiko ang rekord niini?',
      ],
      'pledge-open-contracts': [
        'Bukas nga pagpamalit ug pagkontrata',
        'Ipagawas ba sa kandidato ang mga rekord sa pagpamalit gikan sa pagplano hangtod sa pagkahuman sa proyekto? Unsaon pagsubay sa mga tanyag, paghatag ug pag-usab sa kontrata ug mga bayad?',
      ],
      'pledge-whistleblowers': [
        'Proteksyon sa mga mosumbong og sayop nga binuhatan',
        'Unsaon sa kandidato pagpanalipod sa mga mosumbong og sayop nga binuhatan? Pangutan-a kon unsaon pagtago sa ilang pagkatawo ug unsay panalipod nila batok sa pagbalos.',
      ],
      'pledge-no-branding': [
        'Pagdili sa pag-epal sa mga proyekto sa gobyerno',
        'Idili ba sa kandidato ang pagbutang sa ngalan, hulagway o slogan sa kampanya sa politiko sa mga proyektong gipondohan sa buhis? Kinsay magbantay sa pagtuman niini ug moatiman sa mga reklamo?',
      ],
      'pledge-performance': [
        'Tinuig nga taho sa mga nahimo',
        'Magpagawas ba ang kandidato og taho matag tuig nga nagtandi sa mga tumong ug aktuwal nga resulta, apil ang wala makab-ot ug ang kantidad nga gigasto? Asa ug kanus-a kini ipagawas?',
      ],
      'pledge-monitoring': [
        'Independenteng pagsubay sa mga saad',
        'Tugotan ba sa kandidato ang mga independenteng grupo nga mosubay sa mga saad sa kampanya? Unsang mga rekord ang ilang makuha ug unsa ka kanunay magpagawas og bag-ong impormasyon ang opisina?',
      ],
    },
  },
}
