import type { SourceId } from './sources'

export const bisayaLessons: Record<string, { question: string; why: string; example: string }> = {
  financial: {
    question: 'Kinsay mitabang sa gasto sa kampanya, ug unsay ilang giamot?',
    why: 'Mahimong makaapekto ang mga desisyon sa kandidato sa usa ka nagdonar o sa negosyo sa iyang pamilya. Kon kahibalo ka sa maong mga koneksyon, makapangutana ka kon unsay iyang buhaton kon magkasumpaki ang iyang personal nga interes ug ang interes sa publiko.',
    example:
      'Matod sa usa ka kandidato, “Ako ray migasto sa akong tibuok kampanya niadtong miaging eleksyon.” Pangitaa ang iyang taho sa mga amot ug gasto niadtong eleksyona ug tan-awa kon may nagdonar ba og mga gamit o serbisyo. Kon naay misuporta nga nagpahulam og tulo ka van nga libre, amot gihapon to bisan walay kwartang gihatag.',
  },
  independence: {
    question:
      'Kinsa sa pamilya o partido ang posibleng makaimpluwensya sa mga desisyon sa kandidato?',
    why: 'Kon daghang paryente ang nagkupot og mga posisyon sa usa ka lungsod, usahay kinahanglan nilang susihon ang trabaho sa usag usa. Sa rekord sa ilang mga boto, makita kon unsang mga isyu ang ilang giuyonan o gilalisan.',
    example:
      'Matod sa usa ka post, tulo sa mga konsehal sa lungsod ang paryente sa mayor. Tan-awa ang resulta sa eleksyon para sa maong termino ug basaha ang ilang mga sugilanon sa kinabuhi aron masuta kon unsay relasyon sa matag usa sa mayor. Bisan pareho silag apelyido, dili pa kana igo aron mahibaloan kon pila gyud ka paryente ang nagdungan og serbisyo.',
  },
  integrity: {
    question: 'Unsay nasuta sa imbestigasyon, ug unsay tubag sa kandidato?',
    why: 'Posibleng naa nay bag-ong desisyon o pagtul-id human migawas ang daang balita. Susiha ang pinakabag-ong nahitabo sa kaso aron masuta kon hain sa mga gipahayag ang naay ebidensya.',
    example:
      'Matod sa usa ka post, base kuno sa audit sa siyudad, nangawat ang mayor og ₱2 milyon. Basaha ang nasuta sa mga auditor, ang tubag sa siyudad ug ang mga misunod nga taho. Kon ang giingon lang sa mga auditor kay kulang ang mga resibo, dili pa kana igo aron mapamatud-an nga naay nangawat o kon kinsay responsable.',
  },
  performance: {
    question: 'Unsay nausab para sa mga residente sa panahon sa pagserbisyo sa kandidato?',
    why: 'Bisan nahuman ang proyekto sa gitakdang panahon, basin kulang gihapon ang serbisyo para sa mga tawo. Susiha kon kinsay nakagamit niini ug unsay gibuhat sa opisina sa kandidato aron mapadagan kini.',
    example:
      'Matod sa usa ka gobernador, “Nag-abli mi og napulo ka klinika sa miaging tuig.” Itandi ang petsa sa pag-abli sa matag klinika sa iskedyul sa mga kawani ug sa gidaghanon sa pasyente kada bulan. Naay litrato sa seremonya sa pag-abli, pero kanus-a gyud unang naatiman ang mga pasyente?',
  },
  openness: {
    question:
      'Masubay ba nimo ang usa ka proyekto sa gobyerno gikan sa badyet hangtod sa kataposang bayad?',
    why: 'Kon bukas sa publiko ang mga rekord, masusi nimo ug sa imong mga silingan ang samang mga detalye. Pinaagi sa mga petsa, kantidad ug numero sa proyekto, makita ninyo kon unsay nausab sa plano ug makapangutana mo kon ngano.',
    example:
      'Matod sa usa ka mayor, “Makita online ang matag pisong among gigasto sa pag-ayo sa mga dalan.” Pagpili og usa ka dalan ug pangitaa ang kontrata, ang mga kausaban niini ug ang rekord sa kataposang bayad. Kon ₱5 milyon ang gigahin sa badyet, pila man gyud ang gibayad sa munisipyo?',
  },
  campaign: {
    question: 'Nahiuyon ba ang mga mensahe sa kampanya sa gisulti ug gibuhat sa kandidato?',
    why: 'Bisan pipila lang ka pulong ang gitangtang sa video, puwedeng mausab ang kahulogan sa saad. Tan-awa ang orihinal nga video aron masabtan nimo kon unsa gyud ang gitanyag sa kandidato ug madungog kon naa ba siyay gitul-id.',
    example:
      'Sa usa ka mubo nga video sa kampanya, naay saad nga “libreng sakay para sa tanang estudyante.” Tan-awa ang tibuok debate ug itandi ang gisulti sa nakasulat nga plataporma. Kon duha ra ka ruta sa bus ang sakop ug sa mga adlaw ra nga naay klase, kinahanglan gihapong maggahin og plete ang mga estudyante sa ubang ruta.',
  },
  commitments: {
    question: 'Unsaon nimo pagkahibalo kon gituman sa kandidato ang iyang saad human sa eleksyon?',
    why: 'Kon naay gitakdang petsa ang saad sa publiko, mahibalo ang mga residente kon kanus-a sila puwedeng magdungan og pangutana bahin niini. Kon klaro na daan kon unsay ipatik, mas sayon makabantay kon naay nalangan ug makapangayo og katin-awan.',
    example:
      'Misaad ang usa ka kandidato nga motaho matag Disyembre bahin sa matag saad niya sa kampanya. Pangutan-a kon asa ipatik ang taho ug kon iapil ba ang mga tumong nga wala makab-ot. Inig Disyembre, itandi ang taho sa orihinal nga plataporma aron makita kon unsang mga saad ang wala mahisgoti.',
  },
}

