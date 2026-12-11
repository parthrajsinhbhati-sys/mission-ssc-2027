import { Chapter, SubjectInfo } from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'maths',
    name: 'ગણિત (બેઝિક ગણિત)',
    shortName: 'બેઝિક ગણિત',
    code: 'કોડ 18',
    subtitle: 'ફક્ત બેઝિક ગણિત — GSEB બોર્ડ બ્લુપ્રિન્ટ મુજબ',
    tag: 'બેઝિક ગણિત',
    accentHex: '#1D4ED8',
    softBgHex: '#EFF6FF',
  },
  {
    id: 'science',
    name: 'વિજ્ઞાન',
    shortName: 'વિજ્ઞાન',
    code: 'કોડ 11',
    subtitle: 'રસાયણવિજ્ઞાન, જીવવિજ્ઞાન અને ભૌતિકવિજ્ઞાન',
    accentHex: '#0F766E',
    softBgHex: '#F0FDFA',
  },
  {
    id: 'social',
    name: 'સામાજિક વિજ્ઞાન',
    shortName: 'સામાજિક વિજ્ઞાન',
    code: 'કોડ 10',
    subtitle: 'વારસો, ભૂગોળ, કૃષિ અને અર્થશાસ્ત્ર',
    accentHex: '#B45309',
    softBgHex: '#FFFBEB',
  },
  {
    id: 'english',
    name: 'અંગ્રેજી (દ્વિતીય ભાષા)',
    shortName: 'અંગ્રેજી',
    code: 'કોડ 16',
    subtitle: 'પાઠ્યપુસ્તક યુનિટ્સ, ગ્રામર અને નિબંધ લેખન',
    accentHex: '#6D28D9',
    softBgHex: '#F5F3FF',
  },
];

