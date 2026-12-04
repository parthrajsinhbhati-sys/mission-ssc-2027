import { PaperItem } from '../types';

export const INITIAL_PAPERS: PaperItem[] = [
  // ======================== મોડેલ પેપર્સ (80 ગુણ બોર્ડ બ્લુપ્રિન્ટ) ========================
  {
    id: 'mp-maths-1',
    type: 'model',
    subjectId: 'maths',
    title: 'બેઝિક ગણિત મોડેલ પેપર — ૧ (બોર્ડ બ્લુપ્રિન્ટ 2027)',
    year: 2027,
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionName: 'વિભાગ A — હેતુલક્ષી પ્રશ્નો',
        marksInfo: '24 ગુણ (પ્રશ્ન 1 થી 24, દરેકનો 1 ગુણ)',
        questions: [
          '1. 26 અને 91 નો ગુ.સા.અ. ____ છે. (A) 7 (B) 13 (C) 26 (D) 182',
          '2. દ્વિઘાત બહુપદી x² − 5x + 6 ના શૂન્યોનો સરવાળો ____ થાય.',
          '3. ખરું કે ખોટું: ચોક્કસ ઘટનાની સંભાવના 0 હોય છે.',
          '4. સમાંતર શ્રેણી 3, 8, 13, ... નો સામાન્ય તફાવત d લખો.',
          '5. વર્ગ 20–30 ની મધ્યકિંમત ____ થાય.',
          '6. જો P(A) = 0.35 હોય, તો P(Ā) શોધો.',
        ],
      },
      {
        sectionName: 'વિભાગ B — ટૂંક જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 9 પ્રશ્નો, દરેકના 2 ગુણ)',
        questions: [
          '25. અવિભાજ્ય અવયવીકરણની રીતથી 12, 15 અને 21 નો ગુ.સા.અ. અને લ.સા.અ. શોધો.',
          '26. બહુપદી p(x) = x² + 7x + 10 ના શૂન્યો શોધો.',
          '27. આદેશની રીતે ઉકેલ શોધો: x + y = 14 અને x − y = 4.',
          '28. દ્વિઘાત સમીકરણ 2x² − 3x + 5 = 0 નો વિવેચક શોધો.',
          '29. સમાંતર શ્રેણી 2, 7, 12, ... નું 10-મું પદ શોધો.',
          '30. એક પાસાને એકવાર ઉછાળતાં અવિભાજ્ય સંખ્યા મળવાની સંભાવના શોધો.',
        ],
      },
      {
        sectionName: 'વિભાગ C — મધ્યમ જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 6 પ્રશ્નો, દરેકના 3 ગુણ)',
        questions: [
          '38. સાબિત કરો કે 3 + 2√5 અસંમેય સંખ્યા છે.',
          '39. બે સંખ્યાઓનો તફાવત 26 છે અને એક સંખ્યા બીજી કરતાં ત્રણ ગણી છે. સંખ્યાઓ શોધો.',
          '40. અવયવીકરણની રીતથી 2x² + x − 6 = 0 ના બીજ શોધો.',
          '41. સમાંતર શ્રેણી 8, 3, −2, ... ના પ્રથમ 22 પદોનો સરવાળો શોધો.',
          '42. થેલામાં 3 લાલ અને 5 કાળા દડા છે; યાદચ્છિક દડો લાલ હોય અને લાલ ન હોય તેની સંભાવના શોધો.',
        ],
      },
      {
        sectionName: 'વિભાગ D — લાંબા જવાબી પ્રશ્નો',
        marksInfo: '20 ગુણ (કોઈપણ 5 પ્રશ્નો, દરેકના 4 ગુણ)',
        questions: [
          '47. આપેલ વર્ગીકૃત માહિતીનો મધ્યક પદવિચલનની રીતથી શોધો.',
          '48. આપેલ આવૃત્તિ વિતરણનો બહુલક શોધો (વર્ગ 0-20 થી 100-120).',
          '49. જો આવૃત્તિ વિતરણનો મધ્યક 18 હોય, તો ખૂટતી આવૃત્તિ f શોધો.',
          '50. સરખી રીતે ચીપેલા 52 પત્તાંની જોડમાંથી (1) લાલ રંગનો રાજા (2) મુખમુદ્રાવાળું પત્તું (3) લાલનો ગુલામ (4) કાળીનું પત્તું મળવાની સંભાવના શોધો.',
        ],
      },
    ],
  },
  {
    id: 'mp-science-1',
    type: 'model',
    subjectId: 'science',
    title: 'વિજ્ઞાન મોડેલ પેપર — ૧ (બોર્ડ બ્લુપ્રિન્ટ 2027)',
    year: 2027,
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionName: 'વિભાગ A — હેતુલક્ષી પ્રશ્નો',
        marksInfo: '24 ગુણ (દરેકનો 1 ગુણ)',
        questions: [
          '1. શુદ્ધ પાણીની pH કિંમત ____ હોય છે.',
          '2. પ્લાસ્ટર ઑફ પેરિસનું રાસાયણિક સૂત્ર લખો.',
          '3. વનસ્પતિમાં પાણીનું વહન ____ પેશી દ્વારા થાય છે.',
          '4. લેન્સના પાવરનો SI એકમ ____ છે.',
          '5. 1 kWh = ____ જૂલ.',
        ],
      },
      {
        sectionName: 'વિભાગ B — ટૂંક જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 9 પ્રશ્નો, દરેકના 2 ગુણ)',
        questions: [
          '25. ઊષ્માક્ષેપક અને ઊષ્માશોષક પ્રક્રિયાનો તફાવત ઉદાહરણ સાથે લખો.',
          '26. જારક અને અજારક શ્વસનનો તફાવત લખો.',
          '27. વાહનોના સાઇડ મિરરમાં બહિર્ગોળ અરીસો શા માટે વપરાય છે?',
          '28. વિદ્યુત બલ્બના ફિલામેન્ટમાં ટંગસ્ટન શા માટે વપરાય છે?',
        ],
      },
      {
        sectionName: 'વિભાગ C — મધ્યમ જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 6 પ્રશ્નો, દરેકના 3 ગુણ)',
        questions: [
          '38. બેકિંગ સોડાની બનાવટ અને તેના ચાર ઉપયોગો લખો.',
          '39. ઓહ્મનો નિયમ લખી અવરોધનો SI એકમ વ્યાખ્યાયિત કરો.',
          '40. અંતર્ગોળ અરીસાના ઉપયોગો અને પ્રતિબિંબનો કિરણાકૃતિ ચાર્ટ સમજાવો.',
        ],
      },
      {
        sectionName: 'વિભાગ D — લાંબા જવાબી પ્રશ્નો',
        marksInfo: '20 ગુણ (કોઈપણ 5 પ્રશ્નો, દરેકના 4 ગુણ)',
        questions: [
          '47. મનુષ્યના હૃદયની નામનિર્દેશિત આકૃતિ દોરી બેવડું પરિવહન સમજાવો.',
          '48. દૈનિક જીવનમાં pH નું મહત્ત્વ ચાર મુદ્દા દ્વારા સમજાવો.',
          '49. ઘરેલુ વિદ્યુત પરિપથમાં સમાંતર જોડાણના ફાયદા સમજાવો.',
        ],
      },
    ],
  },
  {
    id: 'mp-social-1',
    type: 'model',
    subjectId: 'social',
    title: 'સામાજિક વિજ્ઞાન મોડેલ પેપર — ૧ (બોર્ડ બ્લુપ્રિન્ટ 2027)',
    year: 2027,
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionName: 'વિભાગ A — હેતુલક્ષી પ્રશ્નો',
        marksInfo: '24 ગુણ (દરેકનો 1 ગુણ)',
        questions: [
          '1. જોડકાં જોડો: (અ) ભરતનાટ્યમ — તમિલનાડુ, (બ) કથકલી — કેરળ.',
          '2. ભારતની રાષ્ટ્રમુદ્રામાં ____ સિંહોની આકૃતિ છે.',
          '3. ઘઉં એ ____ (ખરીફ / રવી) પાક છે.',
          '4. ભારતે ____ અર્થતંત્રની પદ્ધતિ અપનાવી છે.',
        ],
      },
      {
        sectionName: 'વિભાગ B — ટૂંક જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 9 પ્રશ્નો, દરેકના 2 ગુણ)',
        questions: [
          '25. પ્રાકૃતિક અને સાંસ્કૃતિક વારસા વચ્ચેનો તફાવત આપો.',
          '26. સંગીત રત્નાકર અને સંગીત મકરંદ ગ્રંથોનો પરિચય આપો.',
          '27. ખરીફ પાક અને રવી પાક વચ્ચેનો તફાવત લખો.',
        ],
      },
      {
        sectionName: 'વિભાગ C — મધ્યમ જવાબી પ્રશ્નો',
        marksInfo: '18 ગુણ (કોઈપણ 6 પ્રશ્નો, દરેકના 3 ગુણ)',
        questions: [
          '38. ગુજરાતના સાંસ્કૃતિક વારસાના મુખ્ય સ્થળો જણાવો.',
          '39. પાટણના પટોળાં અને ભારતની માટીકામ કલા વિશે નોંધ લખો.',
          '40. વિકાસશીલ અર્થતંત્રના કોઈપણ છ લક્ષણો સમજાવો.',
        ],
      },
      {
        sectionName: 'વિભાગ D — લાંબા જવાબી પ્રશ્નો અને નકશાપૂર્તિ',
        marksInfo: '20 ગુણ (4 ગુણના પ્રશ્નો + 4 ગુણ નકશાપૂર્તિ)',
        questions: [
          '47. ભારતીય કૃષિમાં થયેલા ટેકનિકલ અને સંસ્થાગત સુધારાઓ વિગતે સમજાવો.',
          '48. મિશ્ર અર્થતંત્રનો અર્થ અને લક્ષણો વિગતે લખો.',
          '49. ભારતના રેખાંકિત નકશામાં દર્શાવો: (1) ડાંગર ઉત્પાદક પ્રદેશ (2) કાળી જમીનનો પ્રદેશ (3) ગીર રાષ્ટ્રીય ઉદ્યાન (4) લોથલ.',
        ],
      },
    ],
  },
  {
    id: 'mp-english-1',
    type: 'model',
    subjectId: 'english',
    title: 'અંગ્રેજી (SL) મોડેલ પેપર — ૧ (બોર્ડ બ્લુપ્રિન્ટ 2027)',
    year: 2027,
    totalMarks: 80,
    durationMinutes: 180,
    sections: [
      {
        sectionName: 'Section A — Reading Comprehension & Short Notes',
        marksInfo: '17 Marks',
        questions: [
          'Read the extract from "Against the Odds" and answer the questions (1 to 10).',
          'Write a Short Note (any one, 3 marks): (1) Dream Railway Station of Taj Nagar OR (2) Ram Singh-070.',
          'True or False based on textbook units (4 marks).',
        ],
      },
      {
        sectionName: 'Section B — Poem, Supplementary & Data Reading',
        marksInfo: '19 Marks',
        questions: [
          'Read the stanza and answer the questions.',
          'Study the railway timetable / receipt data and answer the questions.',
          'Read the dialogue and answer the questions.',
        ],
      },
      {
        sectionName: 'Section C — Language Functions & Grammar',
        marksInfo: '18 Marks',
        questions: [
          'Match the Language Functions (Contrast, Reason, Time, Condition).',
          'Complete the dialogue using appropriate functions.',
          'Complete the sentences using bracketed functions and correct the errors.',
        ],
      },
      {
        sectionName: 'Section D & E — Indirect Speech, Essay, Email & Picture Description',
        marksInfo: '26 Marks',
        questions: [
          'Turn the dialogue into Indirect Speech (3 marks).',
          'Join the sentences using proper conjunctions (3 marks).',
          'Write an Essay (125 words, 6 marks): "Trees: Our Best Friends" OR "My Favourite Teacher".',
          'Write an Email to your friend describing your SSC Board Exam preparation (5 marks).',
        ],
      },
    ],
  },

  // ======================== જૂના બોર્ડ પેપર્સ (PYQs 2022–2026) ========================
  ...[2026, 2025, 2024, 2023, 2022].flatMap((year): PaperItem[] => [
    {
      id: `pyq-maths-${year}`,
      type: 'pyq',
      subjectId: 'maths',
      title: `GSEB બોર્ડ પેપર — બેઝિક ગણિત (માર્ચ ${year})`,
      year,
      totalMarks: 80,
      durationMinutes: 180,
      sections: [
        {
          sectionName: `માર્ચ ${year} — વિભાગ A (હેતુલક્ષી)`,
          marksInfo: '24 ગુણ',
          questions: [
            `• ગુ.સા.અ. અને લ.સા.અ. આધારિત 2 પ્રશ્નો (માર્ચ ${year} પેપર સેટ).`,
            '• બહુપદીના શૂન્યોનો સરવાળો અને ગુણાકાર શોધવાના પ્રશ્નો.',
            '• આંકડાશાસ્ત્ર (Z = 3M − 2x̄) અને સંભાવનાના પાયાના પ્રશ્નો.',
          ],
        },
        {
          sectionName: `માર્ચ ${year} — વિભાગ B, C અને D મુખ્ય દાખલા`,
          marksInfo: '56 ગુણ',
          questions: [
            '• આદેશ/લોપની રીતનો 2 ગુણનો દાખલો અને સમાંતર શ્રેણીનું n-મું પદ.',
            '• અસંમેય સંખ્યાની સાબિતી અને દ્વિઘાત સમીકરણના બીજ (3 ગુણ).',
            '• આંકડાશાસ્ત્ર: મધ્યક, બહુલક, મધ્યસ્થના 4 ગુણના ફરજિયાત દાખલા.',
          ],
        },
      ],
    },
    {
      id: `pyq-science-${year}`,
      type: 'pyq',
      subjectId: 'science',
      title: `GSEB બોર્ડ પેપર — વિજ્ઞાન (માર્ચ ${year})`,
      year,
      totalMarks: 80,
      durationMinutes: 180,
      sections: [
        {
          sectionName: `માર્ચ ${year} — મુખ્ય પૂછાયેલા પ્રશ્નો`,
          marksInfo: '80 ગુણ બોર્ડ પેપર સારાંશ',
          questions: [
            '• વિભાગ A: pH મૂલ્ય, રાસાયણિક સૂત્રો, SI એકમો અને જૈવિક ક્રિયાઓના 24 હેતુલક્ષી પ્રશ્નો.',
            '• વિભાગ B & C: સંયોગીકરણ/વિઘટન પ્રક્રિયા, બેકિંગ સોડાના ઉપયોગો, ઓહ્મનો નિયમ અને અરીસાના ઉપયોગો.',
            '• વિભાગ D: મનુષ્યનું હૃદય/પાચનતંત્ર આકૃતિ સહિત અને ઘરેલુ વિદ્યુત પરિપથ.',
          ],
        },
      ],
    },
    {
      id: `pyq-social-${year}`,
      type: 'pyq',
      subjectId: 'social',
      title: `GSEB બોર્ડ પેપર — સામાજિક વિજ્ઞાન (માર્ચ ${year})`,
      year,
      totalMarks: 80,
      durationMinutes: 180,
      sections: [
        {
          sectionName: `માર્ચ ${year} — મુખ્ય પૂછાયેલા પ્રશ્નો`,
          marksInfo: '80 ગુણ બોર્ડ પેપર સારાંશ',
          questions: [
            '• વિભાગ A: શાસ્ત્રીય નૃત્યોના જોડકાં, મેળાઓ, કૃષિ પાકો અને અર્થતંત્રના ક્ષેત્રો.',
            '• વિભાગ B & C: ગુજરાતનો વારસો, પાટણના પટોળાં, ખરીફ-રવી તફાવત, વિકાસશીલ અર્થતંત્રના લક્ષણો.',
            '• વિભાગ D: ભારતીય કૃષિના ટેકનિકલ-સંસ્થાગત સુધારા અને ભારતનો નકશો (4 ગુણ).',
          ],
        },
      ],
    },
    {
      id: `pyq-english-${year}`,
      type: 'pyq',
      subjectId: 'english',
      title: `GSEB બોર્ડ પેપર — અંગ્રેજી SL (માર્ચ ${year})`,
      year,
      totalMarks: 80,
      durationMinutes: 180,
      sections: [
        {
          sectionName: `March ${year} — Board Paper Overview`,
          marksInfo: '80 Marks',
          questions: [
            '• Section A: Extracts from Against the Odds & The Human Robot + Short Notes.',
            '• Section B & C: Poem comprehension, Data interpretation, Language Functions & Editing.',
            '• Section D & E: Indirect Speech, Conjunctions, Essay Writing & Email Writing.',
          ],
        },
      ],
    },
  ]),
];
