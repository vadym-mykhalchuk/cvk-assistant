// Interactive Voting Assistant - Core Database Store
// Contains all bilingual content, mock datasets, and configuration overrides

const defaultData = {
  "dictionary": {
    "uk": {
      "siteTitle": "Виборчий помічник",
      "siteSubtitle": "Незалежний студентський проєкт",
      "testModeAlert": "Сайт працює у тестовому режимі",
      "testModeTooltip": "Сервіс працює у тестовому режимі. Деякі функції можуть бути недоступні або працювати з обмеженнями.",
      "accessibilityModeBtn": "Версія для користувачів з порушеннями зору",
      "voterRouteBtn": "Мій виборчий маршрут",
      "searchPlaceholder": "Пошук по сайту...",
      "searchButton": "Пошук",
      "underConstructionTitle": "Сторінка в розробці",
      "underConstructionDesc": "Цей розділ наразі знаходиться на стадії наповнення. Будь ласка, завітайте сюди пізніше.",
      "menuHome": "Головна",
      "menuAboutCvc": "Про ЦВК",
      "menuNormative": "Нормативні акти",
      "menuElections": "Вибори і референдуми",
      "menuActivities": "Діяльність ЦВК",
      "menuPublic": "Для громадськості",
      "menuPress": "Пресцентр",
      "heroTitle": "Інтерактивний виборчий помічник",
      "heroSubtitle": "Усі інструменти для розуміння виборчого процесу просто, зрозуміло та доступно.",
      "btnStart": "Почати",
      "btnLearnMore": "Дізнатися більше",
      "howItWorksTitle": "Як працює виборчий помічник?",
      "howItWorksStep1": "Виберіть потрібний сервіс.",
      "howItWorksStep2": "Введіть необхідні дані.",
      "howItWorksStep3": "Отримайте зрозумілу інструкцію.",
      "howItWorksStep4": "Збережіть маршрут або чекліст.",
      "cardRightCheckTitle": "Перевірте своє право голосу",
      "cardRightCheckDesc": "Дізнайтесь, чи включено вас до Державного реєстру виборців.",
      "cardStationTitle": "Знайдіть свою виборчу дільницю",
      "cardStationDesc": "Введіть адресу та дізнайтесь, де ви будете голосувати.",
      "cardAboutTitle": "Про вибори",
      "cardAboutDesc": "Інформація про майбутні вибори, кандидатів, партії та важливі дати.",
      "cardLearnTitle": "Навчальна платформа",
      "cardLearnDesc": "Тести, уроки та матеріали про виборчий процес.",
      "cardChecklistTitle": "Мобільний чекліст",
      "cardChecklistDesc": "Збережіть важливі кроки та нагадування перед виборами.",
      "footerDisclaimer": "Тут зібрані навчальні приклади. Актуальні виборчі правила й дані перевіряйте на сайті ЦВК.",
      "footerContactTitle": "Звернення до ЦВК",
      "footerAddressTitle": "Адреса ЦВК",
      "footerAddress": "пл. Лесі Українки, 1, м. Київ, 01011",
      "footerPhoneTitle": "Телефон ЦВК",
      "footerEmailTitle": "Електронна пошта ЦВК",
      "footerCopyright": "© 2026 Виборчий помічник · студентський проєкт",
      "officialWebsiteCvc": "Офіційний вебсайт ЦВК",
      "rightCheckTitle": "Перевірка права голосу",
      "rightCheckSubtitle": "Дайте відповідь на кілька питань, щоб отримати персональну інструкцію.",
      "formCitizenship": "Громадянство",
      "formDOB": "Дата народження",
      "formElectionType": "Тип виборів",
      "formVotingAddress": "Поточна виборча адреса",
      "formChangedResidence": "Чи змінювали ви місце проживання?",
      "formAccessibilityRequired": "Чи потрібна допомога з доступністю на дільниці?",
      "formAccessOptions": "Яка саме допомога потрібна?",
      "accessRamp": "Пандус (для крісла колісного)",
      "accessBraille": "Трафарет Брайля (для людей з порушенням зору)",
      "accessSignLang": "Сурдопереклад",
      "accessOther": "Інше",
      "btnVerify": "Перевірити",
      "citizenshipUa": "Громадянин України",
      "citizenshipNonUa": "Не громадянин України",
      "citizenshipUnsure": "Важко відповісти",
      "electionPrez": "Президентські вибори",
      "electionParl": "Парламентські вибори",
      "electionLocal": "Місцеві вибори",
      "electionRef": "Всеукраїнський референдум",
      "electionUnsure": "Не знаю",
      "addressPlaceholder": "Введіть область, місто, вулицю або населений пункт",
      "yes": "Так",
      "no": "Ні",
      "unsure": "Не знаю",
      "ageLettersError": "Будь ласка, оберіть коректну дату народження.",
      "ageLimitError": "Дата народження не може бути в майбутньому або занадто давно.",
      "nonUaWarning": "У більшості випадків право голосу на виборах в Україні мають громадяни України. Для точного визначення потрібно перевірити норми конкретного виду виборів.",
      "under18Warning": "Для участі у більшості виборів потрібно досягти 18 років на день голосування.",
      "over18Success": "Попередньо вікова умова виконана.",
      "addressNotFoundError": "Ми не знайшли таку адресу. Перевірте написання або введіть населений пункт вручну.",
      "residenceWarning": "Вам може знадобитися уточнення або зміна виборчої адреси.",
      "checkResultPositive": "За вказаними відповідями ви попередньо можете мати право голосу. Рекомендуємо перевірити себе у Державному реєстру виборців.",
      "checkResultReview": "За вашими відповідями потрібне додаткове уточнення. Можливо, необхідно перевірити виборчу адресу або звернутися до органу ведення Державного реєстру виборців.",
      "checkResultNegative": "За вказаними відповідями ви, ймовірно, не відповідаєте одній з обов’язкових умов участі у голосуванні.",
      "btnGoToRegistry": "Перейти до перевірки у реєстрі",
      "btnFindStation": "Знайти виборчу дільницю",
      "btnAddToChecklist": "Додати в чекліст",
      "btnFindRegistryOrgan": "Знайти орган реєстру",
      "btnAskAi": "Поставити питання AI-помічнику",
      "btnSaveInstruction": "Зберегти інструкцію",
      "btnCheckOtherElection": "Перевірити інший тип виборів",
      "privacyDisclaimer": "Ми використовуємо введені дані лише для надання відповіді в межах цього сервісу. Не вводьте зайві персональні дані, якщо цього не вимагає форма.",
      "stationSearchTitle": "Знайдіть свою виборчу дільницю",
      "stationSearchSubtitle": "Введіть адресу, щоб отримати інформацію про місце голосування.",
      "lblOblast": "Область",
      "lblRayon": "Район / громада",
      "lblSettlement": "Населений пункт",
      "lblStreet": "Вулиця",
      "lblBuilding": "Будинок",
      "btnFindStationSubmit": "Знайти дільницю",
      "btnUseLocation": "Використати моє місцезнаходження",
      "btnShowMap": "Показати на карті",
      "locationDenied": "Геолокацію не дозволено. Ви можете ввести адресу вручну.",
      "stationCardTitle": "Ваша виборча дільниця",
      "modalReminderTitle": "Додати нагадування",
      "reminderDesc": "Оберіть зручний для вас спосіб нагадування про цей крок.",
      "btnGoogleCal": "Додати в Google Календар",
      "btnAppleCal": "Завантажити iCal-файл",
      "btnWebPush": "Увімкнути браузерні сповіщення",
      "pushSuccess": "Сповіщення налаштовано! Очікуйте його (демо).",
      "stationHours": "Час роботи",
      "stationAccessibility": "Доступність",
      "stationDistance": "Відстань",
      "stationRamp": "є пандус",
      "stationNoData": "немає даних",
      "stationElevator": "є підйомник / ліфт",
      "btnBuildRoute": "Побудувати маршрут",
      "btnSaveToRoute": "Зберегти в мій маршрут",
      "btnPrint": "Надрукувати",
      "btnShare": "Поділитися",
      "stationNotFound": "За вказаною адресою дільницю не знайдено. Перевірте правильність адреси або зверніться до органу ведення Державного реєстру виборців.",
      "btnTryAgain": "Спробувати ще раз",
      "btnFindContacts": "Знайти контакт відповідного органу",
      "routeTitle": "Мій виборчий маршрут",
      "routeSubtitle": "Ваш персональний шлях підготовки до голосування. Проходьте кроки та контролюйте готовність.",
      "step1": "Перевірити право голосу",
      "step2": "Перевірити виборчу адресу",
      "step3": "Знайти дільницю",
      "step4": "Підготувати документи",
      "step5": "Додати дату виборів у календар",
      "step6": "Зберегти маршрут до дільниці",
      "step7": "Ознайомитися з правилами голосування",
      "step8": "Пройти короткий тест",
      "statusNotStarted": "не почато",
      "statusInProgress": "в процесі",
      "statusCompleted": "виконано",
      "btnMarkDone": "Позначити як виконано",
      "btnMarkProgress": "Почати крок",
      "btnAddReminder": "Додати нагадування",
      "reminderAdded": "Нагадування успішно додано!",
      "aboutElectionsTitle": "Про вибори",
      "aboutElectionsSubtitle": "Базова інформація про вибори простою та доступною мовою.",
      "listenText": "Прослухати",
      "stopListenText": "Зупинити",
      "checklistTitle": "Мобільний чекліст виборця",
      "checklistSubtitle": "Простий список дій для успішної підготовки. Відзначайте виконане.",
      "addChecklistItem": "Додати пункт...",
      "btnAddItem": "Додати",
      "btnExportPdf": "Експортувати у PDF",
      "btnSendEmail": "Надіслати на email",
      "checklistSavedLocal": "Чекліст автоматично збережено на вашому пристрої.",
      "checklistExported": "Чекліст успішно експортовано у PDF!",
      "checklistEmailed": "Чекліст успішно надіслано на вашу електронну адресу!",
      "learningTitle": "Навчальна платформа",
      "learningSubtitle": "Матеріали, інтерактивні картки та тести про виборчий процес для молоді та нових виборців.",
      "lessonsTitle": "Короткі уроки",
      "cardsTitle": "Інтерактивні картки",
      "quizzesTitle": "Тести",
      "certificateTitle": "Сертифікат проходження",
      "teacherMaterials": "Матеріали для вчителів / ГО",
      "minutes": "хв",
      "flashcardQuestion": "Питання",
      "flashcardAnswer": "Відповідь",
      "flashcardFlip": "Натисніть для перегляду",
      "quizScore": "Ваш результат",
      "quizFeedbackGood": "Ви чудово розумієте базові правила виборчого процесу!",
      "quizFeedbackMedium": "Ви добре розумієте базові правила, але є деякі моменти, які варто повторити.",
      "quizFeedbackBad": "Рекомендуємо переглянути матеріали уроку ще раз та спробувати знову.",
      "btnNextLesson": "Перейти до наступного уроку",
      "btnDownloadCert": "Завантажити сертифікат",
      "teacherDesc": "Завантажуйте готові плани уроків, презентації та навчальні матеріали для проведення інтерактивних занять про вибори у школах чи громадських центрах.",
      "aiGreeting": "Вітаю! Я виборчий AI-помічник. Можу допомогти знайти дільницю, пояснити правила голосування, підказати потрібні документи або відповісти на часті питання.",
      "aiBubbleTitle": "AI-помічник",
      "aiBubblePrompt": "Потрібна допомога?\nЯ завжди поруч!",
      "aiPrompt1": "Як перевірити себе у списку виборців?",
      "aiPrompt2": "Де моя виборча дільниця?",
      "aiPrompt3": "Що робити при зміні місця проживання?",
      "aiPrompt4": "Які документи потрібні для голосування?",
      "aiPrompt5": "Як повідомити про порушення?",
      "aiPolAdviceBlocked": "Я нейтральний AI-помічник і не можу давати політичних порад, підтримувати чи оцінювати кандидатів або партії. З інформацією про кандидатів ви можете ознайомитись на офіційному сайті ЦВК.",
      "aiOutsideDomain": "Це питання виходить за межі виборчого процесу. Я можу допомогти вам із правилами голосування, дільницями чи виборчими документами.",
      "aiTyping": "AI-помічник пише...",
      "aiSendPlaceholder": "Введіть питання...",
      "btnShowInstruction": "Показати інструкцію",
      "btnFindRegistry": "Знайти орган реєстру",
      "btnGoToChecklist": "Перейти до чекліста"
    },
    "en": {
      "siteTitle": "Voter Assistant",
      "siteSubtitle": "Independent student project",
      "testModeAlert": "The site operates in test mode",
      "testModeTooltip": "The service works in test mode. Some features might be unavailable or function with limitations.",
      "accessibilityModeBtn": "Version for Visually Impaired Users",
      "voterRouteBtn": "My Voting Route",
      "searchPlaceholder": "Search site...",
      "searchButton": "Search",
      "underConstructionTitle": "Page Under Construction",
      "underConstructionDesc": "This section is currently being developed. Please check back later.",
      "menuHome": "Home",
      "menuAboutCvc": "About CEC",
      "menuNormative": "Regulations",
      "menuElections": "Elections & Referendums",
      "menuActivities": "CEC Activities",
      "menuPublic": "For Public",
      "menuPress": "Press Center",
      "heroTitle": "Interactive Voting Assistant",
      "heroSubtitle": "All the tools for understanding the election process: simple, clear, and accessible.",
      "btnStart": "Get Started",
      "btnLearnMore": "Learn More",
      "howItWorksTitle": "How does the assistant work?",
      "howItWorksStep1": "Choose the needed service.",
      "howItWorksStep2": "Input required information.",
      "howItWorksStep3": "Get an easy-to-follow guide.",
      "howItWorksStep4": "Save your route or checklist.",
      "cardRightCheckTitle": "Verify Your Voting Right",
      "cardRightCheckDesc": "Find out if you are included in the State Register of Voters.",
      "cardStationTitle": "Find Your Polling Station",
      "cardStationDesc": "Enter your address and discover where you will cast your vote.",
      "cardAboutTitle": "About Elections",
      "cardAboutDesc": "Information about upcoming elections, candidates, parties, and important dates.",
      "cardLearnTitle": "Learning Platform",
      "cardLearnDesc": "Quizzes, lessons, and educational resources regarding the voting process.",
      "cardChecklistTitle": "Mobile Checklist",
      "cardChecklistDesc": "Save important steps and reminders before the election day.",
      "footerDisclaimer": "This site contains educational examples. Check current election rules and data on the CEC website.",
      "footerContactTitle": "Public enquiries to the CEC",
      "footerAddressTitle": "CEC address",
      "footerAddress": "1 Lesya Ukrainka Sq, Kyiv, 01011",
      "footerPhoneTitle": "CEC phone number",
      "footerEmailTitle": "CEC email address",
      "footerCopyright": "© 2026 Voter Assistant · student project",
      "officialWebsiteCvc": "Official CEC Website",
      "rightCheckTitle": "Verify Voting Right",
      "rightCheckSubtitle": "Answer a few questions to receive a personalized guide.",
      "formCitizenship": "Citizenship",
      "formAge": "Age",
      "formElectionType": "Election Type",
      "formVotingAddress": "Voting Address / Registration Place",
      "formChangedResidence": "Did you change your residence recently?",
      "formAccessibilityRequired": "Do you require accessibility assistance at the station?",
      "btnVerify": "Verify",
      "citizenshipUa": "Citizen of Ukraine",
      "citizenshipNonUa": "Non-citizen of Ukraine",
      "citizenshipUnsure": "Hard to answer",
      "electionPrez": "Presidential Elections",
      "electionParl": "Parliamentary Elections",
      "electionLocal": "Local Elections",
      "electionRef": "All-Ukrainian Referendum",
      "electionUnsure": "I do not know",
      "addressPlaceholder": "Enter region, city, street or settlement",
      "yes": "Yes",
      "no": "No",
      "unsure": "I don't know",
      "ageLettersError": "Age must contain numbers only!",
      "ageLimitError": "Please enter a valid age between 0 and 120.",
      "nonUaWarning": "In most cases, only citizens of Ukraine have the right to vote in Ukrainian elections. For exact definitions, please verify specific election laws.",
      "under18Warning": "To participate in most elections, you must be 18 years of age or older on the election day.",
      "over18Success": "Preliminary age condition is met.",
      "addressNotFoundError": "We could not find this address. Please double-check spelling or enter the settlement manually.",
      "residenceWarning": "You might need to clarify or update your official voter address.",
      "checkResultPositive": "Based on your answers, you preliminarily have the right to vote. We highly recommend verifying your status in the State Register of Voters.",
      "checkResultReview": "Based on your answers, additional clarification is required. You may need to verify your voting address or contact your local State Register of Voters body.",
      "checkResultNegative": "Based on your answers, you likely do not meet one of the mandatory conditions for voting.",
      "btnGoToRegistry": "Go to Voter Registry Check",
      "btnFindStation": "Find Polling Station",
      "btnAddToChecklist": "Add to Checklist",
      "btnFindRegistryOrgan": "Find Register Body",
      "btnAskAi": "Ask the AI Assistant",
      "btnSaveInstruction": "Save Instructions",
      "btnCheckOtherElection": "Check Other Election Type",
      "privacyDisclaimer": "We use the entered data solely to compile the results. Do not enter sensitive personal data unless required.",
      "stationSearchTitle": "Find Your Polling Station",
      "stationSearchSubtitle": "Enter address details to discover your designated voting location.",
      "lblOblast": "Region / Oblast",
      "lblRayon": "District / Hromada",
      "lblSettlement": "Settlement / City",
      "lblStreet": "Street",
      "lblBuilding": "Building / House No",
      "btnFindStationSubmit": "Find Polling Station",
      "btnUseLocation": "Use My Location",
      "btnShowMap": "Show on Map",
      "locationDenied": "Location access denied. You may input the address manually.",
      "stationNoData": "no data available",
      "stationElevator": "elevator / lift available",
      "btnBuildRoute": "Build Route",
      "btnSaveToRoute": "Save to My Route",
      "btnPrint": "Print Info",
      "btnShare": "Share",
      "stationNotFound": "No polling station found at the specified address. Verify details or contact the State Register of Voters.",
      "btnTryAgain": "Try Again",
      "btnFindContacts": "Find Representative Contacts",
      "routeTitle": "My Voter Route",
      "routeSubtitle": "Your personalized preparation pathway. Track your steps and ensure full readiness.",
      "step1": "Verify voting rights",
      "step2": "Confirm voting address",
      "step3": "Find polling station",
      "step4": "Prepare required documents",
      "step5": "Add election date to calendar",
      "step6": "Save route to station",
      "step7": "Learn official rules",
      "step8": "Take a quick training test",
      "statusNotStarted": "not started",
      "statusInProgress": "in progress",
      "statusCompleted": "completed",
      "btnMarkDone": "Mark as Done",
      "btnMarkProgress": "Start Step",
      "btnAddReminder": "Add Reminder",
      "reminderAdded": "Reminder added successfully!",
      "aboutElectionsTitle": "About Elections",
      "aboutElectionsSubtitle": "Essential information regarding electoral regulations presented in simple terms.",
      "listenText": "Listen Aloud",
      "stopListenText": "Stop",
      "checklistTitle": "Mobile Voter Checklist",
      "checklistSubtitle": "A simple list of things to do before casting your ballot. Keep track of progress.",
      "addChecklistItem": "Add new task...",
      "btnAddItem": "Add",
      "btnExportPdf": "Export to PDF",
      "btnSendEmail": "Send to E-mail",
      "checklistSavedLocal": "Checklist is auto-saved on your device.",
      "checklistExported": "Checklist exported successfully to PDF!",
      "checklistEmailed": "Checklist sent successfully to your email address!",
      "learningTitle": "Learning Platform",
      "learningSubtitle": "Short courses, interactive cards, and quizzes for youth and new voters.",
      "lessonsTitle": "Short Lessons",
      "cardsTitle": "Interactive Flashcards",
      "quizzesTitle": "Quizzes",
      "certificateTitle": "Certificate of Completion",
      "teacherMaterials": "Teacher Materials / NGOs",
      "minutes": "mins",
      "flashcardQuestion": "Question",
      "flashcardAnswer": "Answer",
      "flashcardFlip": "Click to flip",
      "quizScore": "Your Score",
      "quizFeedbackGood": "Excellent! You have a great understanding of the basic election rules.",
      "quizFeedbackMedium": "Good job! You understand most concepts, but it wouldn't hurt to review again.",
      "quizFeedbackBad": "We recommend reviewing the lesson material and trying the quiz once more.",
      "btnNextLesson": "Go to Next Lesson",
      "btnDownloadCert": "Download Certificate",
      "teacherDesc": "Download pre-designed lesson plans, slides, and educational materials to host interactive democracy lessons at schools or community centers.",
      "aiGreeting": "Hello! I am your AI Voting Assistant. I can help find your station, explain voting rules, list required documents, or answer frequent election questions.",
      "aiBubbleTitle": "AI Assistant",
      "aiBubblePrompt": "Need assistance?\nI am here!",
      "aiPrompt1": "How to check my registration in the voter list?",
      "aiPrompt2": "Where is my polling station?",
      "aiPrompt3": "What if I changed my residence?",
      "aiPrompt4": "What documents are required for voting?",
      "aiPrompt5": "How to report an election violation?",
      "aiPolAdviceBlocked": "I am a politically neutral assistant. I cannot offer political advice, support, or compare candidates/parties. Detailed candidate information is hosted on the official CEC website.",
      "aiOutsideDomain": "This topic falls outside the election scope. I can help you with voting rules, location lookups, documents, or voter registration issues.",
      "aiTyping": "AI is typing...",
      "aiSendPlaceholder": "Type your question...",
      "btnShowInstruction": "Show Instructions",
      "btnFindRegistry": "Find Registry Organ",
      "btnGoToChecklist": "Go to Checklist"
    }
  },
  "pollingStations": [
    {
      "id": "station_01",
      "number": "800001",
      "oblast": "Київська",
      "rayon": "Печерський",
      "city": "Київ",
      "street": "Лесі Українки",
      "building": "1",
      "address": "м. Київ, пл. Лесі Українки, 1",
      "room": "Школа №134, Актова зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 200,
      "y": 110,
      "lat": 50.4286,
      "lng": 30.5401
    },
    {
      "id": "station_02",
      "number": "800002",
      "oblast": "Київська",
      "rayon": "Печерський",
      "city": "Київ",
      "street": "Прикладна",
      "building": "10",
      "address": "м. Київ, вул. Прикладна, 10",
      "room": "Спеціалізований ліцей №200, Спортивна зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 215,
      "y": 125,
      "lat": 50.4501,
      "lng": 30.5234
    },
    {
      "id": "station_03",
      "number": "800003",
      "oblast": "м. Київ",
      "rayon": "Шевченківський",
      "city": "Київ",
      "street": "Хрещатик",
      "building": "36",
      "address": "м. Київ, вул. Хрещатик, 36",
      "room": "Київська міська державна адміністрація, Колонна зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 205,
      "y": 118,
      "lat": 50.4485,
      "lng": 30.5218
    },
    {
      "id": "station_04",
      "number": "800004",
      "oblast": "м. Київ",
      "rayon": "Шевченківський",
      "city": "Київ",
      "street": "Берестейський",
      "building": "54",
      "address": "м. Київ, пр. Берестейський, 54",
      "room": "Київський національний економічний університет, Бібліотека",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 185,
      "y": 120,
      "lat": 50.4565,
      "lng": 30.4456
    },
    {
      "id": "station_05",
      "number": "800005",
      "oblast": "м. Київ",
      "rayon": "Дарницький",
      "city": "Київ",
      "street": "Драгоманова",
      "building": "27",
      "address": "м. Київ, вул. Михайла Драгоманова, 27",
      "room": "Гімназія №315, Спортивна зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 230,
      "y": 140,
      "lat": 50.4022,
      "lng": 30.6358
    },
    {
      "id": "station_06",
      "number": "460123",
      "oblast": "Львівська",
      "rayon": "Львівський",
      "city": "Львів",
      "street": "Шевченка",
      "building": "50",
      "address": "м. Львів, вул. Шевченка, 50",
      "room": "Будинок культури, 1-й поверх",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 60,
      "y": 130,
      "lat": 49.8397,
      "lng": 24.0297
    },
    {
      "id": "station_07",
      "number": "460124",
      "oblast": "Львівська",
      "rayon": "Львівський",
      "city": "Львів",
      "street": "Свободи",
      "building": "28",
      "address": "м. Львів, пр. Свободи, 28",
      "room": "Львівська національна опера, фоє",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 75,
      "y": 145,
      "lat": 49.8444,
      "lng": 24.0264
    },
    {
      "id": "station_08",
      "number": "511234",
      "oblast": "Одеська",
      "rayon": "Одеський",
      "city": "Одеса",
      "street": "Дерибасівська",
      "building": "12",
      "address": "м. Одеса, вул. Дерибасівська, 12",
      "room": "Приміщення школи мистецтв №1",
      "hours": "08:00 - 20:00",
      "ramp": false,
      "elevator": false,
      "accessibleEntrance": false,
      "x": 210,
      "y": 240,
      "lat": 46.4825,
      "lng": 30.7326
    },
    {
      "id": "station_09",
      "number": "511235",
      "oblast": "Одеська",
      "rayon": "Одеський",
      "city": "Одеса",
      "street": "Приморський",
      "building": "1",
      "address": "м. Одеса, Приморський бульвар, 1",
      "room": "Приміщення Палацу моряків, 1-й поверх",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 220,
      "y": 250,
      "lat": 46.4883,
      "lng": 30.7417
    },
    {
      "id": "station_10",
      "number": "630987",
      "oblast": "Харківська",
      "rayon": "Харківський",
      "city": "Харків",
      "street": "Сумська",
      "building": "40",
      "address": "м. Харків, вул. Сумська, 40",
      "room": "Харківський ліцей №6, хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 310,
      "y": 80,
      "lat": 49.9935,
      "lng": 36.2304
    },
    {
      "id": "station_11",
      "number": "630988",
      "oblast": "Харківська",
      "rayon": "Харківський",
      "city": "Харків",
      "street": "Пушкінська",
      "building": "15",
      "address": "м. Харків, вул. Пушкінська, 15",
      "room": "Національний юридичний університет, бібліотека",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 320,
      "y": 90,
      "lat": 49.9982,
      "lng": 36.2421
    },
    {
      "id": "station_12",
      "number": "120567",
      "oblast": "Дніпропетровська",
      "rayon": "Дніпровський",
      "city": "Дніпро",
      "street": "Дмитра Яворницького",
      "building": "75",
      "address": "м. Дніпро, пр. Дмитра Яворницького, 75",
      "room": "Будинок Спілок, конференц-зал",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 280,
      "y": 150,
      "lat": 48.4682,
      "lng": 35.0421
    },
    {
      "id": "station_13",
      "number": "120568",
      "oblast": "Дніпропетровська",
      "rayon": "Дніпровський",
      "city": "Дніпро",
      "street": "Набережна",
      "building": "10",
      "address": "м. Дніпро, вул. Січеславська Набережна, 10",
      "room": "Школа №23, Спортивна зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 290,
      "y": 160,
      "lat": 48.4721,
      "lng": 35.0504
    },
    {
      "id": "station_14",
      "number": "050001",
      "oblast": "Вінницька",
      "rayon": "Вінницький",
      "city": "Вінниця",
      "street": "Соборна",
      "building": "59",
      "address": "м. Вінниця, вул. Соборна, 59",
      "room": "Вінницька міська рада, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 180,
      "y": 180,
      "lat": 49.2331,
      "lng": 28.4682
    },
    {
      "id": "station_14_2",
      "number": "050002",
      "oblast": "Вінницька",
      "rayon": "Вінницький",
      "city": "Вінниця",
      "street": "Коцюбинського",
      "building": "43",
      "address": "м. Вінниця, вул. Коцюбинського, 43",
      "room": "Вінницький ліцей №30, хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 182,
      "y": 183,
      "lat": 49.2435,
      "lng": 28.4878
    },
    {
      "id": "station_15",
      "number": "070001",
      "oblast": "Волинська",
      "rayon": "Луцький",
      "city": "Луцьк",
      "street": "Лесі Українки",
      "building": "35",
      "address": "м. Луцьк, вул. Лесі Українки, 35",
      "room": "Палац культури міста Луцька, фоє",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 80,
      "y": 90,
      "lat": 50.7472,
      "lng": 25.3254
    },
    {
      "id": "station_15_2",
      "number": "070002",
      "oblast": "Волинська",
      "rayon": "Луцький",
      "city": "Луцьк",
      "street": "Волі",
      "building": "14",
      "address": "м. Луцьк, пр. Волі, 14",
      "room": "Волинський національний університет, бібліотека",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 83,
      "y": 92,
      "lat": 50.7423,
      "lng": 25.3341
    },
    {
      "id": "station_16",
      "number": "140001",
      "oblast": "Донецька",
      "rayon": "Донецький",
      "city": "Донецьк",
      "street": "Артема",
      "building": "74",
      "address": "м. Донецьк, вул. Артема, 74",
      "room": "Донецький палац молоді 'Юність', хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 370,
      "y": 180,
      "lat": 48.0159,
      "lng": 37.8028
    },
    {
      "id": "station_17",
      "number": "180001",
      "oblast": "Житомирська",
      "rayon": "Житомирський",
      "city": "Житомир",
      "street": "Михайлівська",
      "building": "4",
      "address": "м. Житомир, вул. Михайлівська, 4",
      "room": "Музична школа №1, актова зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 160,
      "y": 130,
      "lat": 50.2547,
      "lng": 28.6587
    },
    {
      "id": "station_17_2",
      "number": "180002",
      "oblast": "Житомирська",
      "rayon": "Житомирський",
      "city": "Житомир",
      "street": "Театральна",
      "building": "8",
      "address": "м. Житомир, вул. Театральна, 8",
      "room": "Центр творчості дітей та юнацтва, актова зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 162,
      "y": 133,
      "lat": 50.2505,
      "lng": 28.6534
    },
    {
      "id": "station_18",
      "number": "210001",
      "oblast": "Закарпатська",
      "rayon": "Ужгородський",
      "city": "Ужгород",
      "street": "Корзо",
      "building": "4",
      "address": "м. Ужгород, вул. Корзо, 4",
      "room": "Будинок культури, 1-й поверх",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 30,
      "y": 160,
      "lat": 48.6208,
      "lng": 22.2879
    },
    {
      "id": "station_18_2",
      "number": "210002",
      "oblast": "Закарпатська",
      "rayon": "Ужгородський",
      "city": "Ужгород",
      "street": "Народна",
      "building": "3",
      "address": "м. Ужгород, пл. Народна, 3",
      "room": "Закарпатський драмтеатр, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 33,
      "y": 162,
      "lat": 48.6241,
      "lng": 22.2965
    },
    {
      "id": "station_19",
      "number": "230001",
      "oblast": "Запорізька",
      "rayon": "Запорізький",
      "city": "Запоріжжя",
      "street": "Соборний",
      "building": "206",
      "address": "м. Запоріжжя, пр. Соборний, 206",
      "room": "Концертний зал ім. Глінки, фоє",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 310,
      "y": 190,
      "lat": 47.8388,
      "lng": 35.1396
    },
    {
      "id": "station_20",
      "number": "260001",
      "oblast": "Івано-Франківська",
      "rayon": "Івано-Франківський",
      "city": "Івано-Франківськ",
      "street": "Грушевського",
      "building": "21",
      "address": "м. Івано-Франківськ, вул. Грушевського, 21",
      "room": "Будинок Просвіти, великий зал",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 70,
      "y": 180,
      "lat": 48.9215,
      "lng": 24.7097
    },
    {
      "id": "station_21",
      "number": "350001",
      "oblast": "Кіровоградська",
      "rayon": "Кропивницький",
      "city": "Кропивницький",
      "street": "Велика Перспективна",
      "building": "41",
      "address": "м. Кропивницький, вул. Велика Перспективна, 41",
      "room": "Актова зала Кіровоградського кібернетичного коледжу",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 230,
      "y": 190,
      "lat": 48.5079,
      "lng": 32.2623
    },
    {
      "id": "station_22",
      "number": "440001",
      "oblast": "Луганська",
      "rayon": "Луганський",
      "city": "Луганськ",
      "street": "Коцюбинського",
      "building": "13",
      "address": "м. Луганськ, вул. Коцюбинського, 13",
      "room": "Будинок культури залізничників, фоє",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 390,
      "y": 140,
      "lat": 48.574,
      "lng": 39.3078
    },
    {
      "id": "station_23",
      "number": "480001",
      "oblast": "Миколаївська",
      "rayon": "Миколаївський",
      "city": "Миколаїв",
      "street": "Адміральська",
      "building": "20",
      "address": "м. Миколаїв, вул. Адміральська, 20",
      "room": "Миколаївський міський палац творчості учнів",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 220,
      "y": 220,
      "lat": 46.975,
      "lng": 31.9946
    },
    {
      "id": "station_24",
      "number": "530001",
      "oblast": "Полтавська",
      "rayon": "Полтавський",
      "city": "Полтава",
      "street": "Соборності",
      "building": "36",
      "address": "м. Полтава, вул. Соборності, 36",
      "room": "Центр культури та дозвілля, мала зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 260,
      "y": 130,
      "lat": 49.5883,
      "lng": 34.5514
    },
    {
      "id": "station_25",
      "number": "560001",
      "oblast": "Рівненська",
      "rayon": "Рівненський",
      "city": "Рівне",
      "street": "Соборна",
      "building": "12",
      "address": "м. Рівне, вул. Соборна, 12",
      "room": "Рівненський ліцей №1, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 120,
      "y": 100,
      "lat": 50.6199,
      "lng": 26.2516
    },
    {
      "id": "station_25_2",
      "number": "560002",
      "oblast": "Рівненська",
      "rayon": "Рівненський",
      "city": "Рівне",
      "street": "Чорновола",
      "building": "37",
      "address": "м. Рівне, вул. Чорновола, 37",
      "room": "Міський будинок культури, хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 122,
      "y": 105,
      "lat": 50.6135,
      "lng": 26.2582
    },
    {
      "id": "station_25_3",
      "number": "560003",
      "oblast": "Рівненська",
      "rayon": "Рівненський",
      "city": "Рівне",
      "street": "Степана Бандери",
      "building": "12",
      "address": "м. Рівне, вул. Степана Бандери, 12",
      "room": "Рівненський державний гуманітарний університет, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 125,
      "y": 102,
      "lat": 50.6162,
      "lng": 26.2705
    },
    {
      "id": "station_26",
      "number": "590001",
      "oblast": "Сумська",
      "rayon": "Сумський",
      "city": "Суми",
      "street": "Соборна",
      "building": "25",
      "address": "м. Суми, вул. Соборна, 25",
      "room": "Палац культури Сумського НВО, мала зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 270,
      "y": 90,
      "lat": 50.9077,
      "lng": 34.7981
    },
    {
      "id": "station_27",
      "number": "610001",
      "oblast": "Тернопільська",
      "rayon": "Тернопільський",
      "city": "Тернопіль",
      "street": "Листопадова",
      "building": "5",
      "address": "м. Тернопіль, вул. Листопадова, 5",
      "room": "Тернопільський художній музей, хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 100,
      "y": 130,
      "lat": 49.5535,
      "lng": 25.5948
    },
    {
      "id": "station_28",
      "number": "650001",
      "oblast": "Херсонська",
      "rayon": "Херсонський",
      "city": "Херсон",
      "street": "Перекопська",
      "building": "7",
      "address": "м. Херсон, вул. Перекопська, 7",
      "room": "Херсонський палац молоді, виставкова зала",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 250,
      "y": 230,
      "lat": 46.6354,
      "lng": 32.6169
    },
    {
      "id": "station_29",
      "number": "680001",
      "oblast": "Хмельницька",
      "rayon": "Хмельницький",
      "city": "Хмельницький",
      "street": "Проскурівська",
      "building": "30",
      "address": "м. Хмельницький, вул. Проскурівська, 30",
      "room": "Хмельницький міський будинок культури, хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 130,
      "y": 130,
      "lat": 49.423,
      "lng": 26.9871
    },
    {
      "id": "station_30",
      "number": "710001",
      "oblast": "Черкаська",
      "rayon": "Черкаський",
      "city": "Черкаси",
      "street": "Шевченка",
      "building": "249",
      "address": "м. Черкаси, бульвар Шевченка, 249",
      "room": "Палац культури 'Дружба народів', хол",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 220,
      "y": 140,
      "lat": 49.4444,
      "lng": 32.0598
    },
    {
      "id": "station_31",
      "number": "730001",
      "oblast": "Чернівецька",
      "rayon": "Чернівецький",
      "city": "Чернівці",
      "street": "Центральна",
      "building": "1",
      "address": "м. Чернівці, вул. Центральна, 1",
      "room": "Художній музей, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 90,
      "y": 170,
      "lat": 48.2921,
      "lng": 25.9358
    },
    {
      "id": "station_32",
      "number": "740001",
      "oblast": "Чернігівська",
      "rayon": "Чернігівський",
      "city": "Чернігів",
      "street": "Шевченка",
      "building": "9",
      "address": "м. Чернігів, вул. Шевченка, 9",
      "room": "Чернігівський обласний філармонійний центр, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 210,
      "y": 70,
      "lat": 51.4982,
      "lng": 31.2893
    },
    {
      "id": "station_33",
      "number": "010001",
      "oblast": "АР Крим",
      "rayon": "Сімферопольський",
      "city": "Сімферополь",
      "street": "Пушкіна",
      "building": "15",
      "address": "м. Сімферополь, вул. Пушкіна, 15",
      "room": "Кримська республіканська бібліотека ім. Франка, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": true,
      "accessibleEntrance": true,
      "x": 300,
      "y": 280,
      "lat": 44.9521,
      "lng": 34.1024
    },
    {
      "id": "station_34",
      "number": "020001",
      "oblast": "м. Севастополь",
      "rayon": "Гагарінський",
      "city": "Севастополь",
      "street": "Нахімова",
      "building": "6",
      "address": "м. Севастополь, пр. Нахімова, 6",
      "room": "Севастопольський академічний російський драматичний театр, вестибюль",
      "hours": "08:00 - 20:00",
      "ramp": true,
      "elevator": false,
      "accessibleEntrance": true,
      "x": 270,
      "y": 290,
      "lat": 44.6166,
      "lng": 33.5254
    }
  ],
  "addresses": [
    "Київ, пл. Лесі Українки, 1",
    "Київ, вул. Прикладна, 10",
    "Київ, вул. Хрещатик, 36",
    "Київ, пр. Берестейський, 54",
    "Київ, вул. Михайла Драгоманова, 27",
    "Львів, вул. Шевченка, 50",
    "Львів, пр. Свободи, 28",
    "Одеса, вул. Дерибасівська, 12",
    "Одеса, Приморський бульвар, 1",
    "Харків, вул. Сумська, 40",
    "Харків, вул. Пушкінська, 15",
    "Дніпро, пр. Дмитра Яворницького, 75",
    "Дніпро, вул. Січеславська Набережна, 10",
    "Вінниця, вул. Соборна, 59",
    "Вінниця, вул. Коцюбинського, 43",
    "Луцьк, вул. Лесі Українки, 35",
    "Луцьк, пр. Волі, 14",
    "Донецьк, вул. Артема, 74",
    "Житомир, вул. Михайлівська, 4",
    "Житомир, вул. Театральна, 8",
    "Ужгород, вул. Корзо, 4",
    "Ужгород, пл. Народна, 3",
    "Запоріжжя, пр. Соборний, 206",
    "Івано-Франківськ, вул. Грушевського, 21",
    "Кропивницький, вул. Велика Перспективна, 41",
    "Луганськ, вул. Коцюбинського, 13",
    "Миколаїв, вул. Адміральська, 20",
    "Полтава, вул. Соборності, 36",
    "Рівне, вул. Соборна, 12",
    "Рівне, вул. Чорновола, 37",
    "Рівне, вул. Степана Бандери, 12",
    "Суми, вул. Соборна, 25",
    "Тернопіль, вул. Листопадова, 5",
    "Херсон, вул. Перекопська, 7",
    "Хмельницький, вул. Проскурівська, 30",
    "Черкаси, вул. Шевченка, 249",
    "Чернівці, вул. Центральна, 1",
    "Чернігів, вул. Шевченка, 9",
    "Сімферополь, вул. Пушкіна, 15",
    "Севастополь, пр. Нахімова, 6",
    "Ужгород, вул. Корзо, 4"
  ],
  "faqList": [
    {
      "id": "faq_1",
      "category": "basic",
      "titleUk": "Що таке вибори та референдум?",
      "titleEn": "What are elections and referendums?",
      "contentUk": "Вибори — це конституційний спосіб формування вищих органів державної влади та місцевого самоврядування шляхом голосування громадян. Референдум — це прийняття законів або вирішення державних питань безпосередньо виборцями.",
      "contentEn": "Elections are a constitutional mechanism to establish legislative, executive, and local self-government bodies through popular voting. Referendums represent direct law-making or decision-making on key issues by citizens."
    },
    {
      "id": "faq_2",
      "category": "basic",
      "titleUk": "Хто має право голосу в Україні?",
      "titleEn": "Who has the right to vote in Ukraine?",
      "contentUk": "Право голосу на виборах і референдумах мають громадяни України, яким на день голосування виповнилося 18 років. Не мають права голосу громадяни, визнані судом недієздатними.",
      "contentEn": "Citizens of Ukraine who are 18 years of age or older on the election day have the right to vote in elections and referendums. Citizens declared legally incompetent by a court decree do not hold voting rights."
    },
    {
      "id": "faq_3",
      "category": "registry",
      "titleUk": "Як формується список виборців?",
      "titleEn": "How is the voter register compiled?",
      "contentUk": "Список виборців формується автоматично на основі бази даних Державного реєстру виборців (ДРВ). Кожному виборцю присвоюється постійна виборча адреса, яка відповідає зареєстрованому місцю проживання.",
      "contentEn": "The voter registry is compiled automatically based on the database of the State Register of Voters (SRV). Each voter is assigned a permanent voting address corresponding to their officially registered place of residence."
    },
    {
      "id": "faq_4",
      "category": "station",
      "titleUk": "Як знайти свою дільницю?",
      "titleEn": "How to locate your designated polling station?",
      "contentUk": "Свою виборчу дільницю можна знайти у кабінеті виборця на сайті ДРВ або скориставшись інтерактивним інструментом пошуку на нашому сайті у розділі «Знайдіть свою виборчу дільницю».",
      "contentEn": "You can find your polling station in the voter account on the official SRV website or by using our interactive search utility in the 'Find Polling Station' section of this portal."
    },
    {
      "id": "faq_5",
      "category": "docs",
      "titleUk": "Які документи потрібні в день голосування?",
      "titleEn": "Which documents are required on the election day?",
      "contentUk": "Для отримання бюлетеня на дільниці необхідно пред'явити паспорт громадянина України (у вигляді книжечки або ID-картки) або тимчасове посвідчення громадянина України.",
      "contentEn": "To obtain a ballot paper at the station, you must present a Passport of a Citizen of Ukraine (paper booklet or modern ID card) or a Temporary Certificate of a Citizen of Ukraine."
    },
    {
      "id": "faq_6",
      "category": "dayOf",
      "titleUk": "Що робити безпосередньо в день голосування?",
      "titleEn": "What to do on the election day step-by-step?",
      "contentUk": "У день голосування потрібно прийти на свою виборчу дільницю з документом, що посвідчує особу, отримати бюлетень, заповнити його особисто у кабінці та опустити до виборчої скриньки.",
      "contentEn": "On the election day, visit your designated polling station with a valid ID, sign the register, obtain the ballot paper, fill it in privately inside the booth, and drop it into the ballot box."
    },
    {
      "id": "faq_7",
      "category": "violations",
      "titleUk": "Що робити у разі виявлення порушень?",
      "titleEn": "What to do if you witness an election violation?",
      "contentUk": "Якщо ви виявили порушення (видача бюлетеня без паспорта, спроба вкинути пачку бюлетенів, агітація на дільниці), негайно зверніться до голови виборчої комісії, офіційних спостерігачів або викличте поліцію за номером 102.",
      "contentEn": "If you detect a violation (ballot issued without ID, illegal ballot box stuffing, active campaign on site), notify the polling station committee chairperson, contact official observers, or call the National Police at 102."
    }
  ],
  "learningLessons": [
    {
      "id": "lesson_1",
      "titleUk": "Як працюють вибори",
      "titleEn": "How Elections Work",
      "duration": 10,
      "descriptionUk": "Базовий курс про принципи демократичних виборів та систему голосування.",
      "descriptionEn": "A fundamental course outlining democratic election concepts and voting systems.",
      "contentUk": "Демократичні вибори базуються на кількох ключових принципах: загальне, рівне, пряме виборче право шляхом таємного голосування. Вибори є вільними: виборець сам вирішує, чи брати участь та за кого віддавати свій голос. Ніхто не має права контролювати заповнення бюлетеня або вимагати звітів про ваш голос.",
      "contentEn": "Democratic elections are founded upon core principles: universal, equal, direct voting rights exercised via secret ballot. Elections are free: voters independently decide whether to participate and whom to support. No authority can inspect your completed ballot or demand explanations for your selection.",
      "flashcards": [
        {
          "qUk": "Що таке вільні вибори?",
          "aUk": "Виборець сам вирішує, чи голосувати, без примусу чи тиску.",
          "qEn": "What are free elections?",
          "aEn": "Voters independently decide to participate without coercion or external pressure."
        },
        {
          "qUk": "Що гарантує таємне голосування?",
          "aUk": "Заповнення бюлетеня особисто у закритій кабінці без камер та спостереження.",
          "qEn": "What does secret voting guarantee?",
          "aEn": "Completing your ballot in a closed booth without cameras or observers."
        }
      ],
      "quiz": [
        {
          "type": "single",
          "questionUk": "Який принцип виборів означає, що кожен виборець має однакову кількість голосів?",
          "questionEn": "Which principle of elections means that every voter has the same number of votes?",
          "optionsUk": [
            "Загальне виборче право",
            "Рівне виборче право",
            "Пряме виборче право",
            "Таємне голосування"
          ],
          "optionsEn": [
            "Universal suffrage",
            "Equal suffrage",
            "Direct suffrage",
            "Secret ballot"
          ],
          "correctIndex": 1
        },
        {
          "type": "boolean",
          "questionUk": "Чи має право роботодавець вимагати фотографію вашого заповненого бюлетеня?",
          "questionEn": "Does an employer have the right to demand a photo of your completed ballot?",
          "correctValue": false
        }
      ]
    },
    {
      "id": "lesson_2",
      "titleUk": "Хто такий виборець",
      "titleEn": "Who is a Voter",
      "duration": 8,
      "descriptionUk": "Дізнайтеся про статус виборця в Україні, його права та обов'язки.",
      "descriptionEn": "Learn about the official voter status in Ukraine, their rights, and responsibilities.",
      "contentUk": "Виборцем в Україні є громадянин, який досяг 18-річного віку та не визнаний судом недієздатним. Кожен виборець має право: перевірити свої дані в реєстрі, змінити виборчу адресу в разі переїзду, отримати бюлетень у день виборів та зробити вільний вибір. Обов'язком виборця є повага до закону та свідомий вибір.",
      "contentEn": "A voter in Ukraine is a citizen who is 18 years of age or older and has not been declared legally incompetent. Every voter has rights: to verify their records in the register, update their address, obtain a ballot paper, and cast their vote. Responsibilities include respecting laws and making informed decisions.",
      "flashcards": [
        {
          "qUk": "З якого віку з'являється право голосу?",
          "aUk": "З 18 років на день голосування.",
          "qEn": "At what age do citizens gain voting rights?",
          "aEn": "18 years of age or older on the election day."
        },
        {
          "qUk": "Чи потрібна реєстрація для участі?",
          "aUk": "Так, виборець має бути внесений до Державного реєстру виборців.",
          "qEn": "Is registration required?",
          "aEn": "Yes, the voter must be included in the official State Register of Voters."
        }
      ],
      "quiz": [
        {
          "type": "multiple",
          "questionUk": "Які з цих умов є обов'язковими для отримання статусу виборця? (Оберіть всі правильні)",
          "questionEn": "Which conditions are mandatory to obtain voter status? (Select all that apply)",
          "optionsUk": [
            "Громадянство України",
            "Досягнення 18 років",
            "Наявність вищої освіти",
            "Дієздатність (не визнаний судом недієздатним)"
          ],
          "optionsEn": [
            "Citizenship of Ukraine",
            "Reaching 18 years of age",
            "Higher education degree",
            "Legal competence (not declared incompetent by court)"
          ],
          "correctIndexes": [
            0,
            1,
            3
          ]
        }
      ]
    },
    {
      "id": "lesson_3",
      "titleUk": "Як розпізнати порушення",
      "titleEn": "How to Spot Violations",
      "duration": 12,
      "descriptionUk": "Вчіться захищати свій голос та фіксувати спроби фальсифікацій чи тиску.",
      "descriptionEn": "Learn how to defend your vote and record attempts of pressure or electoral fraud.",
      "contentUk": "Виборчий процес має бути прозорим та чесним. Найбільш типові порушення включають: підкуп виборців (роздача грошей чи подарунків), винесення бюлетеня за межі дільниці, голосування однією особою замість іншої, фотографування бюлетеня або примус до голосування. Будь-які маніпуляції караються кримінальним або адміністративним кодексом.",
      "contentEn": "Electoral processes must remain transparent and fair. Typical violations include: vote buying (distribution of money, items, food), removing ballot papers from the station, multiple voting, photographing marked ballots, or employee coercion. Any manipulation is penalized under administrative or criminal codes.",
      "flashcards": [
        {
          "qUk": "Що таке підкуп виборців?",
          "aUk": "Надання грошей, товарів чи безкоштовних послуг в обмін на голосування за певного кандидата.",
          "qEn": "What is vote buying?",
          "aEn": "Providing cash, goods, or free services to induce a voter to support a candidate."
        },
        {
          "qUk": "Чи можна фотографувати заповнений бюлетень?",
          "aUk": "Ні, це суворо заборонено, оскільки порушує таємницю голосування.",
          "qEn": "Can you photograph a completed ballot?",
          "aEn": "No, this is strictly prohibited as it violates voting secrecy laws."
        }
      ],
      "quiz": [
        {
          "type": "single",
          "questionUk": "Що слід зробити, якщо вам пропонують гроші за голос за кандидата?",
          "questionEn": "What should you do if someone offers you money to vote for a candidate?",
          "optionsUk": [
            "Взяти гроші та проголосувати як попросили",
            "Взяти гроші, але проголосувати за свого кандидата",
            "Відмовитись та повідомити поліцію або спостерігачів",
            "Проігнорувати та піти додому"
          ],
          "optionsEn": [
            "Take the money and vote as requested",
            "Take the money but vote for your own candidate",
            "Refuse and report it to the police or official observers",
            "Ignore and go home"
          ],
          "correctIndex": 2
        },
        {
          "type": "match",
          "questionUk": "Встановіть відповідність між порушенням та його категорією:",
          "questionEn": "Match the electoral violation to its respective category:",
          "pairsUk": [
            {
              "item": "Фото заповненого бюлетеня",
              "match": "Порушення таємниці голосування"
            },
            {
              "item": "Роздача пакетів з продуктами",
              "match": "Підкуп виборців"
            },
            {
              "item": "Вкидання кількох бюлетенів",
              "match": "Фальсифікація результатів"
            }
          ],
          "pairsEn": [
            {
              "item": "Ballot photograph",
              "match": "Breach of secrecy"
            },
            {
              "item": "Food parcel distribution",
              "match": "Vote buying"
            },
            {
              "item": "Multiple ballots stuffed",
              "match": "Results manipulation"
            }
          ]
        }
      ]
    }
  ],
  "aiKnowledgeBase": [
    {
      "keywords": [
        "реєстр",
        "список виборців",
        "кабінет виборця",
        "перевірити",
        "registry",
        "list",
        "check myself"
      ],
      "uk": {
        "reply": "Щоб перевірити себе у списку виборців, ви можете скористатися розділом «Перевірте своє право голосу» на нашому сайті або зайти в особистий кабінет виборця на офіційному порталі Державного реєстру виборців (drv.gov.ua).",
        "source": "Закон України «Про Державний реєстр виборців», стаття 19.",
        "actionBtn": "right-check"
      },
      "en": {
        "reply": "To verify your registration in the voter list, you can use the 'Verify Your Voting Right' tool on our website or log into your personal voter account on the official State Register of Voters portal (drv.gov.ua).",
        "source": "Law of Ukraine 'On the State Register of Voters', Article 19.",
        "actionBtn": "right-check"
      }
    },
    {
      "keywords": [
        "дільниця",
        "де голосувати",
        "знайти дільницю",
        "station",
        "where to vote",
        "polling station"
      ],
      "uk": {
        "reply": "Знайти свою виборчу дільницю можна за вашою виборчою адресою (реєстрацією). На нашому сайті є спеціальний інструмент «Знайдіть свою виборчу дільницю», де ви можете ввести адресу та побачити інформацію про приміщення, час роботи та доступність.",
        "source": "Виборчий кодекс України, стаття 19-21.",
        "actionBtn": "station"
      },
      "en": {
        "reply": "You can locate your polling station based on your official registration address. Use the interactive 'Find Polling Station' page on this website to view coordinates, rooms, working hours, and accessibility parameters.",
        "source": "Electoral Code of Ukraine, Articles 19-21.",
        "actionBtn": "station"
      }
    },
    {
      "keywords": [
        "місце проживання",
        "зміна проживання",
        "зміна адреси",
        "переїзд",
        "residence",
        "changed residence",
        "moved"
      ],
      "uk": {
        "reply": "Якщо ви змінили місце проживання, вам необхідно оновити виборчу адресу. Це можна зробити, звернувшись із заявою та паспортом до органу ведення Державного реєстру виборців за новою адресою або онлайн через кабінет виборця з електронним підписом.",
        "source": "Постанова ЦВК № 103 від 18.05.2020.",
        "actionBtn": "checklist"
      },
      "en": {
        "reply": "If you have changed your place of residence, you must update your voting address. File an application alongside your passport with the local SRV representative body at your new location, or request it online via the SRV portal using an electronic signature.",
        "source": "CEC Resolution No. 103 dated May 18, 2020.",
        "actionBtn": "checklist"
      }
    },
    {
      "keywords": [
        "документи",
        "паспорт",
        "id",
        "які документи",
        "documents",
        "passport",
        "id card",
        "what docs"
      ],
      "uk": {
        "reply": "Для голосування вам потрібен оригінал документа, що підтверджує громадянство України: звичайний паспорт (книжечка), пластикова ID-картка або тимчасове посвідчення громадянина України. Електронний паспорт у додатку «Дія» на дільниці може не прийматися через відсутність зчитувачів у членів ДВК, тому обов'язково майте фізичний документ.",
        "source": "Виборчий кодекс України, стаття 76.",
        "actionBtn": "route"
      },
      "en": {
        "reply": "To cast your vote, you need to present an original document verifying citizenship: a paper passport booklet, a plastic ID card, or a temporary citizen certificate. Digital passports in the 'Diia' mobile app might not be accepted at all stations due to the lack of scanning hardware, so always bring a physical document.",
        "source": "Electoral Code of Ukraine, Article 76.",
        "actionBtn": "route"
      }
    },
    {
      "keywords": [
        "порушення",
        "скарга",
        "поліція",
        "фальсифікація",
        "violation",
        "fraud",
        "police",
        "report"
      ],
      "uk": {
        "reply": "При виявленні виборчих порушень (спроба видати бюлетень без паспорта, агітація в день виборів, підкуп тощо) зафіксуйте цей факт на фото або відео (за межами кабінки), повідомте спостерігачів, голову комісії та зверніться до поліції за номером 102.",
        "source": "Кримінальний кодекс України, стаття 157-160.",
        "actionBtn": "checklist"
      },
      "en": {
        "reply": "If you witness an election violation (e.g. ballot issued without physical ID, illegal campaign in progress, vote buying), document the occurrence (photograph/video outside the booth), alert observers or the committee head, and call the police at 102.",
        "source": "Criminal Code of Ukraine, Articles 157-160.",
        "actionBtn": "checklist"
      }
    },
    {
      "keywords": [
        "таке",
        "вибори",
        "референдум",
        "що таке вибори та референдум",
        "what",
        "are",
        "elections",
        "and",
        "referendums",
        "what are elections and referendums"
      ],
      "uk": {
        "reply": "Вибори — це конституційний спосіб формування вищих органів державної влади та місцевого самоврядування шляхом голосування громадян. Референдум — це прийняття законів або вирішення державних питань безпосередньо виборцями.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "Elections are a constitutional mechanism to establish legislative, executive, and local self-government bodies through popular voting. Referendums represent direct law-making or decision-making on key issues by citizens.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "хто",
        "має",
        "право",
        "голосу",
        "україні",
        "хто має право голосу в україні",
        "хто може голосувати",
        "чи можу я голосувати",
        "вік голосування",
        "who",
        "has",
        "the",
        "right",
        "vote",
        "ukraine",
        "who has the right to vote in ukraine"
      ],
      "uk": {
        "reply": "Право голосу на виборах і референдумах мають громадяни України, яким на день голосування виповнилося 18 років. Не мають права голосу громадяни, визнані судом недієздатними.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "Citizens of Ukraine who are 18 years of age or older on the election day have the right to vote in elections and referendums. Citizens declared legally incompetent by a court decree do not hold voting rights.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "формується",
        "список",
        "виборців",
        "як формується список виборців",
        "how",
        "the",
        "voter",
        "register",
        "compiled",
        "how is the voter register compiled"
      ],
      "uk": {
        "reply": "Список виборців формується автоматично на основі бази даних Державного реєстру виборців (ДРВ). Кожному виборцю присвоюється постійна виборча адреса, яка відповідає зареєстрованому місцю проживання.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "The voter registry is compiled automatically based on the database of the State Register of Voters (SRV). Each voter is assigned a permanent voting address corresponding to their officially registered place of residence.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "знайти",
        "свою",
        "дільницю",
        "як знайти свою дільницю",
        "how",
        "locate",
        "your",
        "designated",
        "polling",
        "station",
        "how to locate your designated polling station"
      ],
      "uk": {
        "reply": "Свою виборчу дільницю можна знайти у кабінеті виборця на сайті ДРВ або скориставшись інтерактивним інструментом пошуку на нашому сайті у розділі «Знайдіть свою виборчу дільницю».",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "You can find your polling station in the voter account on the official SRV website or by using our interactive search utility in the 'Find Polling Station' section of this portal.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "які",
        "документи",
        "потрібні",
        "день",
        "голосування",
        "які документи потрібні в день голосування",
        "which",
        "documents",
        "are",
        "required",
        "the",
        "election",
        "day",
        "which documents are required on the election day"
      ],
      "uk": {
        "reply": "Для отримання бюлетеня на дільниці необхідно пред'явити паспорт громадянина України (у вигляді книжечки або ID-картки) або тимчасове посвідчення громадянина України.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "To obtain a ballot paper at the station, you must present a Passport of a Citizen of Ukraine (paper booklet or modern ID card) or a Temporary Certificate of a Citizen of Ukraine.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "робити",
        "безпосередньо",
        "день",
        "голосування",
        "що робити безпосередньо в день голосування",
        "what",
        "the",
        "election",
        "day",
        "step-by-step",
        "what to do on the election day step-by-step"
      ],
      "uk": {
        "reply": "У день голосування потрібно прийти на свою виборчу дільницю з документом, що посвідчує особу, отримати бюлетень, заповнити його особисто у кабінці та опустити до виборчої скриньки.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "On the election day, visit your designated polling station with a valid ID, sign the register, obtain the ballot paper, fill it in privately inside the booth, and drop it into the ballot box.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    },
    {
      "keywords": [
        "робити",
        "разі",
        "виявлення",
        "порушень",
        "що робити у разі виявлення порушень",
        "what",
        "you",
        "witness",
        "election",
        "violation",
        "what to do if you witness an election violation"
      ],
      "uk": {
        "reply": "Якщо ви виявили порушення (видача бюлетеня без паспорта, спроба вкинути пачку бюлетенів, агітація на дільниці), негайно зверніться до голови виборчої комісії, офіційних спостерігачів або викличте поліцію за номером 102.",
        "source": "Інформаційна база ЦВК",
        "actionBtn": "about"
      },
      "en": {
        "reply": "If you detect a violation (ballot issued without ID, illegal ballot box stuffing, active campaign on site), notify the polling station committee chairperson, contact official observers, or call the National Police at 102.",
        "source": "CEC Information Base",
        "actionBtn": "about"
      }
    }
  ],
  "timelines": {
    "president": [
      {
        "date": "День 1",
        "title": {
          "uk": "Оголошення виборів",
          "en": "Election Announcement"
        },
        "desc": {
          "uk": "ЦВК оголошує початок виборчого процесу.",
          "en": "CEC announces the start of the election process."
        }
      },
      {
        "date": "День 15-25",
        "title": {
          "uk": "Висунення кандидатів",
          "en": "Candidate Nomination"
        },
        "desc": {
          "uk": "Політичні партії та самовисуванці подають документи для реєстрації.",
          "en": "Political parties and self-nominees submit registration documents."
        }
      },
      {
        "date": "День 30",
        "title": {
          "uk": "Формування комісій",
          "en": "Formation of Commissions"
        },
        "desc": {
          "uk": "Створюються окружні та дільничні виборчі комісії.",
          "en": "District and precinct election commissions are formed."
        }
      },
      {
        "date": "День 90",
        "title": {
          "uk": "День голосування",
          "en": "Voting Day"
        },
        "desc": {
          "uk": "Громадяни роблять свій вибір на дільницях.",
          "en": "Citizens cast their votes at polling stations."
        }
      },
      {
        "date": "День 105",
        "title": {
          "uk": "Оголошення результатів",
          "en": "Announcement of Results"
        },
        "desc": {
          "uk": "Офіційне встановлення та публікація результатів.",
          "en": "Official establishment and publication of results."
        }
      }
    ],
    "parliament": [
      {
        "date": "День 1",
        "title": {
          "uk": "Старт кампанії",
          "en": "Campaign Start"
        },
        "desc": {
          "uk": "Оголошення парламентських виборів.",
          "en": "Announcement of parliamentary elections."
        }
      },
      {
        "date": "День 20",
        "title": {
          "uk": "Реєстрація партій",
          "en": "Party Registration"
        },
        "desc": {
          "uk": "Подання списків кандидатів від партій.",
          "en": "Submission of candidate lists from parties."
        }
      },
      {
        "date": "День 45",
        "title": {
          "uk": "Передвиборча агітація",
          "en": "Election Campaigning"
        },
        "desc": {
          "uk": "Активна фаза агітації та дебатів.",
          "en": "Active phase of campaigning and debates."
        }
      },
      {
        "date": "День 60",
        "title": {
          "uk": "День голосування",
          "en": "Voting Day"
        },
        "desc": {
          "uk": "Вибори народних депутатів.",
          "en": "Elections of people's deputies."
        }
      },
      {
        "date": "День 75",
        "title": {
          "uk": "Розподіл мандатів",
          "en": "Distribution of Mandates"
        },
        "desc": {
          "uk": "Розподіл місць у парламенті.",
          "en": "Distribution of seats in parliament."
        }
      }
    ],
    "local": [
      {
        "date": "Серпень",
        "title": {
          "uk": "Початок процесу",
          "en": "Process Start"
        },
        "desc": {
          "uk": "Оголошення місцевих виборів.",
          "en": "Announcement of local elections."
        }
      },
      {
        "date": "Вересень",
        "title": {
          "uk": "Реєстрація",
          "en": "Registration"
        },
        "desc": {
          "uk": "Реєстрація кандидатів у депутати та мери.",
          "en": "Registration of candidates for deputies and mayors."
        }
      },
      {
        "date": "Жовтень",
        "title": {
          "uk": "Голосування",
          "en": "Voting Day"
        },
        "desc": {
          "uk": "День місцевих виборів (остання неділя).",
          "en": "Local elections day (last Sunday)."
        }
      },
      {
        "date": "Листопад",
        "title": {
          "uk": "Встановлення результатів",
          "en": "Establishment of Results"
        },
        "desc": {
          "uk": "Оголошення складу місцевих рад.",
          "en": "Announcement of local council compositions."
        }
      }
    ],
    "referendum": [
      {
        "date": "Етап 1",
        "title": {
          "uk": "Ініціативна група",
          "en": "Initiative Group"
        },
        "desc": {
          "uk": "Збір підписів громадян.",
          "en": "Collection of citizens' signatures."
        }
      },
      {
        "date": "Етап 2",
        "title": {
          "uk": "Перевірка підписів",
          "en": "Signature Verification"
        },
        "desc": {
          "uk": "Перевірка законності ініціативи ЦВК.",
          "en": "Verification of the initiative's legality by the CEC."
        }
      },
      {
        "date": "Етап 3",
        "title": {
          "uk": "Призначення дати",
          "en": "Setting the Date"
        },
        "desc": {
          "uk": "Офіційне призначення всеукраїнського референдуму.",
          "en": "Official scheduling of the all-Ukrainian referendum."
        }
      },
      {
        "date": "Етап 4",
        "title": {
          "uk": "Голосування",
          "en": "Voting Day"
        },
        "desc": {
          "uk": "Волевиявлення громадян.",
          "en": "Expression of citizens' will."
        }
      }
    ]
  },
  "documents": [
    {
      "id": "d1",
      "title": {
        "uk": "Конституція України",
        "en": "Constitution of Ukraine"
      },
      "type": "constitution",
      "date": "1996-06-28",
      "size": "1.2 MB",
      "tags": {
        "uk": "Основний закон",
        "en": "Fundamental Law"
      }
    },
    {
      "id": "d2",
      "title": {
        "uk": "Виборчий кодекс України",
        "en": "Electoral Code of Ukraine"
      },
      "type": "code",
      "date": "2019-12-19",
      "size": "3.5 MB",
      "tags": {
        "uk": "Кодекс",
        "en": "Code"
      }
    },
    {
      "id": "d28",
      "title": {
        "uk": "Постанова ЦВК №1",
        "en": "CEC Resolution No.1"
      },
      "type": "resolutions",
      "date": "2019-12-31",
      "size": "3.9 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d36",
      "title": {
        "uk": "Постанова ЦВК №1",
        "en": "CEC Resolution No.1"
      },
      "type": "resolutions",
      "date": "2020-01-12",
      "size": "2.4 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d18",
      "title": {
        "uk": "Постанова ЦВК №2",
        "en": "CEC Resolution No.2"
      },
      "type": "resolutions",
      "date": "2020-01-19",
      "size": "1.9 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d51",
      "title": {
        "uk": "Постанова ЦВК №3",
        "en": "CEC Resolution No.3"
      },
      "type": "resolutions",
      "date": "2020-03-31",
      "size": "1.7 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d33",
      "title": {
        "uk": "Постанова ЦВК №4",
        "en": "CEC Resolution No.4"
      },
      "type": "resolutions",
      "date": "2020-04-21",
      "size": "3.3 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d37",
      "title": {
        "uk": "Постанова ЦВК №5",
        "en": "CEC Resolution No.5"
      },
      "type": "resolutions",
      "date": "2020-05-14",
      "size": "3.4 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d24",
      "title": {
        "uk": "Постанова ЦВК №6",
        "en": "CEC Resolution No.6"
      },
      "type": "resolutions",
      "date": "2020-06-09",
      "size": "3.5 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d20",
      "title": {
        "uk": "Постанова ЦВК №7",
        "en": "CEC Resolution No.7"
      },
      "type": "resolutions",
      "date": "2020-08-09",
      "size": "5.0 MB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо фінансування під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding financing during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d38",
      "title": {
        "uk": "Постанова ЦВК №8",
        "en": "CEC Resolution No.8"
      },
      "type": "resolutions",
      "date": "2020-09-02",
      "size": "1.1 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d43",
      "title": {
        "uk": "Постанова ЦВК №9",
        "en": "CEC Resolution No.9"
      },
      "type": "resolutions",
      "date": "2020-09-21",
      "size": "1.6 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d14",
      "title": {
        "uk": "Постанова ЦВК №1",
        "en": "CEC Resolution No.1"
      },
      "type": "resolutions",
      "date": "2021-02-02",
      "size": "614 KB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d40",
      "title": {
        "uk": "Постанова ЦВК №2",
        "en": "CEC Resolution No.2"
      },
      "type": "resolutions",
      "date": "2021-02-19",
      "size": "3.5 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d15",
      "title": {
        "uk": "Постанова ЦВК №3",
        "en": "CEC Resolution No.3"
      },
      "type": "resolutions",
      "date": "2021-03-01",
      "size": "4.6 MB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо фінансування під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding financing during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d21",
      "title": {
        "uk": "Постанова ЦВК №4",
        "en": "CEC Resolution No.4"
      },
      "type": "resolutions",
      "date": "2021-03-06",
      "size": "2.2 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d52",
      "title": {
        "uk": "Постанова ЦВК №5",
        "en": "CEC Resolution No.5"
      },
      "type": "resolutions",
      "date": "2021-03-07",
      "size": "922 KB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d46",
      "title": {
        "uk": "Постанова ЦВК №6",
        "en": "CEC Resolution No.6"
      },
      "type": "resolutions",
      "date": "2021-04-06",
      "size": "3.4 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d53",
      "title": {
        "uk": "Постанова ЦВК №7",
        "en": "CEC Resolution No.7"
      },
      "type": "resolutions",
      "date": "2021-05-21",
      "size": "3.6 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d34",
      "title": {
        "uk": "Постанова ЦВК №8",
        "en": "CEC Resolution No.8"
      },
      "type": "resolutions",
      "date": "2021-08-24",
      "size": "4.0 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d57",
      "title": {
        "uk": "Постанова ЦВК №9",
        "en": "CEC Resolution No.9"
      },
      "type": "resolutions",
      "date": "2021-11-02",
      "size": "4.7 MB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d55",
      "title": {
        "uk": "Постанова ЦВК №10",
        "en": "CEC Resolution No.10"
      },
      "type": "resolutions",
      "date": "2021-11-06",
      "size": "410 KB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d29",
      "title": {
        "uk": "Постанова ЦВК №11",
        "en": "CEC Resolution No.11"
      },
      "type": "resolutions",
      "date": "2021-11-14",
      "size": "5.0 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d41",
      "title": {
        "uk": "Постанова ЦВК №12",
        "en": "CEC Resolution No.12"
      },
      "type": "resolutions",
      "date": "2021-11-17",
      "size": "3.7 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d48",
      "title": {
        "uk": "Постанова ЦВК №13",
        "en": "CEC Resolution No.13"
      },
      "type": "resolutions",
      "date": "2021-11-25",
      "size": "4.2 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d56",
      "title": {
        "uk": "Постанова ЦВК №14",
        "en": "CEC Resolution No.14"
      },
      "type": "resolutions",
      "date": "2021-11-27",
      "size": "3.8 MB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d59",
      "title": {
        "uk": "Постанова ЦВК №15",
        "en": "CEC Resolution No.15"
      },
      "type": "resolutions",
      "date": "2021-12-08",
      "size": "205 KB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d58",
      "title": {
        "uk": "Постанова ЦВК №1",
        "en": "CEC Resolution No.1"
      },
      "type": "resolutions",
      "date": "2022-02-23",
      "size": "2.2 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d35",
      "title": {
        "uk": "Постанова ЦВК №2",
        "en": "CEC Resolution No.2"
      },
      "type": "resolutions",
      "date": "2022-02-25",
      "size": "4.1 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d10",
      "title": {
        "uk": "Постанова ЦВК №3",
        "en": "CEC Resolution No.3"
      },
      "type": "resolutions",
      "date": "2022-05-11",
      "size": "1.6 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d22",
      "title": {
        "uk": "Постанова ЦВК №4",
        "en": "CEC Resolution No.4"
      },
      "type": "resolutions",
      "date": "2022-05-22",
      "size": "922 KB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d26",
      "title": {
        "uk": "Постанова ЦВК №5",
        "en": "CEC Resolution No.5"
      },
      "type": "resolutions",
      "date": "2022-05-25",
      "size": "3.2 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d60",
      "title": {
        "uk": "Постанова ЦВК №6",
        "en": "CEC Resolution No.6"
      },
      "type": "resolutions",
      "date": "2022-09-13",
      "size": "1.0 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d31",
      "title": {
        "uk": "Постанова ЦВК №7",
        "en": "CEC Resolution No.7"
      },
      "type": "resolutions",
      "date": "2022-12-11",
      "size": "2.2 MB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d45",
      "title": {
        "uk": "Постанова ЦВК №1",
        "en": "CEC Resolution No.1"
      },
      "type": "resolutions",
      "date": "2023-01-04",
      "size": "307 KB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d3",
      "title": {
        "uk": "Постанова ЦВК №2",
        "en": "CEC Resolution No.2"
      },
      "type": "resolutions",
      "date": "2023-01-15",
      "size": "450 KB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      }
    },
    {
      "id": "d25",
      "title": {
        "uk": "Постанова ЦВК №3",
        "en": "CEC Resolution No.3"
      },
      "type": "resolutions",
      "date": "2023-02-07",
      "size": "2.4 MB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d4",
      "title": {
        "uk": "Постанова ЦВК №4",
        "en": "CEC Resolution No.4"
      },
      "type": "resolutions",
      "date": "2023-02-20",
      "size": "800 KB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      }
    },
    {
      "id": "d30",
      "title": {
        "uk": "Постанова ЦВК №5",
        "en": "CEC Resolution No.5"
      },
      "type": "resolutions",
      "date": "2023-04-20",
      "size": "0 KB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d5",
      "title": {
        "uk": "Постанова ЦВК №6",
        "en": "CEC Resolution No.6"
      },
      "type": "resolutions",
      "date": "2023-05-11",
      "size": "320 KB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      }
    },
    {
      "id": "d39",
      "title": {
        "uk": "Постанова ЦВК №7",
        "en": "CEC Resolution No.7"
      },
      "type": "resolutions",
      "date": "2023-06-18",
      "size": "922 KB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d32",
      "title": {
        "uk": "Постанова ЦВК №8",
        "en": "CEC Resolution No.8"
      },
      "type": "resolutions",
      "date": "2023-06-20",
      "size": "3.2 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d12",
      "title": {
        "uk": "Постанова ЦВК №9",
        "en": "CEC Resolution No.9"
      },
      "type": "resolutions",
      "date": "2023-06-21",
      "size": "3.4 MB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо фінансування під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding financing during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d44",
      "title": {
        "uk": "Постанова ЦВК №10",
        "en": "CEC Resolution No.10"
      },
      "type": "resolutions",
      "date": "2023-06-24",
      "size": "3.2 MB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо фінансування під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding financing during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d47",
      "title": {
        "uk": "Постанова ЦВК №11",
        "en": "CEC Resolution No.11"
      },
      "type": "resolutions",
      "date": "2023-07-10",
      "size": "2.3 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d17",
      "title": {
        "uk": "Постанова ЦВК №12",
        "en": "CEC Resolution No.12"
      },
      "type": "resolutions",
      "date": "2023-07-31",
      "size": "3.1 MB",
      "tags": {
        "uk": "Фінансування",
        "en": "Financing"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо фінансування під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding financing during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d11",
      "title": {
        "uk": "Постанова ЦВК №13",
        "en": "CEC Resolution No.13"
      },
      "type": "resolutions",
      "date": "2023-08-21",
      "size": "410 KB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d16",
      "title": {
        "uk": "Постанова ЦВК №14",
        "en": "CEC Resolution No.14"
      },
      "type": "resolutions",
      "date": "2023-08-21",
      "size": "1.3 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d6",
      "title": {
        "uk": "Постанова ЦВК №15",
        "en": "CEC Resolution No.15"
      },
      "type": "resolutions",
      "date": "2023-08-30",
      "size": "600 KB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      }
    },
    {
      "id": "d23",
      "title": {
        "uk": "Постанова ЦВК №16",
        "en": "CEC Resolution No.16"
      },
      "type": "resolutions",
      "date": "2023-09-01",
      "size": "3.0 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d54",
      "title": {
        "uk": "Постанова ЦВК №17",
        "en": "CEC Resolution No.17"
      },
      "type": "resolutions",
      "date": "2023-09-26",
      "size": "4.6 MB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо агітація під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding campaigning during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d42",
      "title": {
        "uk": "Постанова ЦВК №18",
        "en": "CEC Resolution No.18"
      },
      "type": "resolutions",
      "date": "2023-10-03",
      "size": "1.4 MB",
      "tags": {
        "uk": "Комісії",
        "en": "Commissions"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо комісії під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding commissions during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d7",
      "title": {
        "uk": "Постанова ЦВК №19",
        "en": "CEC Resolution No.19"
      },
      "type": "resolutions",
      "date": "2023-10-12",
      "size": "120 KB",
      "tags": {
        "uk": "Агітація",
        "en": "Campaigning"
      }
    },
    {
      "id": "d50",
      "title": {
        "uk": "Постанова ЦВК №20",
        "en": "CEC Resolution No.20"
      },
      "type": "resolutions",
      "date": "2023-10-31",
      "size": "2.8 MB",
      "tags": {
        "uk": "Реєстри",
        "en": "Registers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо реєстри під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding registers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d27",
      "title": {
        "uk": "Постанова ЦВК №21",
        "en": "CEC Resolution No.21"
      },
      "type": "resolutions",
      "date": "2023-11-03",
      "size": "3.1 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d13",
      "title": {
        "uk": "Постанова ЦВК №22",
        "en": "CEC Resolution No.22"
      },
      "type": "resolutions",
      "date": "2023-12-05",
      "size": "3.0 MB",
      "tags": {
        "uk": "Загальні",
        "en": "General"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо загальні під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding general during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d49",
      "title": {
        "uk": "Постанова ЦВК №23",
        "en": "CEC Resolution No.23"
      },
      "type": "resolutions",
      "date": "2023-12-05",
      "size": "307 KB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    },
    {
      "id": "d19",
      "title": {
        "uk": "Постанова ЦВК №24",
        "en": "CEC Resolution No.24"
      },
      "type": "resolutions",
      "date": "2023-12-10",
      "size": "3.3 MB",
      "tags": {
        "uk": "Спостерігачі",
        "en": "Observers"
      },
      "text": {
        "uk": "Ця постанова регулює питання щодо спостерігачі під час виборчого процесу. Документ містить детальні інструкції та нормативи.",
        "en": "This resolution regulates issues regarding observers during the electoral process. The document contains detailed instructions."
      }
    }
  ],
  "sessions": [
    {
      "id": "s28",
      "date": "2023-01-01",
      "time": "11:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№1",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s12",
      "date": "2023-01-21",
      "time": "12:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№2",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s35",
      "date": "2023-01-21",
      "time": "10:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№3",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s56",
      "date": "2023-01-26",
      "time": "16:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№4",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s42",
      "date": "2023-02-19",
      "time": "16:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№5",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s22",
      "date": "2023-03-15",
      "time": "13:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№6",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s11",
      "date": "2023-03-22",
      "time": "10:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№7",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s27",
      "date": "2023-04-01",
      "time": "11:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№8",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s58",
      "date": "2023-04-06",
      "time": "14:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№9",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s19",
      "date": "2023-04-07",
      "time": "13:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№10",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s52",
      "date": "2023-04-13",
      "time": "16:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№11",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s53",
      "date": "2023-04-18",
      "time": "11:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№12",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s54",
      "date": "2023-04-26",
      "time": "10:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№13",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s50",
      "date": "2023-05-05",
      "time": "14:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№14",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s51",
      "date": "2023-05-27",
      "time": "16:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№15",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s18",
      "date": "2023-06-04",
      "time": "14:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№16",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s37",
      "date": "2023-06-10",
      "time": "13:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№17",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s40",
      "date": "2023-07-08",
      "time": "10:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№18",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s16",
      "date": "2023-07-15",
      "time": "15:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№19",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s30",
      "date": "2023-08-26",
      "time": "16:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№20",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s33",
      "date": "2023-09-03",
      "time": "10:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№21",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s57",
      "date": "2023-09-06",
      "time": "12:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№22",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s13",
      "date": "2023-11-03",
      "time": "14:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№23",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s39",
      "date": "2023-11-14",
      "time": "13:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№24",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s46",
      "date": "2023-11-15",
      "time": "14:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№25",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s20",
      "date": "2023-11-18",
      "time": "13:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№26",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s34",
      "date": "2023-11-30",
      "time": "15:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№27",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s29",
      "date": "2023-12-15",
      "time": "10:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№28",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s14",
      "date": "2024-01-10",
      "time": "13:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№1",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s36",
      "date": "2024-01-15",
      "time": "11:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№2",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s45",
      "date": "2024-01-21",
      "time": "10:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№3",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s59",
      "date": "2024-02-03",
      "time": "16:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№4",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s43",
      "date": "2024-03-11",
      "time": "15:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№5",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s4",
      "date": "2024-03-18",
      "time": "09:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Approval of the budget"
      },
      "protocol": "№6",
      "status": "completed"
    },
    {
      "id": "s25",
      "date": "2024-04-04",
      "time": "15:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№7",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s3",
      "date": "2024-04-05",
      "time": "14:00",
      "agenda": {
        "uk": "Реєстрація офіційних спостерігачів",
        "en": "Registration of official observers"
      },
      "protocol": "№8",
      "status": "completed"
    },
    {
      "id": "s17",
      "date": "2024-04-07",
      "time": "15:00",
      "agenda": {
        "uk": "Розгляд скарг",
        "en": "Review of Розгляд скарг"
      },
      "protocol": "№9",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо розгляд скарг. Ухвалено відповідні рішення.",
        "en": "Detailed review of розгляд скарг. Corresponding decisions were made."
      }
    },
    {
      "id": "s24",
      "date": "2024-04-08",
      "time": "13:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№10",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s21",
      "date": "2024-04-12",
      "time": "09:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№11",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s23",
      "date": "2024-04-15",
      "time": "15:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№12",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s2",
      "date": "2024-04-22",
      "time": "11:30",
      "agenda": {
        "uk": "Розгляд скарг суб'єктів процесу",
        "en": "Review of process subjects' complaints"
      },
      "protocol": "№13",
      "status": "completed"
    },
    {
      "id": "s32",
      "date": "2024-04-26",
      "time": "10:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№14",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s15",
      "date": "2024-05-03",
      "time": "14:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№15",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s1",
      "date": "2024-05-10",
      "time": "10:00",
      "agenda": {
        "uk": "Про підготовку до виборів в ОТГ",
        "en": "On preparation for UTC elections"
      },
      "protocol": "№16",
      "status": "completed"
    },
    {
      "id": "s31",
      "date": "2024-06-17",
      "time": "14:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№17",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s5",
      "date": "2024-06-20",
      "time": "10:00",
      "agenda": {
        "uk": "Планове засідання Комісії",
        "en": "Planned Commission session"
      },
      "protocol": "№18",
      "status": "upcoming"
    },
    {
      "id": "s41",
      "date": "2024-06-24",
      "time": "15:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№19",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s26",
      "date": "2024-06-27",
      "time": "13:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№20",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s60",
      "date": "2024-07-06",
      "time": "12:00",
      "agenda": {
        "uk": "Утворення комісій",
        "en": "Review of Утворення комісій"
      },
      "protocol": "№21",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо утворення комісій. Ухвалено відповідні рішення.",
        "en": "Detailed review of утворення комісій. Corresponding decisions were made."
      }
    },
    {
      "id": "s49",
      "date": "2024-07-08",
      "time": "09:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№22",
      "status": "completed",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s48",
      "date": "2024-07-14",
      "time": "15:00",
      "agenda": {
        "uk": "Затвердження кошторису",
        "en": "Review of Затвердження кошторису"
      },
      "protocol": "№23",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо затвердження кошторису. Ухвалено відповідні рішення.",
        "en": "Detailed review of затвердження кошторису. Corresponding decisions were made."
      }
    },
    {
      "id": "s55",
      "date": "2024-07-22",
      "time": "12:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№24",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s38",
      "date": "2024-08-12",
      "time": "11:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№25",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    },
    {
      "id": "s44",
      "date": "2024-10-11",
      "time": "12:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№26",
      "status": "upcoming",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s10",
      "date": "2024-12-13",
      "time": "14:00",
      "agenda": {
        "uk": "Реєстрація спостерігачів",
        "en": "Review of Реєстрація спостерігачів"
      },
      "protocol": "№27",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо реєстрація спостерігачів. Ухвалено відповідні рішення.",
        "en": "Detailed review of реєстрація спостерігачів. Corresponding decisions were made."
      }
    },
    {
      "id": "s47",
      "date": "2024-12-16",
      "time": "16:00",
      "agenda": {
        "uk": "Встановлення результатів",
        "en": "Review of Встановлення результатів"
      },
      "protocol": "№28",
      "status": "cancelled",
      "desc": {
        "uk": "Детальний розгляд питань щодо встановлення результатів. Ухвалено відповідні рішення.",
        "en": "Detailed review of встановлення результатів. Corresponding decisions were made."
      }
    }
  ],
  "reports": [
    {
      "id": "r1",
      "year": 2023,
      "title": {
        "uk": "Щорічний звіт ЦВК за 2023 рік",
        "en": "Annual CEC Report for 2023"
      },
      "desc": {
        "uk": "Звіт про діяльність у післявоєнний період.",
        "en": "Activity report in the post-war period."
      }
    },
    {
      "id": "r2",
      "year": 2022,
      "title": {
        "uk": "Щорічний звіт ЦВК за 2022 рік",
        "en": "Annual CEC Report for 2022"
      },
      "desc": {
        "uk": "Звіт про збереження реєстрів.",
        "en": "Report on register preservation."
      }
    },
    {
      "id": "r3",
      "year": 2021,
      "title": {
        "uk": "Щорічний звіт ЦВК за 2021 рік",
        "en": "Annual CEC Report for 2021"
      },
      "desc": {
        "uk": "Звіт про проміжні місцеві вибори.",
        "en": "Report on intermediate local elections."
      }
    }
  ],
  "constitutionChapters": [
    {
      "id": "ch1",
      "titleUk": "Розділ I. Загальні засади",
      "titleEn": "Chapter I. General Principles",
      "contentUk": "Стаття 1. Україна є суверенна і незалежна, демократична, соціальна, правова держава.<br><br>Стаття 5. Носієм суверенітету і єдиним джерелом влади в Україні є народ. Народ здійснює владу безпосередньо і через органи державної влади та органи місцевого самоврядування.",
      "contentEn": "Article 1. Ukraine is a sovereign and independent, democratic, social, law-based state.<br><br>Article 5. The people are the bearers of sovereignty and the only source of power in Ukraine."
    },
    {
      "id": "ch3",
      "titleUk": "Розділ III. Вибори. Референдум",
      "titleEn": "Chapter III. Elections. Referendum",
      "contentUk": "Стаття 69. Народне волевиявлення здійснюється через вибори, референдум та інші форми безпосередньої демократії.<br><br>Стаття 70. Право голосу на виборах і референдумах мають громадяни України, які досягли на день їх проведення вісімнадцяти років.<br><br>Стаття 71. Вибори до органів державної влади та органів місцевого самоврядування є вільними і відбуваються на основі загального, рівного і прямого виборчого права шляхом таємного голосування.",
      "contentEn": "Article 69. The expression of the will of the people is exercised through elections, referendum and other forms of direct democracy.<br><br>Article 70. Citizens of Ukraine who have attained the age of eighteen on the day elections and referendums are held, have the right to vote."
    },
    {
      "id": "ch4",
      "titleUk": "Розділ IV. Верховна Рада України",
      "titleEn": "Chapter IV. Verkhovna Rada of Ukraine",
      "contentUk": "Стаття 76. Конституційний склад Верховної Ради України - чотириста п'ятдесят народних депутатів України, які обираються на основі загального, рівного і прямого виборчого права шляхом таємного голосування строком на п'ять років.",
      "contentEn": "Article 76. The constitutional composition of the Verkhovna Rada of Ukraine consists of four hundred and fifty National Deputies of Ukraine who are elected on the basis of universal, equal and direct suffrage, by secret ballot, for a term of five years."
    },
    {
      "id": "ch5",
      "titleUk": "Розділ V. Президент України",
      "titleEn": "Chapter V. President of Ukraine",
      "contentUk": "Стаття 103. Президент України обирається громадянами України на основі загального, рівного і прямого виборчого права шляхом таємного голосування строком на п'ять років.",
      "contentEn": "Article 103. The President of Ukraine is elected by the citizens of Ukraine on the basis of universal, equal and direct suffrage, by secret ballot, for a term of five years."
    }
  ]
};
const cvkDatabase = defaultData;

export { cvkDatabase };