export const CHAPTERS: Chapter[] = [
  // બેઝિક ગણિત (સંપૂર્ણ 14 NCERT/GSEB પ્રકરણો)
  {
    id: 'm-ch1',
    subjectId: 'maths',
    number: 1,
    title: 'વાસ્તવિક સંખ્યાઓ',
    weightageMarks: 4,
    shortSummary: 'અંકગણિતનું મૂળભૂત પ્રમેય, ગુ.સા.અ. અને લ.સા.અ., અસંમેય સંખ્યાઓની સાબિતી.',
  },
  {
    id: 'm-ch2',
    subjectId: 'maths',
    number: 2,
    title: 'બહુપદીઓ',
    weightageMarks: 6,
    shortSummary: 'બહુપદીના શૂન્યોનો ભૌમિતિક અર્થ, શૂન્યો અને સહગુણકો વચ્ચેનો સંબંધ.',
  },
  {
    id: 'm-ch3',
    subjectId: 'maths',
    number: 3,
    title: 'દ્વિચલ સુરેખ સમીકરણયુગ્મ',
    weightageMarks: 6,
    shortSummary: 'આદેશની રીત, લોપની રીત અને સમીકરણયુગ્મના ઉકેલની શરતો.',
  },
  {
    id: 'm-ch4',
    subjectId: 'maths',
    number: 4,
    title: 'દ્વિઘાત સમીકરણ',
    weightageMarks: 6,
    shortSummary: 'અવયવીકરણની રીત, વિવેચક (D) અને બીજનું સ્વરૂપ.',
  },
  {
    id: 'm-ch5',
    subjectId: 'maths',
    number: 5,
    title: 'સમાંતર શ્રેણી',
    weightageMarks: 8,
    shortSummary: 'શ્રેણીનું n-મું પદ અને પ્રથમ n પદોનો સરવાળો.',
  },
  {
    id: 'm-ch6',
    subjectId: 'maths',
    number: 6,
    title: 'ત્રિકોણ',
    weightageMarks: 6,
    shortSummary: 'સમરૂપ આકૃતિઓ, સમપ્રમાણતાનું મૂળભૂત પ્રમેય (થેલ્સ પ્રમેય) અને સમરૂપતાની શરતો.',
  },
  {
    id: 'm-ch7',
    subjectId: 'maths',
    number: 7,
    title: 'યામ ભૂમિતિ',
    weightageMarks: 6,
    shortSummary: 'અંતર સૂત્ર, વિભાજન સૂત્ર અને મધ્યબિંદુના યામ.',
  },
  {
    id: 'm-ch8',
    subjectId: 'maths',
    number: 8,
    title: 'ત્રિકોણમિતિનો પરિચય',
    weightageMarks: 4,
    shortSummary: 'ત્રિકોણમિતીય ગુણોત્તરો, વિશિષ્ટ માપના ખૂણાઓનું કોષ્ટક અને મૂળભૂત નિત્યસમો.',
  },
  {
    id: 'm-ch9',
    subjectId: 'maths',
    number: 9,
    title: 'ત્રિકોણમિતિના ઉપયોગો',
    weightageMarks: 2,
    shortSummary: 'ઉત્સેધકોણ, અવસેધકોણ અને ઊંચાઈ તથા અંતર આધારિત સરળ દાખલા.',
  },
  {
    id: 'm-ch10',
    subjectId: 'maths',
    number: 10,
    title: 'વર્તુળ',
    weightageMarks: 5,
    shortSummary: 'વર્તુળનો સ્પર્શક, ત્રિજ્યા સાથે લંબસંબંધ અને બહારના બિંદુમાંથી દોરેલા સ્પર્શકોની સમાનતા.',
  },
  {
    id: 'm-ch11',
    subjectId: 'maths',
    number: 11,
    title: 'વર્તુળ સંબંધિત ક્ષેત્રફળ',
    weightageMarks: 3,
    shortSummary: 'વૃતાંશનું ક્ષેત્રફળ, ચાપની લંબાઈ અને વૃતખંડનું ક્ષેત્રફળ.',
  },
  {
    id: 'm-ch12',
    subjectId: 'maths',
    number: 12,
    title: 'પૃષ્ઠફળ અને ઘનફળ',
    weightageMarks: 6,
    shortSummary: 'ઘન, લંબઘન, નળાકાર, શંકુ, ગોલક અને અર્ધગોલકના સંયોજનનું પૃષ્ઠફળ અને ઘનફળ.',
  },
  {
    id: 'm-ch13',
    subjectId: 'maths',
    number: 13,
    title: 'આંકડાશાસ્ત્ર',
    weightageMarks: 10,
    shortSummary: 'વર્ગીકૃત માહિતીનો મધ્યક, બહુલક અને મધ્યસ્થ — બેઝિક ગણિતનો સૌથી વધુ ગુણભાર.',
  },
  {
    id: 'm-ch14',
    subjectId: 'maths',
    number: 14,
    title: 'સંભાવના',
    weightageMarks: 8,
    shortSummary: 'પૂરક ઘટના, સિક્કા, પાસા અને પત્તાં આધારિત સરળ સંભાવનાના દાખલા.',
  },

  // વિજ્ઞાન (5 મુખ્ય પ્રકરણો)
  {
    id: 's-ch1',
    subjectId: 'science',
    number: 1,
    title: 'રાસાયણિક પ્રક્રિયાઓ અને સમીકરણો',
    weightageMarks: 8,
    shortSummary: 'સમીકરણ સંતુલન, સંયોગીકરણ, વિઘટન, વિસ્થાપન અને રેડોક્ષ પ્રક્રિયાઓ.',
  },
  {
    id: 's-ch2',
    subjectId: 'science',
    number: 2,
    title: 'ઍસિડ, બેઇઝ અને ક્ષાર',
    weightageMarks: 10,
    shortSummary: 'pH માપક્રમ, ક્લોર-આલ્કલી પ્રક્રિયા, બેકિંગ સોડા, ધોવાનો સોડા અને પ્લાસ્ટર ઑફ પેરિસ.',
  },
  {
    id: 's-ch3',
    subjectId: 'science',
    number: 3,
    title: 'જૈવિક ક્રિયાઓ',
    weightageMarks: 10,
    shortSummary: 'પ્રકાશસંશ્લેષણ, મનુષ્યનું પાચનતંત્ર, શ્વસન, હૃદયમાં રુધિર પરિવહન અને ઉત્સર્જન.',
  },
  {
    id: 's-ch4',
    subjectId: 'science',
    number: 4,
    title: 'પ્રકાશ: પરાવર્તન અને વક્રીભવન',
    weightageMarks: 10,
    shortSummary: 'ગોલીય અરીસા, લેન્સનું સૂત્ર, મોટવણી અને લેન્સનો પાવર.',
  },
  {
    id: 's-ch5',
    subjectId: 'science',
    number: 5,
    title: 'વિદ્યુત',
    weightageMarks: 10,
    shortSummary: 'ઓહ્મનો નિયમ, શ્રેણી અને સમાંતર જોડાણ, જૂલનો તાપીય નિયમ અને વિદ્યુત પાવર.',
  },

  // સામાજિક વિજ્ઞાન (4 મુખ્ય પ્રકરણો)
  {
    id: 'ss-ch1',
    subjectId: 'social',
    number: 1,
    title: 'ભારતનો વારસો',
    weightageMarks: 8,
    shortSummary: 'પ્રાકૃતિક અને સાંસ્કૃતિક વારસો, ગુજરાતનો વારસો અને ભારતની પ્રાચીન પ્રજાઓ.',
  },
  {
    id: 'ss-ch2',
    subjectId: 'social',
    number: 2,
    title: 'ભારતનો સાંસ્કૃતિક વારસો',
    weightageMarks: 8,
    shortSummary: 'પરંપરાગત હસ્તકલા, માટીકામ, વણાટકામ, સંગીતકલા અને નૃત્યકલા.',
  },
  {
    id: 'ss-ch3',
    subjectId: 'social',
    number: 3,
    title: 'ભારતની કૃષિ',
    weightageMarks: 10,
    shortSummary: 'ખેતીના પ્રકારો, ખરીફ-રવી-જાયદ પાકો, ધાન્ય પાકો અને હરિયાળી ક્રાંતિ.',
  },
  {
    id: 'ss-ch4',
    subjectId: 'social',
    number: 4,
    title: 'આર્થિક વિકાસ',
    weightageMarks: 10,
    shortSummary: 'વિકાસશીલ અર્થતંત્રના લક્ષણો, ઉત્પાદનના સાધનો અને બજાર-સમાજવાદી-મિશ્ર પદ્ધતિ.',
  },

  // અંગ્રેજી - દ્વિતીય ભાષા (3 મુખ્ય વિભાગો)
  {
    id: 'e-ch1',
    subjectId: 'english',
    number: 1,
    title: 'Unit 1: Against the Odds',
    weightageMarks: 10,
    shortSummary: 'Tracks to Taj Nagar, Sitapur’s Light અને Palakkad’s Public Library.',
  },
  {
    id: 'e-ch2',
    subjectId: 'english',
    number: 2,
    title: 'Unit 2: The Human Robot',
    weightageMarks: 10,
    shortSummary: 'Prem Chopra અને Ram Singh-070 ની વાર્તા તથા રોબોટિક્સના ત્રણ સિદ્ધાંતો.',
  },
  {
    id: 'e-ch3',
    subjectId: 'english',
    number: 3,
    title: 'Grammar & Essay Writing',
    weightageMarks: 22,
    shortSummary: 'Language Functions, Indirect Speech, Conjunctions, Editing અને બોર્ડ નિબંધ લેખન.',
  },
];