export const bisayaSources: Record<SourceId, string> = {
  dynasties:
    'Pangitaa ang mga lokal nga opisyal sumala sa lugar ug tuig sa eleksyon. Pamatud-i sa laing tinubdan kon paryente ba sila kay puwedeng parehog apelyido bisan dili paryente.',
  batasWatch:
    'Pangitaa ang mga balaodnon sa Kamara ug Senado gamit ang ngalan sa tagsulat o komite. Susiha kon asa na kutob ang balaodnon ug unsay papel sa matag magbabalaod.',
  juris:
    'Pangitaa ang mga desisyon sa Korte Suprema ug mga Republic Act. Susiha sa orihinal nga dokumento kon sakto ba ang numero sa kaso o balaod ug ang petsa.',
  saln: 'Itandi ang gideklarang mga kabtangan ug net worth kada tuig. Dili kompleto ang koleksyon sa mga boluntaryo, busa ablihi usab ang mga link sa tinubdan sa datos.',
  audits:
    'Pangitaa ang nasuta sa COA sumala sa ahensya o lokal nga gobyerno ug tuig. Basaha ang tibuok taho aron masuta kon kinsay gitahasan sa trabaho ug unsay tubag sa opisina.',
  budget:
    'Tan-awa kon pila ang giaprobahan sa Kongreso para sa programa. Itandi kini sa aktuwal nga gigasto sa ahensya niadtong tuiga.',
  procurement:
    'Pangitaa ang mga kontrata gamit ang ngalan sa supplier o ahensya. Itandi ang kantidad ug petsa sa paghatag sa kontrata sa orihinal nga pahibalo sa PhilGEPS.',
  bisto:
    'Pangitaa ang mga proyektong imprastraktura sumala sa lugar ug tuig. Itandi ang gitaho nga kahimtang sa proyekto sa mga rekord sa paghuman ug sa aktuwal nga makita sa lugar.',
  salaries:
    'Tan-awa ang sweldo ug mga allowance nga gitaho sa COA para sa mga opisyal nga sakop sa taho. Posible nga naa pa silay laing tinubdan sa kita.',
  betterLgu:
    'Pangitaa ang mga website sa badyet sa mga probinsya, siyudad ug lungsod nga miapil. Itandi ang gigahin sa matag proyekto sa kaugalingong mga taho sa LGU.',
  statistics:
    'Itandi ang mga datos sa Philippine Statistics Authority sa lainlaing tuig. Susiha kon ang gisukod ug ang lugar nga sakop mao ba gyud ang gihisgotan sa kandidato.',
  openData:
    'Pangita og mga datos nga puwedeng i-download ug susiha kon unsang ahensya ang nagpagawas niini. Tan-awa ang mga petsang sakop sa dili pa nimo itandi ang mga numero.',
  sec: 'Naay bayad ang pagkuha sa General Information Sheet sa kompanya. Posibleng dili bukas sa publiko ang pipila ka detalye bahin sa mga tag-iya.',
  philgeps:
    'Gamita ang keyword ug petsa sa pagpangita sa mga kontratang bag-o lang gihatag. Susiha kon kinsay supplier, unsang ahensya ang naghatag sa kontrata ug pila ang kantidad.',
  comelec:
    'Pilia ang tuig sa eleksyon para sa listahan sa mga kandidato, ang Political Finance para sa giya sa pagsumite sa mga taho o ang Resource Center para sa pinakabag-ong balita sa mga kaso.',
  senate:
    'Gamita ang Legislative Document Search sa pagsubay sa mga balaodnon. Tan-awa sa mga rekord sa sesyon kon kinsay mitambong ug giunsa nila pagboto.',
  house:
    'Pangitaa ang mga balaodnon sa Kamara, mga taho sa komite ug mga rekord sa sesyon sa panahon nga nagserbisyo ang kandidato sa Kongreso.',
  coa: 'Pilia ang ahensya o lokal nga gobyerno ug ang tuig. Basaha ang nasuta sa mga auditor apil ang tubag sa opisina nga ilang gisusi.',
  courts:
    'Pilia ang tuig ug pangitaa ang kaso. Susiha kon pareho ba ang mga ngalan ug numero sa kaso sa mga desisyon ug resolusyon.',
  supreme:
    'Gamita ang titulo sa kaso sa pagpangita sa mga bag-ong desisyon. Ablihi ang link sa E-Library para sa mga daang desisyon ug tan-awa ang resulta kon naay apela.',
  ombudsman:
    'Tan-awa kon unsaon pagpangayo og mga rekord sa Ombudsman. Kompidensyal ang pipila ka dokumento sa kaso ug posibleng naay bayad ang mga kopya.',
  foi: 'Pangitaa ang mga naunang hangyo ug mga tubag sa mga ahensya. Tan-awa sa portal ang pinakabag-ong giya sa pagpangayo og mga rekord.',
  dbm: 'Itandi ang nasodnong badyet sa maong tuig sa kantidad nga obligadong bayran sa mga ahensya ug sa kantidad nga ilang nabayran na.',
  dilg: 'Pangitaa ang mga tubag bahin sa lokal nga mga opisyal ug galastuhan. Para sa mga detalye, tan-awa usab ang mga taho nga gipagawas mismo sa lokal nga gobyerno.',
}

