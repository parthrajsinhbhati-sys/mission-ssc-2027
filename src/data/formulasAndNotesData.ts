import { ChapterNote, FormulaCard } from '../types';

export const INITIAL_FORMULAS: FormulaCard[] = [
  // બેઝિક ગણિત સૂત્રો — પ્રકરણ 1: વાસ્તવિક સંખ્યાઓ
  {
    id: 'f-m1-1',
    subjectId: 'maths',
    chapterId: 'm-ch1',
    title: 'ગુ.સા.અ. અને લ.સા.અ. નો સંબંધ',
    formula: 'ગુ.સા.અ.(a, b) × લ.સા.અ.(a, b) = a × b',
    note: 'કોઈ પણ બે ધન પૂર્ણાંકો a અને b માટે જ આ સૂત્ર સાચું છે (ત્રણ સંખ્યાઓ માટે નહીં).',
  },
  {
    id: 'f-m1-2',
    subjectId: 'maths',
    chapterId: 'm-ch1',
    title: 'લ.સા.અ. (LCM) શોધવાનું સૂત્ર',
    formula: 'લ.સા.અ.(a, b) = (a × b) / ગુ.સા.અ.(a, b)',
    note: 'જો બે સંખ્યાઓ અને તેમનો ગુ.સા.અ. આપેલ હોય, તો સીધો લ.સા.અ. શોધી શકાય.',
  },
  {
    id: 'f-m1-3',
    subjectId: 'maths',
    chapterId: 'm-ch1',
    title: 'ગુ.સા.અ. (HCF) શોધવાનું સૂત્ર',
    formula: 'ગુ.સા.અ.(a, b) = (a × b) / લ.સા.અ.(a, b)',
    note: 'જો બે સંખ્યાઓ અને તેમનો લ.સા.અ. આપેલ હોય, તો સીધો ગુ.સા.અ. શોધી શકાય.',
  },
  {
    id: 'f-m1-4',
    subjectId: 'maths',
    chapterId: 'm-ch1',
    title: 'અવિભાજ્ય સંખ્યાઓના ગુ.સા.અ. અને લ.સા.અ.',
    formula: 'ગુ.સા.અ.(p, q) = 1   |   લ.સા.અ.(p, q) = pq',
    note: 'જો p અને q બે ભિન્ન અવિભાજ્ય સંખ્યાઓ હોય, તો તેમનો ગુ.સા.અ. 1 અને લ.સા.અ. તેમનો ગુણાકાર pq થાય.',
  },
  {
    id: 'f-m2-1',
    subjectId: 'maths',
    chapterId: 'm-ch2',
    title: 'દ્વિઘાત બહુપદીના શૂન્યોનો સંબંધ',
    formula: 'α + β = −b/a   |   α · β = c/a',
    note: 'પ્રમાણિત સ્વરૂપ: p(x) = ax² + bx + c (a ≠ 0).',
  },
  {
    id: 'f-m3-1',
    subjectId: 'maths',
    chapterId: 'm-ch3',
    title: 'સુરેખ સમીકરણ યુગ્મના ઉકેલની શરતો',
    formula: 'a₁/a₂ ≠ b₁/b₂ (અનન્ય) | a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (ઉકેલ નથી)',
    note: 'જો ત્રણેય ગુણોત્તર સરખા હોય તો સંપાતી રેખાઓ (અનંત ઉકેલ).',
  },
  {
    id: 'f-m4-1',
    subjectId: 'maths',
    chapterId: 'm-ch4',
    title: 'દ્વિઘાત સૂત્ર અને વિવેચક (D)',
    formula: 'D = b² − 4ac   |   x = (−b ± √D) / 2a',
    note: 'D > 0: બે ભિન્ન બીજ, D = 0: સમાન બીજ, D < 0: વાસ્તવિક બીજ નથી.',
  },
  {
    id: 'f-m5-1',
    subjectId: 'maths',
    chapterId: 'm-ch5',
    title: 'સમાંતર શ્રેણીનું n-મું પદ',
    formula: 'aₙ = a + (n − 1)d',
    note: 'જ્યાં a = પ્રથમ પદ અને d = a₂ − a₁ (સામાન્ય તફાવત).',
  },
  {
    id: 'f-m5-2',
    subjectId: 'maths',
    chapterId: 'm-ch5',
    title: 'પ્રથમ n પદોનો સરવાળો',
    formula: 'Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
    note: 'જ્યાં l = શ્રેણીનું અંતિમ પદ. પ્રથમ n પ્રાકૃતિક સંખ્યાઓ: n(n+1)/2.',
  },
  {
    id: 'f-m6-1',
    subjectId: 'maths',
    chapterId: 'm-ch6',
    title: 'સમપ્રમાણતાનું મૂળભૂત પ્રમેય (થેલ્સ પ્રમેય)',
    formula: 'જો DE ∥ BC હોય, તો AD / DB = AE / EC',
    note: 'ત્રિકોણની એક બાજુને સમાંતર રેખા બાકીની બે બાજુઓને સમાન ગુણોત્તરમાં વિભાજે છે.',
  },
  {
    id: 'f-m7-1',
    subjectId: 'maths',
    chapterId: 'm-ch7',
    title: 'અંતર સૂત્ર અને મધ્યબિંદુ સૂત્ર',
    formula: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]   |   M = ((x₁+x₂)/2, (y₁+y₂)/2)',
    note: 'ઊગમબિંદુ (0, 0) થી (x, y) નું અંતર = √(x² + y²).',
  },
  {
    id: 'f-m8-1',
    subjectId: 'maths',
    chapterId: 'm-ch8',
    title: 'ત્રિકોણમિતિના મુખ્ય નિત્યસમો',
    formula: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
    note: 'tan θ = sin θ / cos θ અને sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.',
  },
  {
    id: 'f-m9-1',
    subjectId: 'maths',
    chapterId: 'm-ch9',
    title: 'ઊંચાઈ અને અંતર (ત્રિકોણમિતિના ઉપયોગો)',
    formula: 'tan θ = સામેની બાજુ (ઊંચાઈ) / પાસેની બાજુ (અંતર)',
    note: 'ઉપર જોતાં ઉત્સેધકોણ અને નીચે જોતાં અવસેધકોણ બને (બંનેના માપ સમાન હોય).',
  },
  {
    id: 'f-m10-1',
    subjectId: 'maths',
    chapterId: 'm-ch10',
    title: 'વર્તુળના સ્પર્શકના પ્રમેય',
    formula: 'OP ⊥ PQ  ⇒  OQ² = OP² + PQ²   |   PA = PB',
    note: 'સ્પર્શબિંદુએ ત્રિજ્યા સ્પર્શકને લંબ હોય છે અને બહારના બિંદુથી દોરેલા બે સ્પર્શકો સમાન હોય છે.',
  },
  {
    id: 'f-m11-1',
    subjectId: 'maths',
    chapterId: 'm-ch11',
    title: 'લઘુવૃતાંશનું ક્ષેત્રફળ અને ચાપની લંબાઈ',
    formula: 'ક્ષેત્રફળ = (θ/360°) × πr²   |   ચાપની લંબાઈ = (θ/360°) × 2πr',
    note: 'વર્તુળનું ક્ષેત્રફળ = πr², પરિઘ = 2πr.',
  },
  {
    id: 'f-m12-1',
    subjectId: 'maths',
    chapterId: 'm-ch12',
    title: 'નળાકાર, શંકુ અને ગોલકના સૂત્રો',
    formula: 'નળાકાર V = πr²h | શંકુ V = ⅓πr²h | ગોલક V = ⁴⁄₃πr³ (CSA = 4πr²)',
    note: 'અર્ધગોલકની વક્રસપાટી = 2πr², કુલ પૃષ્ઠફળ = 3πr², ઘનફળ = ⅔πr³.',
  },
  {
    id: 'f-m13-1',
    subjectId: 'maths',
    chapterId: 'm-ch13',
    title: 'બહુલક (Mode) નું સૂત્ર',
    formula: 'Z = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
    note: 'સૌથી વધુ આવૃત્તિ ધરાવતો વર્ગ = બહુલક વર્ગ.',
  },
  {
    id: 'f-m13-2',
    subjectId: 'maths',
    chapterId: 'm-ch13',
    title: 'મધ્યસ્થ (Median) નું સૂત્ર',
    formula: 'M = l + [(n/2 − cf) / f] × h',
    note: 'cf = મધ્યસ્થ વર્ગના આગળના વર્ગની સંચયી આવૃત્તિ. તેમજ Z = 3M − 2x̄.',
  },
  {
    id: 'f-m14-1',
    subjectId: 'maths',
    chapterId: 'm-ch14',
    title: 'ઘટનાની સંભાવના અને પૂરક ઘટના',
    formula: 'P(E) = સાનુકૂળ પરિણામો / કુલ પરિણામો   |   P(E) + P(Ē) = 1',
    note: '0 ≤ P(E) ≤ 1. પાસા માટે કુલ 6, પત્તાંની જોડમાં કુલ 52 પત્તાં.',
  },

  // વિજ્ઞાન સમીકરણો અને સૂત્રો
  {
    id: 'f-s1-1',
    subjectId: 'science',
    chapterId: 's-ch1',
    title: 'ફોડેલા ચૂનાની બનાવટ (સંયોગીકરણ)',
    formula: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq) + ઊષ્મા',
    note: 'કળીચૂનો (CaO) પાણી સાથે પ્રક્રિયા કરી ફોડેલો ચૂનો બનાવે છે.',
  },
  {
    id: 'f-s2-1',
    subjectId: 'science',
    chapterId: 's-ch2',
    title: 'મહત્ત્વના ક્ષારના રાસાયણિક સૂત્રો',
    formula: 'બેકિંગ સોડા: NaHCO₃ | ધોવાનો સોડા: Na₂CO₃·10H₂O | વિરંજન પાઉડર: CaOCl₂',
    note: 'પ્લાસ્ટર ઑફ પેરિસ: CaSO₄·½H₂O, જિપ્સમ: CaSO₄·2H₂O.',
  },
  {
    id: 'f-s3-1',
    subjectId: 'science',
    chapterId: 's-ch3',
    title: 'પ્રકાશસંશ્લેષણનું સમીકરણ',
    formula: '6CO₂ + 12H₂O —(સૂર્યપ્રકાશ/ક્લોરોફિલ)→ C₆H₁₂O₆ + 6O₂ + 6H₂O',
    note: 'લીલી વનસ્પતિ હરિતકણમાં ગ્લુકોઝ બનાવે છે અને O₂ મુક્ત કરે છે.',
  },
  {
    id: 'f-s4-1',
    subjectId: 'science',
    chapterId: 's-ch4',
    title: 'અરીસા અને લેન્સનું સૂત્ર',
    formula: 'અરીસો: 1/v + 1/u = 1/f   |   લેન્સ: 1/v − 1/u = 1/f',
    note: 'લેન્સનો પાવર P = 1/f (મીટરમાં). વક્રતાત્રિજ્યા R = 2f.',
  },
  {
    id: 'f-s5-1',
    subjectId: 'science',
    chapterId: 's-ch5',
    title: 'ઓહ્મનો નિયમ, પાવર અને જૂલનો નિયમ',
    formula: 'V = IR  |  P = VI = I²R  |  H = I²Rt',
    note: 'શ્રેણી: R = R₁ + R₂ | સમાંતર: 1/R = 1/R₁ + 1/R₂.',
  },

  // સામાજિક વિજ્ઞાન વન-લાઇનર અને તારીખો
  {
    id: 'f-ss1-1',
    subjectId: 'social',
    chapterId: 'ss-ch1',
    title: 'ભારતીય વારસાના મુખ્ય વન-લાઇનર',
    formula: 'વિશ્વ યોગ દિવસ: 21 જૂન  |  વિશ્વ પર્યાવરણ દિવસ: 5 જૂન',
    note: 'ભારતના બંધારણની કલમ 51(ક) માં નાગરિકોની મૂળભૂત ફરજોમાં વારસાનું જતન છે.',
  },
  {
    id: 'f-ss2-1',
    subjectId: 'social',
    chapterId: 'ss-ch2',
    title: 'શાસ્ત્રીય નૃત્ય અને રાજ્ય જોડકાં',
    formula: 'ભરતનાટ્યમ: તમિલનાડુ | કુચીપુડી: આંધ્રપ્રદેશ | કથકલી: કેરળ | કથક: ઉત્તર ભારત',
    note: 'વિભાગ A માં જોડકાં જોડો પ્રશ્નમાં દર વર્ષે પૂછાય છે.',
  },
  {
    id: 'f-ss3-1',
    subjectId: 'social',
    chapterId: 'ss-ch3',
    title: 'પાકની ઋતુઓ અને મુખ્ય પાક',
    formula: 'ખરીફ (ચોમાસુ): ડાંગર, કપાસ | રવી (શિયાળુ): ઘઉં, ચણા | જાયદ (ઉનાળુ): તરબૂચ',
    note: 'મગફળી ઉત્પાદનમાં ગુજરાત ભારતમાં પ્રથમ ક્રમે છે.',
  },
  {
    id: 'f-ss4-1',
    subjectId: 'social',
    chapterId: 'ss-ch4',
    title: 'માથાદીઠ આવકનું સૂત્ર',
    formula: 'માથાદીઠ આવક = દેશની કુલ રાષ્ટ્રીય આવક ÷ દેશની કુલ વસ્તી',
    note: 'વિશ્વ બેંક મુજબ નીચી માથાદીઠ આવક ધરાવતા દેશો વિકાસશીલ કહેવાય.',
  },

  // અંગ્રેજી ગ્રામર ફોર્મ્યુલા
  {
    id: 'f-e1-1',
    subjectId: 'english',
    chapterId: 'e-ch1',
    title: 'Unit 1 — યાદ રાખવા જેવા આંકડા',
    formula: 'Taj Nagar: 25 years, ₹21 lakh, Jan 2010 | Sitapur MGP: ₹25/week, 3500+ homes',
    note: 'Palakkad Library: Sept 2013 થી શરૂ, 1/3 મહિલા સભ્યો.',
  },
  {
    id: 'f-e2-1',
    subjectId: 'english',
    chapterId: 'e-ch2',
    title: 'Robotics ના 3 સિદ્ધાંતો',
    formula: '1) Obey Master  2) Not Harm Humans  3) Not Harm Self',
    note: 'Ram Singh-070 ની કિંમત અને Super Robots Plaza શોર્ટ નોટ માટે ખાસ.',
  },
  {
    id: 'f-e3-1',
    subjectId: 'english',
    chapterId: 'e-ch3',
    title: 'Language Functions કીવર્ડ્સ',
    formula: 'Contrast: Though/But | Reason: Because/Since | Condition: If/Unless | Time: When/As soon as',
    note: 'બોર્ડ પેપરમાં 9 ગુણના પ્રશ્નો સીધા Functions પર આધારિત હોય છે.',
  },
];