export const DAILY_QUOTES: { quote: string; author: string }[] = [
  {
    quote: 'સફળતા એ એક દિવસનું પરિણામ નથી, પરંતુ દરરોજ કરેલી નાની-નાની મહેનતનો સરવાળો છે.',
    author: 'મિશન SSC 2027 પ્રેરણા',
  },
  {
    quote: 'ઉઠો, જાગો અને ધ્યેય પ્રાપ્તિ સુધી મંડ્યા રહો.',
    author: 'સ્વામી વિવેકાનંદ',
  },
  {
    quote: 'જે વિદ્યાર્થી રોજ માત્ર ૨ કલાક નિયમિત પુનરાવર્તન કરે છે, તેને બોર્ડ પરીક્ષામાં ડર લાગતો નથી.',
    author: 'સરકારી માધ્યમિક શાળા, ભગવાનપરા',
  },
  {
    quote: 'સપનાં એ નથી જે ઊંઘમાં આવે, સપનાં એ છે જે તમને ઊંઘવા ન દે.',
    author: 'ડૉ. એ. પી. જે. અબ્દુલ કલામ',
  },
  {
    quote: 'આજની થોડી મહેનત આવતીકાલનું ઉજ્જવળ પરિણામ ઘડે છે.',
    author: 'બોર્ડ સંકલ્પ',
  },
  {
    quote: 'ગણિત અને વિજ્ઞાન ગોખવાથી નહીં, પરંતુ સમજીને લખીને મહાવરો કરવાથી આવડે છે.',
    author: 'શિક્ષક માર્ગદર્શન',
  },
];