export const bisayaSteps: [string, string][] = [
  [
    'Klaroha kon unsa gyud ang gisulti',
    'Isulat kon unsay gisulti sa kandidato, kanus-a niya kini gisulti ug unsang posisyon ang iyang gipasabot. Pangitaa ang tibuok pakigpulong, plataporma o interbyu aron masusi nimo kon unsay nag-una ug misunod sa maong pahayag.',
  ],
  [
    'Siguroha nga sakto ang tawo ug mga petsa',
    'Pangitaa ang tibuok ngalan, posisyon, distrito ug termino. Dili igo ang pagkapareho sa apelyido aron makaingon nga paryente sila. Susiha kon unsay mga katungdanan sa maong posisyon niadtong panahona.',
  ],
  [
    'Pangitaa ang orihinal nga rekord',
    'Pangitaa ang pinirmahang taho, rekord sa sesyon, pahibalo sa paghatag sa kontrata o desisyon sa korte. Tipigi ang titulo sa dokumento, numero sa panid, petsa ug link. Posibleng naay rekord bisan wala kini sa koleksyon online.',
  ],
  [
    'Susiha kon unsay nausab',
    'Tan-awa kon naay gitul-id, apela, misunod nga audit o tubag sa kandidato. Ang kaso nga wala pay desisyon o ang obserbasyon lang sa auditor dili igo aron mapamatud-an nga naay gihimong sayop.',
  ],
  [
    'Itandi ang ebidensya sa patas nga paagi',
    'Gamita ang samang mga pangutana ug sakop nga panahon para sa matag kandidato. Ilahi ang saad sa proyekto nga nahuman na. Kon wala pa siya makakupot og posisyon sa gobyerno, susiha ang iyang kasinatian sa trabaho ug ang iyang plano sa pagtuman sa mga saad.',
  ],
]
