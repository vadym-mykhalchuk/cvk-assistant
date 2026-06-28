const fs = require('fs');
const path = require('path');

const dataPath = path.join('c:/Users/Admin/Desktop/ЦВК/src/data.js');
let data = fs.readFileSync(dataPath, 'utf8');

const mockDataStr = `,
  timelines: {
    president: [
      { date: "День 1", title: { uk: "Оголошення виборів", en: "Election Announcement" }, desc: { uk: "ЦВК оголошує початок виборчого процесу.", en: "CEC announces the start of the election process." } },
      { date: "День 15-25", title: { uk: "Висунення кандидатів", en: "Candidate Nomination" }, desc: { uk: "Політичні партії та самовисуванці подають документи для реєстрації.", en: "Political parties and self-nominees submit registration documents." } },
      { date: "День 30", title: { uk: "Формування комісій", en: "Formation of Commissions" }, desc: { uk: "Створюються окружні та дільничні виборчі комісії.", en: "District and precinct election commissions are formed." } },
      { date: "День 90", title: { uk: "День голосування", en: "Voting Day" }, desc: { uk: "Громадяни роблять свій вибір на дільницях.", en: "Citizens cast their votes at polling stations." } },
      { date: "День 105", title: { uk: "Оголошення результатів", en: "Announcement of Results" }, desc: { uk: "Офіційне встановлення та публікація результатів.", en: "Official establishment and publication of results." } }
    ],
    parliament: [
      { date: "День 1", title: { uk: "Старт кампанії", en: "Campaign Start" }, desc: { uk: "Оголошення парламентських виборів.", en: "Announcement of parliamentary elections." } },
      { date: "День 20", title: { uk: "Реєстрація партій", en: "Party Registration" }, desc: { uk: "Подання списків кандидатів від партій.", en: "Submission of candidate lists from parties." } },
      { date: "День 45", title: { uk: "Передвиборча агітація", en: "Election Campaigning" }, desc: { uk: "Активна фаза агітації та дебатів.", en: "Active phase of campaigning and debates." } },
      { date: "День 60", title: { uk: "День голосування", en: "Voting Day" }, desc: { uk: "Вибори народних депутатів.", en: "Elections of people's deputies." } },
      { date: "День 75", title: { uk: "Розподіл мандатів", en: "Distribution of Mandates" }, desc: { uk: "Розподіл місць у парламенті.", en: "Distribution of seats in parliament." } }
    ],
    local: [
      { date: "Серпень", title: { uk: "Початок процесу", en: "Process Start" }, desc: { uk: "Оголошення місцевих виборів.", en: "Announcement of local elections." } },
      { date: "Вересень", title: { uk: "Реєстрація", en: "Registration" }, desc: { uk: "Реєстрація кандидатів у депутати та мери.", en: "Registration of candidates for deputies and mayors." } },
      { date: "Жовтень", title: { uk: "Голосування", en: "Voting Day" }, desc: { uk: "День місцевих виборів (остання неділя).", en: "Local elections day (last Sunday)." } },
      { date: "Листопад", title: { uk: "Встановлення результатів", en: "Establishment of Results" }, desc: { uk: "Оголошення складу місцевих рад.", en: "Announcement of local council compositions." } }
    ],
    referendum: [
      { date: "Етап 1", title: { uk: "Ініціативна група", en: "Initiative Group" }, desc: { uk: "Збір підписів громадян.", en: "Collection of citizens' signatures." } },
      { date: "Етап 2", title: { uk: "Перевірка підписів", en: "Signature Verification" }, desc: { uk: "Перевірка законності ініціативи ЦВК.", en: "Verification of the initiative's legality by the CEC." } },
      { date: "Етап 3", title: { uk: "Призначення дати", en: "Setting the Date" }, desc: { uk: "Офіційне призначення всеукраїнського референдуму.", en: "Official scheduling of the all-Ukrainian referendum." } },
      { date: "Етап 4", title: { uk: "Голосування", en: "Voting Day" }, desc: { uk: "Волевиявлення громадян.", en: "Expression of citizens' will." } }
    ]
  },
  documents: [
    { id: "d1", title: { uk: "Конституція України", en: "Constitution of Ukraine" }, type: "const", date: "1996-06-28", size: "1.2 MB", tags: { uk: "Основний закон", en: "Fundamental Law" } },
    { id: "d2", title: { uk: "Виборчий кодекс України", en: "Electoral Code of Ukraine" }, type: "code", date: "2019-12-19", size: "3.5 MB", tags: { uk: "Кодекс", en: "Code" } },
    { id: "d3", title: { uk: "Постанова ЦВК №100", en: "CEC Resolution No.100" }, type: "resolutions", date: "2023-01-15", size: "450 KB", tags: { uk: "Фінансування", en: "Financing" } },
    { id: "d4", title: { uk: "Постанова ЦВК №102", en: "CEC Resolution No.102" }, type: "resolutions", date: "2023-02-20", size: "800 KB", tags: { uk: "Реєстри", en: "Registers" } },
    { id: "d5", title: { uk: "Постанова ЦВК №150", en: "CEC Resolution No.150" }, type: "resolutions", date: "2023-05-11", size: "320 KB", tags: { uk: "Комісії", en: "Commissions" } },
    { id: "d6", title: { uk: "Постанова ЦВК №201", en: "CEC Resolution No.201" }, type: "resolutions", date: "2023-08-30", size: "600 KB", tags: { uk: "Спостерігачі", en: "Observers" } },
    { id: "d7", title: { uk: "Постанова ЦВК №245", en: "CEC Resolution No.245" }, type: "resolutions", date: "2023-10-12", size: "120 KB", tags: { uk: "Агітація", en: "Campaigning" } }
  ],
  sessions: [
    { id: "s1", date: "2024-05-10", time: "10:00", agenda: { uk: "Про підготовку до виборів в ОТГ", en: "On preparation for UTC elections" }, protocol: "№42", status: "completed" },
    { id: "s2", date: "2024-04-22", time: "11:30", agenda: { uk: "Розгляд скарг суб'єктів процесу", en: "Review of process subjects' complaints" }, protocol: "№41", status: "completed" },
    { id: "s3", date: "2024-04-05", time: "14:00", agenda: { uk: "Реєстрація офіційних спостерігачів", en: "Registration of official observers" }, protocol: "№40", status: "completed" },
    { id: "s4", date: "2024-03-18", time: "09:00", agenda: { uk: "Затвердження кошторису", en: "Approval of the budget" }, protocol: "№39", status: "completed" },
    { id: "s5", date: "2024-06-20", time: "10:00", agenda: { uk: "Планове засідання Комісії", en: "Planned Commission session" }, protocol: "В очікуванні", status: "upcoming" }
  ],
  reports: [
    { id: "r1", year: 2023, title: { uk: "Щорічний звіт ЦВК за 2023 рік", en: "Annual CEC Report for 2023" }, desc: { uk: "Звіт про діяльність у післявоєнний період.", en: "Activity report in the post-war period." } },
    { id: "r2", year: 2022, title: { uk: "Щорічний звіт ЦВК за 2022 рік", en: "Annual CEC Report for 2022" }, desc: { uk: "Звіт про збереження реєстрів.", en: "Report on register preservation." } },
    { id: "r3", year: 2021, title: { uk: "Щорічний звіт ЦВК за 2021 рік", en: "Annual CEC Report for 2021" }, desc: { uk: "Звіт про проміжні місцеві вибори.", en: "Report on intermediate local elections." } }
  ]
};`;

data = data.replace(/\]\s*\};\s*const cvkDatabase = defaultData;/, ']' + mockDataStr + '\nconst cvkDatabase = defaultData;');
fs.writeFileSync(dataPath, data, 'utf8');
console.log('Mock data patched successfully.');