export const CHAPTER_NOTES: ChapterNote[] = [
  {
    chapterId: 'm-ch1',
    subjectId: 'maths',
    bulletPoints: [
      'વિભાજ્ય સંખ્યાના અવયવ વૃક્ષની દરેક શાખાના અંતે અવિભાજ્ય સંખ્યા મળે છે.',
      'કોઈ સંખ્યાનો અંતિમ અંક 0 થવા માટે તેના અવિભાજ્ય અવયવોમાં 2 અને 5 બંને હોવા ફરજિયાત છે.',
      '√2, √3, √5, √7 અસંમેય સંખ્યાઓ છે.',
      '1 થી મોટી દરેક પ્રાકૃતિક સંખ્યાનું અવિભાજ્ય અવયવીકરણ અનન્ય હોય છે.',
      'બે અવિભાજ્ય સંખ્યાઓનો ગુ.સા.અ. હંમેશાં 1 અને લ.સા.અ. તેમનો ગુણાકાર થાય.',
    ],
    keyTerms: [
      { term: 'અંકગણિતનું મૂળભૂત પ્રમેય', meaning: 'દરેક વિભાજ્ય સંખ્યાને તેના અવયવોના ક્રમને અવગણીને અવિભાજ્ય સંખ્યાઓના ગુણાકાર તરીકે અનન્ય રીતે લખી શકાય (સાબિતી: કાર્લ ફ્રેડરિક ગોસ).' },
      { term: 'ગુ.સા.અ. (HCF) અને લ.સા.અ. (LCM)', meaning: 'ગુ.સા.અ. = સામાન્ય અવિભાજ્ય અવયવોની નાની ઘાતનો ગુણાકાર; લ.સા.અ. = તમામ અવિભાજ્ય અવયવોની મોટી ઘાતનો ગુણાકાર.' },
      { term: 'અસંમેય સંખ્યા', meaning: 'જે સંખ્યાને p/q (q ≠ 0) સ્વરૂપે ન દર્શાવી શકાય (દા.ત. √2, √3, √5, √7, π).' },
    ],
    mindMap: {
      id: 'mm-m1',
      label: 'વાસ્તવિક સંખ્યાઓ',
      detail: 'સંમેય સંખ્યાઓ + અસંમેય સંખ્યાઓ',
      children: [
        {
          id: 'mm-m1-a',
          label: '(૧) અંકગણિતનું મૂળભૂત પ્રમેય',
          detail: 'દરેક વિભાજ્ય સંખ્યાનું અનન્ય અવિભાજ્ય અવયવીકરણ',
          children: [
            {
              id: 'mm-m1-a1',
              label: 'અવિભાજ્ય અવયવીકરણ → અવયવ વૃક્ષ',
              detail: 'દરેક શાખાના અંતે અવિભાજ્ય સંખ્યા',
              children: [
                {
                  id: 'mm-m1-a1-1',
                  label: 'ગુ.સા.અ. (નાની ઘાત)',
                  detail: 'સામાન્ય અવિભાજ્ય અવયવોના નાનામાં નાના ઘાતાંકવાળાં પદોનો ગુણાકાર',
                },
                {
                  id: 'mm-m1-a1-2',
                  label: 'લ.સા.અ. (મોટી ઘાત)',
                  detail: 'તમામ અવિભાજ્ય અવયવોના મોટામાં મોટા ઘાતાંકવાળાં પદોનો ગુણાકાર',
                },
              ],
            },
          ],
        },
        {
          id: 'mm-m1-b',
          label: '(૨) અસંમેય સંખ્યાઓ',
          detail: 'p/q સ્વરૂપમાં ન લખી શકાય તેવી સંખ્યાઓ',
          children: [
            {
              id: 'mm-m1-b1',
              label: '√p અસંમેય (જ્યાં p અવિભાજ્ય)',
              detail: 'દા.ત. √2, √3, √5, √7 (પ્રમેય 1.2 અને વિરોધાભાસની રીત)',
            },
            {
              id: 'mm-m1-b2',
              label: 'સંમેય + અસંમેય = અસંમેય',
              detail: 'સરવાળો, તફાવત, ગુણાકાર કે ભાગાકાર અસંમેય હોય (દા.ત. 5 − √3, 3 + 2√5, 7√5)',
            },
          ],
        },
      ],
    },
  },
  {
    chapterId: 'm-ch13',
    subjectId: 'maths',
    bulletPoints: [
      'બેઝિક ગણિતમાં આંકડાશાસ્ત્રનું વેઇટેજ સૌથી વધુ (આશરે 10 થી 14 ગુણ) છે — આ પ્રકરણ પાક્કું કરવાથી પાસ થવું ખૂબ સરળ બને.',
      'મધ્યક શોધવાની 3 રીત: સીધી રીત (Σfᵢxᵢ/Σfᵢ), ધારેલા મધ્યકની રીત, પદવિચલનની રીત.',
      'બહુલક માટે સૌથી મોટી આવૃત્તિ f₁, તેની ઉપર f₀ અને નીચે f₂ ઓળખતા આવડવું જોઈએ.',
      'મધ્યસ્થ શોધવા હંમેશા સંચયી આવૃત્તિ (cf) નું ખાનું બનાવી n/2 શોધો.',
    ],
    keyTerms: [
      { term: 'મધ્યકિંમત (xᵢ)', meaning: '(અધઃસીમા + ઊર્ધ્વસીમા) ÷ 2.' },
      { term: 'વર્ગલંબાઈ (h)', meaning: 'ઊર્ધ્વસીમા − અધઃસીમા.' },
    ],
    mindMap: {
      id: 'mm-m13',
      label: 'આંકડાશાસ્ત્ર (પ્રકરણ 13)',
      children: [
        {
          id: 'mm-m6-a',
          label: 'મધ્યક (x̄)',
          children: [
            { id: 'mm-m6-a1', label: 'સીધી રીત', detail: 'x̄ = Σfᵢxᵢ / Σfᵢ' },
            { id: 'mm-m6-a2', label: 'પદવિચલન', detail: 'x̄ = a + (Σfᵢuᵢ / Σfᵢ) × h' },
          ],
        },
        {
          id: 'mm-m6-b',
          label: 'બહુલક (Z)',
          detail: 'Z = l + [(f₁−f₀)/(2f₁−f₀−f₂)]×h',
        },
        {
          id: 'mm-m6-c',
          label: 'મધ્યસ્થ (M)',
          detail: 'M = l + [(n/2 − cf)/f] × h',
        },
      ],
    },
  },
  {
    chapterId: 's-ch1',
    subjectId: 'science',
    bulletPoints: [
      'દ્રવ્યસંરક્ષણના નિયમ મુજબ રાસાયણિક સમીકરણમાં બંને બાજુ પરમાણુઓની સંખ્યા સમાન હોવી જોઈએ.',
      'રાસાયણિક પ્રક્રિયાના 5 મુખ્ય પ્રકાર: સંયોગીકરણ, વિઘટન, વિસ્થાપન, દ્વિવિસ્થાપન અને ઑક્સિડેશન-રિડક્શન (રેડોક્ષ).',
      'ઑક્સિજનનો ઉમેરો અથવા હાઇડ્રોજનનો નિકાલ = ઑક્સિડેશન; તેનાથી ઊલટું = રિડક્શન.',
      'રોજિંદા જીવનમાં ઑક્સિડેશનની બે અસરો: ધાતુઓનું ક્ષારણ અને ખોરાકનું ખોરાપણું.',
    ],
    keyTerms: [
      { term: 'રેડોક્ષ પ્રક્રિયા', meaning: 'જેમાં ઑક્સિડેશન અને રિડક્શન બંને એકસાથે થાય છે.' },
      { term: 'અવક્ષેપન પ્રક્રિયા', meaning: 'જેમાં અદ્રાવ્ય અવક્ષેપ (ઘન પદાર્થ) બને છે.' },
    ],
    mindMap: {
      id: 'mm-s1',
      label: 'રાસાયણિક પ્રક્રિયાઓ',
      children: [
        {
          id: 'mm-s1-a',
          label: 'પ્રક્રિયાના પ્રકારો',
          children: [
            { id: 'mm-s1-a1', label: 'સંયોગીકરણ', detail: 'A + B → AB' },
            { id: 'mm-s1-a2', label: 'વિઘટન', detail: 'ઊષ્મીય, વિદ્યુતીય, પ્રકાશીય' },
            { id: 'mm-s1-a3', label: 'વિસ્થાપન / દ્વિવિસ્થાપન', detail: 'વધુ સક્રિય ધાતુ દ્વારા વિસ્થાપન' },
          ],
        },
        {
          id: 'mm-s1-b',
          label: 'રેડોક્ષ અને અસરો',
          children: [
            { id: 'mm-s1-b1', label: 'ક્ષારણ', detail: 'લોખંડને કાટ લાગવો' },
            { id: 'mm-s1-b2', label: 'ખોરાપણું', detail: 'નાઇટ્રોજન દ્વારા અટકાવ' },
          ],
        },
      ],
    },
  },
  {
    chapterId: 's-ch3',
    subjectId: 'science',
    bulletPoints: [
      'સજીવોનું અસ્તિત્વ ટકાવી રાખતી ચાર મુખ્ય જૈવિક ક્રિયાઓ: પોષણ, શ્વસન, વહન અને ઉત્સર્જન.',
      'મનુષ્યના પાચનતંત્રમાં ખોરાકનું સંપૂર્ણ પાચન અને શોષણ નાના આંતરડામાં (રસાંકુરો દ્વારા) થાય છે.',
      'મનુષ્યના હૃદયમાં ચાર ખંડો છે અને બેવડું પરિવહન જોવા મળે છે.',
      'મૂત્રપિંડનો રચનાત્મક અને ક્રિયાત્મક એકમ ઉત્સર્ગ એકમ (નેફ્રોન) છે.',
    ],
    keyTerms: [
      { term: 'સ્વયંપોષી પોષણ', meaning: 'લીલી વનસ્પતિ પ્રકાશસંશ્લેષણથી પોતાનો ખોરાક જાતે બનાવે.' },
      { term: 'ATP', meaning: 'કોષનું ઊર્જા ચલણ (એડિનોસાઇન ટ્રાયફોસ્ફેટ).' },
    ],
    mindMap: {
      id: 'mm-s3',
      label: 'જૈવિક ક્રિયાઓ',
      children: [
        { id: 'mm-s3-1', label: 'પોષણ', detail: 'પ્રકાશસંશ્લેષણ અને મનુષ્યનું પાચનતંત્ર' },
        { id: 'mm-s3-2', label: 'શ્વસન', detail: 'જારક (O₂ સહિત) અને અજારક (O₂ વિના)' },
        { id: 'mm-s3-3', label: 'વહન', detail: 'હૃદય (બેવડું પરિવહન), જલવાહક, અન્નવાહક' },
        { id: 'mm-s3-4', label: 'ઉત્સર્જન', detail: 'મૂત્રપિંડ અને નેફ્રોન દ્વારા ગાળણ' },
      ],
    },
  },
  {
    chapterId: 'ss-ch1',
    subjectId: 'social',
    bulletPoints: [
      'ભારતીય સંસ્કૃતિ ‘સત્, ચિત્ અને આનંદ’ નો અનુભવ કરાવનારી અને ‘વસુધૈવ કુટુમ્બકમ્’ ની ભાવના ધરાવે છે.',
      'વારસાના બે પ્રકાર: પ્રાકૃતિક વારસો (નદી, પર્વત, વન્યજીવન) અને સાંસ્કૃતિક વારસો (મંદિર, સ્તૂપ, શિલ્પ).',
      'ભારતની પ્રાચીન પ્રજાઓમાં નેગ્રીટો, ઓસ્ટ્રેલોઇડ, દ્રવિડ, મોંગોલોઇડ અને આર્યોનો સમાવેશ થાય છે.',
      'દ્રવિડોએ માતૃરૂપે દેવી (પાર્વતી) અને પિતૃરૂપે પરમાત્મા (શિવ) ની પૂજાની ભેટ આપી.',
    ],
    keyTerms: [
      { term: 'લોકમાતા', meaning: 'ભારતીય સંસ્કૃતિમાં નદીઓને આપવામાં આવેલું સન્માનજનક બિરુદ.' },
      { term: 'નોર્ડિક (આર્યો)', meaning: 'ભારતીય આર્ય સભ્યતાના નિર્માતાઓ.' },
    ],
    mindMap: {
      id: 'mm-ss1',
      label: 'ભારતનો વારસો',
      children: [
        {
          id: 'mm-ss1-a',
          label: 'પ્રાકૃતિક વારસો',
          detail: 'ભૂમિદ્રશ્યો, નદીઓ, વનસ્પતિ, વન્યજીવન',
        },
        {
          id: 'mm-ss1-b',
          label: 'સાંસ્કૃતિક વારસો',
          detail: 'ગુજરાતના સ્થળો: લોથલ, મોઢેરા, રાણીની વાવ',
        },
        {
          id: 'mm-ss1-c',
          label: 'ભારતની પ્રજાઓ',
          detail: 'નેગ્રીટો, દ્રવિડ, આર્યોનું સાંસ્કૃતિક સમન્વય',
        },
      ],
    },
  },
  {
    chapterId: 'e-ch1',
    subjectId: 'english',
    bulletPoints: [
      'Part 1 (Tracks to Taj Nagar): ગામના લોકોએ ૨૫ વર્ષની માંગણી બાદ એકતાથી ₹21 લાખ ભેગા કરી પોતાનું રેલવે સ્ટેશન બનાવ્યું.',
      'Part 2 (Sitapur’s Light): MGP (Mera Gaon Power) એ સોલાર માઇક્રો-ગ્રિડ દ્વારા ઉત્તર પ્રદેશના ગામડાઓમાં અજવાળું પાથર્યું.',
      'Part 3 (Palakkad’s Public Library): કેરળની આ લાઇબ્રેરીએ મહિલા સશક્તિકરણ (Women Empowerment) માટે અલગ યુનિટ શરૂ કર્યું.',
    ],
    keyTerms: [
      { term: 'Against the Odds', meaning: 'મુશ્કેલ પરિસ્થિતિઓ સામે લડીને સફળતા મેળવવી.' },
      { term: 'Micro-grid', meaning: 'નાના સમુદાય માટે સોલાર પેનલ આધારિત સ્થાનિક વીજ વિતરણ વ્યવસ્થા.' },
    ],
    mindMap: {
      id: 'mm-e1',
      label: 'Unit 1: Against the Odds',
      children: [
        { id: 'mm-e1-1', label: 'Taj Nagar Station', detail: 'Self-funded ₹21 lakh, opened 7 Jan 2010' },
        { id: 'mm-e1-2', label: 'Sitapur’s Light', detail: 'MGP Solar panels, ₹25/week, 2 LEDs + charging' },
        { id: 'mm-e1-3', label: 'Palakkad Library', detail: 'Women’s Unit, workshops & self-reliance' },
      ],
    },
  },
];