export const BOARD_TIPS: { title: string; tip: string }[] = [
  {
    title: 'વિભાગ A (હેતુલક્ષી) માં પૂરા ગુણ મેળવો',
    tip: 'બોર્ડ પેપરમાં વિભાગ A ૨૪ ગુણનો હોય છે. પહેલા ૧૫ મિનિટ શાંતિથી પ્રશ્નપત્ર વાંચો અને ખાલી જગ્યા, ખરા-ખોટા તથા MCQ માં ભૂલ ન થાય તે માટે ખાસ કાળજી રાખો.',
  },
  {
    title: 'બેઝિક ગણિતમાં સૂત્ર ફરજિયાત લખો',
    tip: 'આંકડાશાસ્ત્ર, સમાંતર શ્રેણી અને સંભાવનાના દાખલામાં પગલાંવાર ગણતરી અને સૂત્ર સ્પષ્ટ બોક્સમાં લખવાથી સ્ટેપ માર્કિંગનો પૂરો લાભ મળે છે.',
  },
  {
    title: 'વિજ્ઞાનમાં નામનિર્દેશિત આકૃતિનો જાદુ',
    tip: 'જૈવિક ક્રિયાઓ અને પ્રકાશ પ્રકરણમાં પેન્સિલથી સ્વચ્છ અને નામનિર્દેશિત આકૃતિ દોરવાથી ૩ અને ૪ ગુણના પ્રશ્નોમાં પૂરા ગુણ મળે છે.',
  },
  {
    title: 'સામાજિક વિજ્ઞાનમાં મુદ્દાસર ઉત્તર લખો',
    tip: 'લાંબા ફકરા લખવાને બદલે મુખ્ય મુદ્દાઓ (Bullet Points) પાડીને લખો અને અગત્યની સાલ તથા શબ્દો નીચે પેન્સિલથી લીટી કરો.',
  },
  {
    title: 'અંગ્રેજીમાં પ્રશ્નની ભાષા અને કાળ જાળવો',
    tip: 'Comprehension ના જવાબ લખતી વખતે પ્રશ્ન કયા કાળ (Tense) માં પૂછાયો છે તે જુઓ અને સંપૂર્ણ વાક્યમાં જવાબ લખો.',
  },
];

export interface ClassmateEntry {
  id: string;
  name: string;
  xp: number;
  streak: number;
  division: string;
}

export const SCHOOL_CLASSMATES: ClassmateEntry[] = [
  { id: 'c1', name: 'આરવ પટેલ', xp: 480, streak: 9, division: 'ધો. 10-અ' },
  { id: 'c2', name: 'દિયા પ્રજાપતિ', xp: 390, streak: 7, division: 'ધો. 10-અ' },
  { id: 'c3', name: 'હર્ષિલ રાઠોડ', xp: 310, streak: 5, division: 'ધો. 10-બ' },
  { id: 'c4', name: 'ક્રિષ્ના પરમાર', xp: 245, streak: 6, division: 'ધો. 10-અ' },
  { id: 'c5', name: 'યુવરાજ સોલંકી', xp: 170, streak: 4, division: 'ધો. 10-બ' },
  { id: 'c6', name: 'નિધી ચૌહાણ', xp: 110, streak: 3, division: 'ધો. 10-અ' },
  { id: 'c7', name: 'ધ્રુવ ઠાકોર', xp: 65, streak: 2, division: 'ધો. 10-બ' },
];