// Helper fallback note generator for any chapter not explicitly listed above
export function getNoteForChapter(
  chapterId: string,
  subjectId: ChapterNote['subjectId'],
  chapterTitle: string,
  shortSummary: string
): ChapterNote {
  const existing = CHAPTER_NOTES.find((n) => n.chapterId === chapterId);
  if (existing) return existing;

  return {
    chapterId,
    subjectId,
    bulletPoints: [
      `${chapterTitle} પ્રકરણનો મુખ્ય સારાંશ: ${shortSummary}`,
      'બોર્ડ પરીક્ષામાં આ પ્રકરણમાંથી વિભાગ A ના હેતુલક્ષી પ્રશ્નો અને વિભાગ B/C ના ટૂંકા-લાંબા પ્રશ્નો નિયમિત પૂછાય છે.',
      'પુનરાવર્તન વખતે પહેલા સૂત્રો/મુખ્ય શબ્દો યાદ કરો અને પછી IMP પ્રશ્નો લખીને તૈયાર કરો.',
    ],
    keyTerms: [
      { term: 'ઝડપી રિવિઝન', meaning: 'દર અઠવાડિયે આ પ્રકરણની 1 OMR ટેસ્ટ આપી ચોકસાઈ તપાસો.' },
    ],
    mindMap: {
      id: `mm-${chapterId}`,
      label: chapterTitle,
      children: [
        { id: `mm-${chapterId}-1`, label: 'મૂળભૂત ખ્યાલો', detail: shortSummary },
        { id: `mm-${chapterId}-2`, label: 'IMP પ્રશ્નો', detail: '2, 3 અને 4 ગુણના બોર્ડ પ્રશ્નોનો મહાવરો' },
        { id: `mm-${chapterId}-3`, label: 'OMR અને સૂત્રો', detail: 'હેતુલક્ષી પ્રશ્નોમાં 100% ચોકસાઈ' },
      ],
    },
  };
}
