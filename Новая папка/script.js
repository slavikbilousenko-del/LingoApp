(() => {
  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modalRoot");
  const backButton = document.getElementById("backButton");
  const forwardButton = document.getElementById("forwardButton");
  const languageSwitch = document.getElementById("languageSwitch");
  const courseChip = document.getElementById("courseChip");
  const adBar = document.getElementById("adBar");
  const dictionary = {
    uk: {
      ad: "Реклама", adCopy: "Навчайтеся без реклами з Plus", removeAds: "Прибрати рекламу",
      chooseEyebrow: "Ваш перший крок", chooseTitle: "Яку мову хочете вивчати?", chooseLead: "Оберіть мову — ми підберемо завдання, які допоможуть упевнено заговорити.", english: "Англійську", ukrainian: "Українську", german: "Німецьку", fromUkrainian: "Вивчайте від української", fromEnglish: "Вивчайте від англійської", allAges: "Для будь-якого віку · короткі щоденні уроки",
      gameTitle: "Оберіть режим гри", gameLead: "Навчайтеся у зручному форматі", gameTranslation: "Знайди переклад", gameTranslationInfo: "Слово та чотири варіанти відповіді", gameSentence: "Склади речення", gameSentenceInfo: "Розстав слова у правильному порядку", gamePairs: "Знайди пару", gamePairsInfo: "З'єднай слова з їхніми перекладами", gameAll: "Усі ігри", gameAllInfo: "Змішуємо всі три режими", chooseScope: "З якими мовами граємо?", scopeCourse: "Лише {language}", scopeAll: "Усі мови разом", backToGames: "До режимів гри", pairHint: "З'єднайте кожне слово з перекладом", sentenceHint: "Торкніться слів у правильному порядку", check: "Перевірити", restart: "Ще раз", correct: "Правильно!", wrong: "Спробуйте ще раз", gameDone: "Гру завершено!", gameResult: "Правильних відповідей: {score} із {total}.", next: "Далі", finish: "Завершити",
      assessment: "Перевірка рівня", question: "Завдання", of: "з", chooseTranslation: "Оберіть правильний переклад", reversePrompt: "Оберіть слово за перекладом", sentencePrompt: "Яке слово найкраще доповнить речення?", trueFalsePrompt: "Чи правильно перекладено слово?", trueLabel: "Так, правильно", falseLabel: "Ні, неправильно", assessmentDone: "Перевірку завершено!", yourLevel: "Ваш початковий рівень", resultText: "Це лише стартова оцінка. Рівень змінюватиметься разом із вашими успіхами в уроках.", goHome: "Перейти до навчання",
      homeEyebrow: "Ваш прогрес", welcome: "Крок за кроком — до вільного спілкування", learning: "Ви вивчаєте", levelLabel: "Ваш рівень", levelName: "Початковий рівень", levelInfo: "Виконуйте завдання правильно, щоб покращити свій рівень.", lessonTitle: "Час для короткого уроку", lessonInfo: "10 завдань · приблизно 5 хвилин", streak: "Навчайтеся щодня — і знання закріпляться", startLesson: "Почати урок", wordsLearned: "вивчених слів", lessonsDone: "уроків", accuracy: "правильних", changeCourse: "Змінити мову навчання", retake: "Пройти тест ще раз", premium: "Спробувати Plus",
      lesson: "Урок", finish: "Завершити урок", lessonComplete: "Урок завершено!", lessonResult: "Ви відповіли правильно на {score} із 10 завдань. Продовжуйте — кожен урок наближає до мети.", continueLearning: "Продовжити", levelUp: "Рівень покращено! Чудова робота.", levelDown: "Спробуйте ще раз — помилки допомагають навчатися.",
      premiumEyebrow: "Більше можливостей", premiumTitle: "Навчайтеся без обмежень", premiumIntro: "Передплата прибирає рекламу та відкриває додаткові матеріали, щоб ви швидше досягали своєї мети.", featureNoAds: "Без реклами", featureNoAdsInfo: "Зосередьтеся на навчанні без перерв.", featureExtra: "Більше матеріалів", featureExtraInfo: "Додаткові слова, приклади й корисні підказки.", featureInsights: "Ваш прогрес", featureInsightsInfo: "Більше деталей про сильні сторони та нові цілі.", monthly: "На місяць", yearly: "На рік", perMonth: "за місяць", perYear: "за рік", save: "ВИГІДНІШЕ", subscribe: "Оформити передплату", restore: "Уже є передплата? Відновити", demoPay: "Це демонстраційний прототип — реальна оплата ще не підключена.", subscribed: "Plus активовано! Реклама більше не показується.", activePlus: "Ваш Plus активний", close: "Закрити", later: "Можливо, пізніше", occasionalTitle: "Невеличка перерва", occasionalText: "Підтримайте безкоштовні уроки з Plus — або продовжуйте навчання без передплати.", seePlans: "Переглянути Plus", chooseCourse: "Оберіть мову навчання", courseChanged: "Курс змінено.", uiLanguage: "Мову інтерфейсу змінено.", startAgain: "Почати спочатку", resetTitle: "Почати все спочатку?", resetInfo: "Буде видалено обрану мову, результати тесту, рівень і статистику. Цю дію не можна скасувати.", resetConfirm: "Так, скинути все"
    },
    en: {
      ad: "Advertisement", adCopy: "Learn without ads with Plus", removeAds: "Remove ads",
      chooseEyebrow: "Your first step", chooseTitle: "Which language would you like to learn?", chooseLead: "Choose a language and we'll find the right exercises to help you speak with confidence.", english: "English", ukrainian: "Ukrainian", german: "German", fromUkrainian: "Learn from Ukrainian", fromEnglish: "Learn from English", allAges: "For every age · short daily lessons",
      gameTitle: "Choose a game mode", gameLead: "Practice in the format you like", gameTranslation: "Find the translation", gameTranslationInfo: "A word and four answer choices", gameSentence: "Build a sentence", gameSentenceInfo: "Put the words in the correct order", gamePairs: "Find the pairs", gamePairsInfo: "Match words with their translations", gameAll: "All games", gameAllInfo: "Mix all three game modes", chooseScope: "Which languages should we use?", scopeCourse: "Only {language}", scopeAll: "All languages together", backToGames: "Back to game modes", pairHint: "Match each word with its translation", sentenceHint: "Tap the words in the correct order", check: "Check", restart: "Play again", correct: "Correct!", wrong: "Try again", gameDone: "Game complete!", gameResult: "Correct answers: {score} of {total}.", next: "Next", finish: "Finish",
      assessment: "Level check", question: "Question", of: "of", chooseTranslation: "Choose the correct translation", reversePrompt: "Choose the word that matches", sentencePrompt: "Which word best completes the sentence?", trueFalsePrompt: "Is this translation correct?", trueLabel: "Yes, that's right", falseLabel: "No, it's wrong", assessmentDone: "Level check complete!", yourLevel: "Your starting level", resultText: "This is just a starting estimate. Your level will grow with your progress in each lesson.", goHome: "Start learning",
      homeEyebrow: "Your progress", welcome: "One step at a time, towards fluency", learning: "You're learning", levelLabel: "Your level", levelName: "Current level", levelInfo: "Answer correctly to improve your level.", lessonTitle: "Time for a quick lesson", lessonInfo: "10 questions · about 5 minutes", streak: "Practice every day to make your learning stick", startLesson: "Start a lesson", wordsLearned: "words learned", lessonsDone: "lessons", accuracy: "accuracy", changeCourse: "Change learning language", retake: "Retake level check", premium: "Explore Plus",
      lesson: "Lesson", finish: "Finish lesson", lessonComplete: "Lesson complete!", lessonResult: "You got {score} out of 10 questions right. Keep going — every lesson brings you closer to your goal.", continueLearning: "Keep learning", levelUp: "Your level improved! Great work.", levelDown: "Try again — mistakes are part of learning.",
      premiumEyebrow: "More ways to learn", premiumTitle: "Learn without limits", premiumIntro: "A subscription removes ads and unlocks extra learning materials to help you reach your goals faster.", featureNoAds: "No ads", featureNoAdsInfo: "Stay focused with uninterrupted learning.", featureExtra: "More materials", featureExtraInfo: "Extra words, examples, and helpful tips.", featureInsights: "Your progress", featureInsightsInfo: "More detail on your strengths and next goals.", monthly: "Monthly", yearly: "Yearly", perMonth: "per month", perYear: "per year", save: "BEST VALUE", subscribe: "Subscribe", restore: "Already subscribed? Restore", demoPay: "This is a demo prototype — real payments are not connected yet.", subscribed: "Plus is active! Ads are now hidden.", activePlus: "Your Plus is active", close: "Close", later: "Maybe later", occasionalTitle: "A little break", occasionalText: "Support free lessons with Plus — or keep learning without a subscription.", seePlans: "Explore Plus", chooseCourse: "Choose a learning language", courseChanged: "Course changed.", uiLanguage: "Interface language changed.", startAgain: "Start over", resetTitle: "Start over?", resetInfo: "Your selected language, test results, level, and progress will be deleted. This cannot be undone.", resetConfirm: "Yes, reset everything"
    }
  };
  const vocabulary = {
    en: [
      { word: "apple", meaning: "яблуко", level: 1 }, { word: "book", meaning: "книга", level: 1 }, { word: "water", meaning: "вода", level: 1 }, { word: "happy", meaning: "щасливий", level: 1 }, { word: "house", meaning: "будинок", level: 1 },
      { word: "journey", meaning: "подорож", level: 2 }, { word: "quiet", meaning: "тихий", level: 2 }, { word: "choose", meaning: "обирати", level: 2 }, { word: "borrow", meaning: "позичати", level: 2 }, { word: "improve", meaning: "покращувати", level: 2 },
      { word: "although", meaning: "хоча", level: 3 }, { word: "reliable", meaning: "надійний", level: 3 }, { word: "opportunity", meaning: "можливість", level: 3 }, { word: "achievement", meaning: "досягнення", level: 3 }, { word: "meanwhile", meaning: "тим часом", level: 3 },
      { word: "to figure out", meaning: "з'ясувати", level: 4 }, { word: "eventually", meaning: "зрештою", level: 4 }, { word: "accurate", meaning: "точний", level: 4 }, { word: "to come across", meaning: "натрапити", level: 4 }, { word: "regardless", meaning: "незалежно", level: 4 },
      { word: "substantial", meaning: "суттєвий", level: 5 }, { word: "to undertake", meaning: "братися за", level: 5 }, { word: "counterpart", meaning: "відповідник", level: 5 }, { word: "compelling", meaning: "переконливий", level: 5 }, { word: "to outweigh", meaning: "переважувати", level: 5 },
      { word: "nevertheless", meaning: "попри це", level: 6 }, { word: "inherent", meaning: "властивий", level: 6 }, { word: "to convey", meaning: "передавати", level: 6 }, { word: "subtle", meaning: "ледь помітний", level: 6 }, { word: "thorough", meaning: "ґрунтовний", level: 6 },
      { word: "bread", meaning: "хліб", level: 1, example: "I eat bread for breakfast." }, { word: "morning", meaning: "ранок", level: 1, example: "The morning is sunny." }, { word: "school", meaning: "школа", level: 1, example: "We walk to school." }, { word: "friend", meaning: "друг", level: 1, example: "My friend is kind." }, { word: "cat", meaning: "кіт", level: 1, example: "The cat is sleeping." }, { word: "dog", meaning: "собака", level: 1, example: "The dog is friendly." }, { word: "door", meaning: "двері", level: 1, example: "Please close the door." },
      { word: "careful", meaning: "обережний", level: 2, example: "Be careful on the stairs." }, { word: "weather", meaning: "погода", level: 2, example: "The weather is warm today." }, { word: "enough", meaning: "достатньо", level: 2, example: "We have enough time." }, { word: "perhaps", meaning: "можливо", level: 2, example: "Perhaps we can meet tomorrow." },
      { word: "experience", meaning: "досвід", level: 3, example: "Travel is a great experience." }, { word: "instead", meaning: "натомість", level: 3, example: "Let's walk instead of driving." }, { word: "purpose", meaning: "мета", level: 3, example: "She explained the purpose of the visit." }, { word: "imagine", meaning: "уявляти", level: 3, example: "Imagine living by the sea." },
      { word: "to avoid", meaning: "уникати", level: 4, example: "He left early to avoid traffic." }, { word: "to achieve", meaning: "досягати", level: 4, example: "Practice helps you achieve your goals." }, { word: "likely", meaning: "ймовірний", level: 4, example: "Rain is likely this evening." }, { word: "despite", meaning: "незважаючи на", level: 4, example: "Despite the rain, we went out." },
      { word: "to enhance", meaning: "покращувати", level: 5, example: "Small changes can enhance the design." }, { word: "to acknowledge", meaning: "визнавати", level: 5, example: "She acknowledged the mistake." }, { word: "widespread", meaning: "поширений", level: 5, example: "The custom is widespread in the region." }, { word: "to imply", meaning: "мати на увазі", level: 5, example: "His words imply a different answer." },
      { word: "to anticipate", meaning: "передбачати", level: 6, example: "We anticipate some changes next year." }, { word: "coherent", meaning: "послідовний", level: 6, example: "Please give a clear, coherent explanation." }, { word: "to diminish", meaning: "зменшувати", level: 6, example: "The noise began to diminish." }, { word: "inevitable", meaning: "неминучий", level: 6, example: "Some change is inevitable." }
    ],
    uk: [
      { word: "друг", meaning: "friend", level: 1 }, { word: "вода", meaning: "water", level: 1 }, { word: "місто", meaning: "city", level: 1 }, { word: "дякую", meaning: "thank you", level: 1 }, { word: "сім'я", meaning: "family", level: 1 },
      { word: "подорож", meaning: "journey", level: 2 }, { word: "обирати", meaning: "to choose", level: 2 }, { word: "затишний", meaning: "cozy", level: 2 }, { word: "зустрічати", meaning: "to meet", level: 2 }, { word: "порада", meaning: "advice", level: 2 },
      { word: "хоча", meaning: "although", level: 3 }, { word: "можливість", meaning: "opportunity", level: 3 }, { word: "надійний", meaning: "reliable", level: 3 }, { word: "досягнення", meaning: "achievement", level: 3 }, { word: "відповідати", meaning: "to correspond", level: 3 },
      { word: "зрештою", meaning: "eventually", level: 4 }, { word: "з'ясувати", meaning: "to figure out", level: 4 }, { word: "натрапити", meaning: "to come across", level: 4 }, { word: "суттєвий", meaning: "substantial", level: 4 }, { word: "незалежно", meaning: "regardless", level: 4 },
      { word: "переконливий", meaning: "compelling", level: 5 }, { word: "братися за", meaning: "to undertake", level: 5 }, { word: "відповідник", meaning: "counterpart", level: 5 }, { word: "переважувати", meaning: "to outweigh", level: 5 }, { word: "ґрунтовний", meaning: "thorough", level: 5 },
      { word: "попри це", meaning: "nevertheless", level: 6 }, { word: "властивий", meaning: "inherent", level: 6 }, { word: "передавати", meaning: "to convey", level: 6 }, { word: "ледь помітний", meaning: "subtle", level: 6 }, { word: "обізнаність", meaning: "awareness", level: 6 },
      { word: "хліб", meaning: "bread", level: 1, example: "Свіжий хліб уже на столі." }, { word: "ранок", meaning: "morning", level: 1, example: "Ранок почався сонячно." }, { word: "школа", meaning: "school", level: 1, example: "Діти йдуть до школи." }, { word: "допомагати", meaning: "to help", level: 1, example: "Я люблю допомагати друзям." }, { word: "кіт", meaning: "cat", level: 1, example: "Кіт спить на кріслі." }, { word: "двері", meaning: "door", level: 1, example: "Будь ласка, зачини двері." },
      { word: "обережний", meaning: "careful", level: 2, example: "Будь обережний на сходах." }, { word: "погода", meaning: "weather", level: 2, example: "Сьогодні тепла погода." }, { word: "достатньо", meaning: "enough", level: 2, example: "У нас достатньо часу." }, { word: "можливо", meaning: "perhaps", level: 2, example: "Можливо, зустрінемося завтра." },
      { word: "досвід", meaning: "experience", level: 3, example: "Подорож стала чудовим досвідом." }, { word: "натомість", meaning: "instead", level: 3, example: "Давай пройдемося пішки натомість." }, { word: "мета", meaning: "purpose", level: 3, example: "Вона пояснила мету зустрічі." }, { word: "уявляти", meaning: "to imagine", level: 3, example: "Спробуй уявляти майбутнє." },
      { word: "уникати", meaning: "to avoid", level: 4, example: "Він виїхав раніше, щоб уникнути заторів." }, { word: "досягати", meaning: "to achieve", level: 4, example: "Практика допомагає досягати мети." }, { word: "ймовірний", meaning: "likely", level: 4, example: "Увечері ймовірний дощ." }, { word: "незважаючи на", meaning: "despite", level: 4, example: "Незважаючи на дощ, ми пішли гуляти." },
      { word: "визнавати", meaning: "to acknowledge", level: 5, example: "Вона змогла визнати свою помилку." }, { word: "поширений", meaning: "widespread", level: 5, example: "Ця традиція поширена в регіоні." }, { word: "мати на увазі", meaning: "to imply", level: 5, example: "Його слова можуть мати інший сенс." }, { word: "підтверджувати", meaning: "to confirm", level: 5, example: "Будь ласка, підтверди час зустрічі." },
      { word: "передбачати", meaning: "to anticipate", level: 6, example: "Ми передбачаємо зміни наступного року." }, { word: "послідовний", meaning: "coherent", level: 6, example: "Виклад має бути чітким і послідовним." }, { word: "зменшувати", meaning: "to diminish", level: 6, example: "З часом шум почав зменшуватися." }, { word: "неминучий", meaning: "inevitable", level: 6, example: "Деякі зміни неминучі." }
    ],
    de: [
      { word: "Apfel", meaning: "яблуко", level: 1, example: "Der Apfel ist rot." }, { word: "Buch", meaning: "книга", level: 1, example: "Das Buch ist interessant." }, { word: "Wasser", meaning: "вода", level: 1, example: "Ich trinke Wasser." }, { word: "Haus", meaning: "будинок", level: 1, example: "Das Haus ist groß." }, { word: "Katze", meaning: "кіт", level: 1, example: "Die Katze schläft." },
      { word: "Hund", meaning: "собака", level: 1, example: "Der Hund ist freundlich." }, { word: "Brot", meaning: "хліб", level: 1, example: "Ich esse Brot." }, { word: "Freund", meaning: "друг", level: 1, example: "Mein Freund ist nett." }, { word: "Schule", meaning: "школа", level: 1, example: "Die Schule ist groß." }, { word: "Familie", meaning: "сім'я", level: 1, example: "Meine Familie ist hier." },
      { word: "Stadt", meaning: "місто", level: 2, example: "Die Stadt ist schön." }, { word: "glücklich", meaning: "щасливий", level: 2, example: "Ich bin heute glücklich." }, { word: "Weg", meaning: "дорога", level: 2, example: "Der Weg ist lang." }, { word: "ruhig", meaning: "тихий", level: 2, example: "Das Zimmer ist ruhig." }, { word: "wählen", meaning: "обирати", level: 2, example: "Wir wählen ein Buch." },
      { word: "Reise", meaning: "подорож", level: 3, example: "Die Reise war sehr schön." }, { word: "Möglichkeit", meaning: "можливість", level: 3, example: "Das ist eine gute Möglichkeit." }, { word: "Erfahrung", meaning: "досвід", level: 3, example: "Die Erfahrung hilft mir." }, { word: "obwohl", meaning: "хоча", level: 4, example: "Obwohl es regnet, gehen wir spazieren." }, { word: "zuverlässig", meaning: "надійний", level: 4, example: "Sie ist sehr zuverlässig." }
    ]
  };
  const PAIR_WORDS = [
    { en: "Cat", uk: "кіт", de: "Katze", ru: "кот" }, { en: "House", uk: "будинок", de: "Haus", ru: "дом" },
    { en: "Water", uk: "вода", de: "Wasser", ru: "вода" }, { en: "Dog", uk: "собака", de: "Hund", ru: "собака" },
    { en: "Apple", uk: "яблуко", de: "Apfel", ru: "яблоко" }, { en: "Book", uk: "книга", de: "Buch", ru: "книга" },
    { en: "Bread", uk: "хліб", de: "Brot", ru: "хлеб" }, { en: "Friend", uk: "друг", de: "Freund", ru: "друг" },
    { en: "School", uk: "школа", de: "Schule", ru: "школа" }, { en: "Family", uk: "сім'я", de: "Familie", ru: "семья" }
  ];
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const STORAGE_KEY = "slovo-state";
  const SCREENS = new Set(["choose", "home", "scope", "lesson", "lessonDone", "premium"]);
  const COURSE_CODES = new Set(["en", "uk", "de"]);
  const GAME_MODES = new Set(["translation", "sentence", "pairs", "all"]);
  const defaultState = {
    screen: "choose", ui: "uk", course: "", level: 0, gameMode: "all", gameScope: "course",
    lessonIndex: 0, lessonScore: 0, lessons: 0, words: 0, streak: 1, premium: false, plan: "yearly",
    lastScreen: "home", quizAnswered: false, gameCorrect: false, selectedIndex: -1, selectedTokens: [], matchedPairs: [], activePair: -1, questionList: []
  };
  function isIntegerInRange(value, min, max) {
    return Number.isInteger(value) && value >= min && value <= max;
  }
  function sanitizeQuestion(question, course) {
    if (!question || typeof question !== "object" || Array.isArray(question)) return null;
    if (question.type === "pairs") {
      if (!Array.isArray(question.pairs) || question.pairs.length !== 4 ||
          !question.pairs.every(pair => pair && typeof pair.left === "string" && typeof pair.right === "string")) return null;
      if (new Set(question.pairs.map(pair => pair.left)).size !== 4 || new Set(question.pairs.map(pair => pair.right)).size !== 4) return null;
      const rightOrder = Array.isArray(question.rightOrder) && question.rightOrder.length === 4 &&
        new Set(question.rightOrder).size === 4 && question.rightOrder.every(index => isIntegerInRange(index, 0, 3))
        ? [...question.rightOrder] : [0, 1, 2, 3];
      return { type: "pairs", pairs: question.pairs.map(pair => ({ left: pair.left, right: pair.right })), rightOrder };
    }
    const questionCourse = COURSE_CODES.has(question.course) ? question.course : course;
    const sourceWord = vocabulary[questionCourse].find(item => item.word === question.word && item.meaning === question.meaning);
    if (!sourceWord || !["translation", "sentence"].includes(question.type)) return null;
    if (question.type === "translation") {
      if (typeof question.display !== "string" || !Array.isArray(question.options) || question.options.length !== 4 ||
          !question.options.every(option => typeof option === "string" && option.length > 0) ||
          new Set(question.options).size !== 4 || !isIntegerInRange(question.answer, 0, 3)) return null;
      return { ...sourceWord, course: questionCourse, type: "translation", display: question.display, options: [...question.options], answer: question.answer };
    }
    if (typeof question.display !== "string" || !Array.isArray(question.tokens) || !Array.isArray(question.answerWords) ||
        !question.tokens.every(token => typeof token === "string") || !question.answerWords.every(token => typeof token === "string") ||
        question.tokens.length !== question.answerWords.length) return null;
    return { ...sourceWord, course: questionCourse, type: "sentence", display: question.display, tokens: [...question.tokens], answerWords: [...question.answerWords] };
  }
  function sanitizeState(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) return { ...defaultState };
    const safe = { ...defaultState };
    safe.ui = data.ui === "en" || data.ui === "uk" ? data.ui : defaultState.ui;
    safe.course = COURSE_CODES.has(data.course) ? data.course : "";
    safe.level = isIntegerInRange(data.level, 0, 5) ? data.level : 0;
    safe.lessonIndex = isIntegerInRange(data.lessonIndex, 0, 9) ? data.lessonIndex : 0;
    safe.lessonScore = isIntegerInRange(data.lessonScore, 0, 10) ? data.lessonScore : 0;
    safe.gameMode = GAME_MODES.has(data.gameMode) ? data.gameMode : "all";
    safe.gameScope = data.gameScope === "all" ? "all" : "course";
    safe.lessons = isIntegerInRange(data.lessons, 0, Number.MAX_SAFE_INTEGER) ? data.lessons : 0;
    safe.words = isIntegerInRange(data.words, 0, Number.MAX_SAFE_INTEGER) ? data.words : 0;
    safe.streak = isIntegerInRange(data.streak, 0, Number.MAX_SAFE_INTEGER) ? data.streak : defaultState.streak;
    safe.premium = typeof data.premium === "boolean" ? data.premium : false;
    safe.plan = data.plan === "monthly" || data.plan === "yearly" ? data.plan : defaultState.plan;
    safe.lastScreen = data.lastScreen === "premium" ? "premium" : "home";
    safe.quizAnswered = typeof data.quizAnswered === "boolean" ? data.quizAnswered : false;
    safe.gameCorrect = typeof data.gameCorrect === "boolean" ? data.gameCorrect : false;
    safe.selectedIndex = isIntegerInRange(data.selectedIndex, -1, 3) ? data.selectedIndex : -1;
    safe.selectedTokens = Array.isArray(data.selectedTokens) && data.selectedTokens.every(token => typeof token === "string") ? [...data.selectedTokens] : [];
    safe.matchedPairs = Array.isArray(data.matchedPairs) && data.matchedPairs.every(index => isIntegerInRange(index, 0, 3)) ? [...new Set(data.matchedPairs)] : [];
    safe.activePair = isIntegerInRange(data.activePair, -1, 3) ? data.activePair : -1;
    const validatedQuestions = Array.isArray(data.questionList) && safe.course
      ? data.questionList.map(question => sanitizeQuestion(question, safe.course))
      : [];
    safe.questionList = validatedQuestions.every(Boolean) ? validatedQuestions : [];

    if (!safe.course) {
      safe.screen = "choose";
      safe.questionList = [];
      safe.quizAnswered = false;
      return safe;
    }
    safe.screen = SCREENS.has(data.screen) ? data.screen : "choose";
    if (["assessment", "result"].includes(data.screen)) safe.screen = "home";
    if (safe.screen === "lesson" && (safe.questionList.length !== 10 ||
        safe.lessonScore > safe.lessonIndex + Number(safe.quizAnswered))) {
      safe.screen = "home";
      safe.questionList = [];
      safe.quizAnswered = false;
      safe.selectedIndex = -1;
      safe.lessonIndex = 0;
      safe.lessonScore = 0;
    }
    return safe;
  }
  function loadState() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return { ...defaultState };
      return sanitizeState(JSON.parse(stored));
    } catch (error) {
      console.warn("Could not load saved progress; starting with a fresh state.", error);
      return { ...defaultState };
    }
  }
  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.warn("Could not save progress.", error);
      return false;
    }
  }
  let state = loadState();
  function t(key) { return dictionary[state.ui][key] || key; }
  function setScreen(screen) {
    state.screen = screen;
    save();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  }
  function localizedCourseName(course = state.course) {
    return course === "en" ? t("english") : course === "de" ? t("german") : t("ukrainian");
  }
  function updateChrome() {
    const active = state.ui;
    languageSwitch.querySelectorAll("button").forEach(item => {
      const selected = item.dataset.uiLang === active;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    languageSwitch.setAttribute("aria-label", active === "uk" ? "Мова інтерфейсу" : "Interface language");
    backButton.hidden = ["choose", "home"].includes(state.screen);
    forwardButton.hidden = true;
    courseChip.hidden = !state.course || state.screen === "choose";
    courseChip.textContent = `📚 ${localizedCourseName()}`;
    document.getElementById("adAction").textContent = t("ad");
    adBar.classList.toggle("premium-hidden", state.premium);
  }
  function render() {
    updateChrome();
    if (state.screen === "choose") app.innerHTML = renderChoose();
    else if (state.screen === "home") app.innerHTML = renderHome();
    else if (state.screen === "scope") app.innerHTML = renderScope();
    else if (state.screen === "lesson") app.innerHTML = renderGame();
    else if (state.screen === "lessonDone") app.innerHTML = renderLessonDone();
    else if (state.screen === "premium") app.innerHTML = renderPremium();
    bindScreenEvents();
    document.documentElement.lang = state.ui;
    save();
  }
  function renderChoose() {
    return `<section class="page choose-page"><p class="eyebrow">${t("chooseEyebrow")}</p><h1>${t("chooseTitle")}</h1><p class="lead">${t("chooseLead")}</p>
      <div class="language-cards">
        <button class="language-card" data-course="en"><span class="flag">🇬🇧</span><strong>${t("english")}</strong><small>${t("fromUkrainian")}</small><span class="card-arrow">↗</span></button>
        <button class="language-card" data-course="uk"><span class="flag">🇺🇦</span><strong>${t("ukrainian")}</strong><small>${t("fromEnglish")}</small><span class="card-arrow">↗</span></button>
        <button class="language-card" data-course="de"><span class="flag">🇩🇪</span><strong>${t("german")}</strong><small>${t("fromUkrainian")}</small><span class="card-arrow">↗</span></button>
      </div><p class="subtle-note" style="margin-top:22px">${t("allAges")}</p></section>`;
  }
  function renderHome() {
    const modes = [
      ["translation", "📝", "gameTranslation", "gameTranslationInfo"],
      ["sentence", "🔤", "gameSentence", "gameSentenceInfo"],
      ["pairs", "🔗", "gamePairs", "gamePairsInfo"],
      ["all", "🎮", "gameAll", "gameAllInfo"]
    ];
    return `<section class="page games-page"><p class="eyebrow">${t("learning")} ${localizedCourseName()}</p><h1>${t("gameTitle")}</h1><p class="lead">${t("gameLead")}</p>
      <div class="game-modes">${modes.map(([mode, icon, title, info]) => `<button class="game-mode" data-game-mode="${mode}"><span class="game-icon">${icon}</span><span><strong>${t(title)}</strong><small>${t(info)}</small></span><span class="card-arrow">→</span></button>`).join("")}</div>
      <div class="home-bottom"><button class="text-button" id="changeCourse">${t("changeCourse")}</button></div>
      ${state.premium ? `<p class="subtle-note">${t("activePlus")}</p>` : `<button class="text-button" id="premiumLink">✦ ${t("premium")}</button>`}
      <button class="text-button reset-progress" id="resetProgress">${t("startAgain")}</button></section>`;
  }
  function renderScope() {
    const courseScope = t("scopeCourse").replace("{language}", localizedCourseName());
    return `<section class="page scope-page"><p class="eyebrow">${t(gameModeLabel(state.gameMode))}</p><h1>${t("chooseScope")}</h1>
      <div class="scope-options"><button class="button full" data-scope="course">${escapeHtml(courseScope)}</button><button class="button secondary full" data-scope="all">${t("scopeAll")}</button></div>
      <button class="text-button" id="backToGames">${t("backToGames")}</button></section>`;
  }
  function gameModeLabel(mode) {
    return mode === "translation" ? "gameTranslation" : mode === "sentence" ? "gameSentence" : mode === "pairs" ? "gamePairs" : "gameAll";
  }
  function shuffled(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
    }
    return result;
  }
  function choiceOptions(correct, alternatives, count = 4) {
    if (count <= 0 || correct === null || correct === undefined) return [];
    const uniqueOptions = new Map([[String(correct).trim().toLowerCase(), correct]]);
    for (const option of shuffled(Array.isArray(alternatives) ? alternatives : [])) {
      if (option === null || option === undefined) continue;
      const key = String(option).trim().toLowerCase();
      if (key && !uniqueOptions.has(key)) uniqueOptions.set(key, option);
      if (uniqueOptions.size >= count) break;
    }
    return shuffled([...uniqueOptions.values()].slice(0, count));
  }
  function collectWords() {
    const codes = state.gameScope === "all" ? ["en", "uk", "de"] : [state.course];
    return codes.flatMap(course => vocabulary[course].map(item => ({ ...item, course })));
  }
  function pairQuestion() {
    const firstPair = (state.lessons * 4 + Math.floor(state.lessonIndex / 3) * 4) % PAIR_WORDS.length;
    const chosen = shuffled(Array.from({ length: 4 }, (_, offset) => PAIR_WORDS[(firstPair + offset) % PAIR_WORDS.length]));
    const pairs = chosen.map((entry, index) => ({
      left: state.gameScope === "all" ? entry[["en", "uk", "de"][index % 3]] : entry[{ en: "en", uk: "uk", de: "de" }[state.course]],
      right: entry.ru
    }));
    return { type: "pairs", pairs, rightOrder: shuffled([0, 1, 2, 3]) };
  }
  function createQuestion(type, pool) {
    if (type === "pairs") return pairQuestion();
    const candidates = type === "sentence" ? pool.filter(item => item.example) : pool;
    const itemIndex = Math.floor(Math.random() * candidates.length);
    const item = candidates.length ? candidates[itemIndex] : shuffled(collectWords())[0];
    const poolIndex = pool.indexOf(item);
    if (poolIndex >= 0) pool.splice(poolIndex, 1);
    if (type === "sentence") {
      const answerWords = item.example.match(/\S+/g) || [item.word];
      return { ...item, type, display: t("sentenceHint"), answerWords, tokens: shuffled(answerWords) };
    }
    const courseWords = vocabulary[item.course];
    const options = choiceOptions(item.meaning, courseWords.filter(candidate => candidate.meaning !== item.meaning).map(candidate => candidate.meaning), 4);
    return { ...item, type: "translation", display: item.word, options, answer: options.indexOf(item.meaning) };
  }
  function prepareQuestions() {
    const pool = shuffled(collectWords());
    const modes = state.gameMode === "all" ? ["translation", "sentence", "pairs"] : [state.gameMode];
    return Array.from({ length: 10 }, (_, index) => createQuestion(modes[index % modes.length], pool));
  }
  function renderGame() {
    const index = state.lessonIndex;
    const question = state.questionList[index];
    if (!question) return "";
    const completed = index + (state.quizAnswered ? 1 : 0);
    const progress = Math.round((completed / 10) * 100);
    const modeName = question.type === "translation" ? t("gameTranslation") : question.type === "sentence" ? t("gameSentence") : t("gamePairs");
    let interaction = "";
    if (question.type === "translation") {
      interaction = `<div class="answers">${question.options.map((option, choice) => {
        const correct = state.quizAnswered && choice === question.answer;
        const wrong = state.quizAnswered && choice === state.selectedIndex && choice !== question.answer;
        return `<button class="answer${correct ? " correct" : ""}${wrong ? " incorrect" : ""}" data-answer="${choice}" ${state.quizAnswered ? "disabled" : ""}><span class="answer-letter">${String.fromCharCode(65 + choice)}</span><span>${escapeHtml(option)}</span></button>`;
      }).join("")}</div>`;
    } else if (question.type === "sentence") {
      const selected = new Set(state.selectedTokens);
      interaction = `<div class="sentence-built">${state.selectedTokens.map(tokenIndex => `<button class="word-tile selected" data-remove-token="${tokenIndex}">${escapeHtml(question.tokens[tokenIndex])}</button>`).join("")}</div>
        <div class="word-bank">${question.tokens.map((token, tokenIndex) => selected.has(tokenIndex) ? "" : `<button class="word-tile" data-token="${tokenIndex}">${escapeHtml(token)}</button>`).join("")}</div>
        ${!state.quizAnswered ? `<button class="button" id="checkSentence" ${state.selectedTokens.length === question.tokens.length ? "" : "disabled"}>${t("check")}</button>` : ""}`;
    } else {
      interaction = `<p class="pair-hint">${t("pairHint")}</p><div class="pair-board"><div class="pair-column">${question.pairs.map((pair, pairIndex) => `<button class="pair-card${state.activePair === pairIndex ? " active" : ""}${state.matchedPairs.includes(pairIndex) ? " matched" : ""}" data-pair-left="${pairIndex}" ${state.matchedPairs.includes(pairIndex) || state.quizAnswered ? "disabled" : ""}>${escapeHtml(pair.left)}</button>`).join("")}</div><div class="pair-column">${question.rightOrder.map(pairIndex => `<button class="pair-card${state.matchedPairs.includes(pairIndex) ? " matched" : ""}" data-pair-right="${pairIndex}" ${state.matchedPairs.includes(pairIndex) || state.quizAnswered ? "disabled" : ""}>${escapeHtml(question.pairs[pairIndex].right)}</button>`).join("")}</div></div>`;
    }
    const message = state.gameMessage || (state.quizAnswered ? t(state.gameCorrect ? "correct" : "wrong") : "");
    return `<section class="page quiz-page"><div class="quiz-wrap"><div class="quiz-top"><span>${modeName}</span><span>${t("question")} ${index + 1} ${t("of")} 10</span></div>
      <div class="progress-track" role="progressbar" aria-label="${escapeHtml(modeName)}" aria-valuenow="${completed}" aria-valuemin="0" aria-valuemax="10"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="question-card"><div class="question-display"><p class="eyebrow">${question.type === "translation" ? t("chooseTranslation") : question.type === "sentence" ? "" : t("pairHint")}</p><p class="question-word">${escapeHtml(question.display || "")}</p><p class="question-prompt">${question.course ? `${question.course === "en" ? "🇬🇧" : question.course === "de" ? "🇩🇪" : "🇺🇦"} → ${question.course === "uk" ? "🇬🇧" : "🇺🇦"}` : "🇬🇧 / 🇺🇦 / 🇩🇪 → 🇷🇺"}</p></div>
      ${interaction}<p class="feedback ${state.gameMessage || state.quizAnswered ? "good" : ""}" aria-live="polite" aria-atomic="true">${message}</p>
      ${state.quizAnswered ? `<div class="quiz-next"><button class="button" id="nextQuestion">${index === 9 ? t("finish") : t("next")} <span aria-hidden="true">→</span></button></div>` : ""}
      </div></div></section>`;
  }
  function renderLessonDone() {
    const result = t("gameResult").replace("{score}", state.lessonScore).replace("{total}", "10");
    return `<section class="page"><div class="quiz-wrap result lesson-finish"><div class="result-icon">🎉</div><p class="eyebrow">${t("gameDone")}</p><h2>${t("gameDone")}</h2><p>${result}</p><div class="level-badge">${localizedCourseName()}</div><div style="display:flex;justify-content:center;margin-top:16px"><button class="button" id="finishHome">${t("continueLearning")} <span aria-hidden="true">→</span></button></div></div></section>`;
  }
  function renderPremium() {
    return `<section class="page premium-page"><div class="premium-hero"><p class="eyebrow">${t("premiumEyebrow")}</p><h1>${t("premiumTitle")}</h1><p>${t("premiumIntro")}</p></div>
      <div class="premium-features">
        <article class="feature"><span class="feature-icon">☁️</span><strong>${t("featureNoAds")}</strong><p>${t("featureNoAdsInfo")}</p></article>
        <article class="feature"><span class="feature-icon">📚</span><strong>${t("featureExtra")}</strong><p>${t("featureExtraInfo")}</p></article>
        <article class="feature"><span class="feature-icon">📈</span><strong>${t("featureInsights")}</strong><p>${t("featureInsightsInfo")}</p></article>
      </div>
      <div class="plans">
        <button class="plan ${state.plan === "monthly" ? "selected" : ""}" data-plan="monthly"><span class="plan-name">${t("monthly")}</span><span class="plan-price">99 ₴ <small>/${t("perMonth")}</small></span><span class="plan-note">99 ₴ ${t("perMonth")}</span></button>
        <button class="plan ${state.plan === "yearly" ? "selected" : ""}" data-plan="yearly"><span class="plan-tag">${t("save")}</span><span class="plan-name">${t("yearly")}</span><span class="plan-price">799 ₴ <small>/${t("perYear")}</small></span><span class="plan-note">≈ 67 ₴ ${t("perMonth")}</span></button>
      </div><div class="subscribe-actions"><button class="button full" id="subscribe">${state.premium ? t("activePlus") : t("subscribe")}</button><p class="fine-print">${t("demoPay")}</p></div>
      <button class="text-button" id="restore">${t("restore")}</button>
    </section>`;
  }
  function bindScreenEvents() {
    document.querySelectorAll("[data-course]").forEach(button => button.addEventListener("click", () => beginCourse(button.dataset.course)));
    document.querySelectorAll("[data-game-mode]").forEach(button => button.addEventListener("click", () => {
      state.gameMode = button.dataset.gameMode;
      setScreen("scope");
    }));
    document.querySelectorAll("[data-scope]").forEach(button => button.addEventListener("click", () => beginLesson(button.dataset.scope)));
    document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer))));
    document.querySelectorAll("[data-token]").forEach(button => button.addEventListener("click", () => selectToken(Number(button.dataset.token))));
    document.querySelectorAll("[data-remove-token]").forEach(button => button.addEventListener("click", () => removeToken(Number(button.dataset.removeToken))));
    document.querySelectorAll("[data-pair-left]").forEach(button => button.addEventListener("click", () => selectPairLeft(Number(button.dataset.pairLeft))));
    document.querySelectorAll("[data-pair-right]").forEach(button => button.addEventListener("click", () => selectPairRight(Number(button.dataset.pairRight))));
    document.getElementById("checkSentence")?.addEventListener("click", checkSentence);
    document.getElementById("nextQuestion")?.addEventListener("click", advanceQuestion);
    document.getElementById("backToGames")?.addEventListener("click", () => setScreen("home"));
    document.getElementById("changeCourse")?.addEventListener("click", () => setScreen("choose"));
    document.getElementById("premiumLink")?.addEventListener("click", () => { state.lastScreen = state.screen; setScreen("premium"); });
    document.getElementById("resetProgress")?.addEventListener("click", showResetConfirmation);
    document.getElementById("finishHome")?.addEventListener("click", finishLesson);
    document.querySelectorAll("[data-plan]").forEach(button => button.addEventListener("click", () => { state.plan = button.dataset.plan; render(); }));
    document.getElementById("subscribe")?.addEventListener("click", activatePremium);
    document.getElementById("restore")?.addEventListener("click", () => showToast(state.premium ? t("activePlus") : t("demoPay")));
  }
  function beginCourse(course) {
    if (!COURSE_CODES.has(course)) return;
    state.course = course;
    state.level = 0;
    state.lessonIndex = 0;
    state.lessonScore = 0;
    state.questionList = [];
    setScreen("home");
  }
  function beginLesson(scope) {
    state.gameScope = scope === "all" ? "all" : "course";
    state.lessonIndex = 0;
    state.lessonScore = 0;
    state.selectedTokens = [];
    state.matchedPairs = [];
    state.activePair = -1;
    state.gameMessage = "";
    state.questionList = prepareQuestions();
    state.quizAnswered = false;
    state.gameCorrect = false;
    setScreen("lesson");
  }
  function answerQuestion(index) {
    if (state.quizAnswered) return;
    const question = state.questionList[state.lessonIndex];
    if (!question || question.type !== "translation" || !isIntegerInRange(index, 0, question.options.length - 1)) return;
    state.selectedIndex = index;
    state.quizAnswered = true;
    const correct = index === question.answer;
    state.gameCorrect = correct;
    state.gameMessage = correct ? t("correct") : t("wrong");
    if (correct) state.lessonScore++;
    render();
  }
  function selectToken(tokenIndex) {
    if (state.quizAnswered || state.selectedTokens.includes(tokenIndex)) return;
    state.selectedTokens.push(tokenIndex);
    render();
  }
  function removeToken(tokenIndex) {
    if (state.quizAnswered) return;
    const selectedIndex = state.selectedTokens.indexOf(tokenIndex);
    if (selectedIndex >= 0) state.selectedTokens.splice(selectedIndex, 1);
    render();
  }
  function checkSentence() {
    if (state.quizAnswered) return;
    const question = state.questionList[state.lessonIndex];
    if (!question || question.type !== "sentence" || state.selectedTokens.length !== question.answerWords.length) return;
    const answer = state.selectedTokens.map(index => question.tokens[index]);
    const correct = answer.every((word, index) => word === question.answerWords[index]);
    state.quizAnswered = true;
    state.gameCorrect = correct;
    state.gameMessage = correct ? t("correct") : t("wrong");
    if (correct) state.lessonScore++;
    render();
  }
  function selectPairLeft(pairIndex) {
    if (state.quizAnswered || state.matchedPairs.includes(pairIndex)) return;
    state.activePair = pairIndex;
    state.gameMessage = "";
    render();
  }
  function selectPairRight(pairIndex) {
    if (state.quizAnswered || state.activePair < 0 || state.matchedPairs.includes(pairIndex)) return;
    if (state.activePair === pairIndex) {
      state.matchedPairs.push(pairIndex);
      state.gameMessage = t("correct");
      if (state.matchedPairs.length === 4) {
        state.quizAnswered = true;
        state.gameCorrect = true;
        state.lessonScore++;
      }
    } else {
      state.gameMessage = t("wrong");
    }
    state.activePair = -1;
    render();
  }
  function advanceQuestion() {
    if (state.lessonIndex < 9) state.lessonIndex++;
    else {
      state.lessons++;
      state.words += state.lessonScore;
      state.level = Math.min(5, Math.max(0, state.level + (state.lessonScore >= 8 ? 1 : state.lessonScore <= 3 ? -1 : 0)));
      setScreen("lessonDone");
      return;
    }
    state.quizAnswered = false;
    state.gameCorrect = false;
    state.selectedIndex = -1;
    state.selectedTokens = [];
    state.matchedPairs = [];
    state.activePair = -1;
    state.gameMessage = "";
    render();
  }
  function finishLesson() {
    const showAd = !state.premium && state.lessons > 0 && state.lessons % 3 === 0;
    setScreen("home");
    if (showAd) showInterstitial();
  }
  function showInterstitial() {
    modalRoot.innerHTML = `<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal"><button class="modal-close" id="modalClose" aria-label="${t("close")}">×</button><div class="result-icon">🌿</div><p class="eyebrow">Plus</p><h2 id="modalTitle">${t("occasionalTitle")}</h2><p>${t("occasionalText")}</p><button class="button" id="modalPremium">${t("seePlans")}</button><button class="text-button" id="modalLater">${t("later")}</button></div></div>`;
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalLater").addEventListener("click", closeModal);
    document.getElementById("modalPremium").addEventListener("click", () => { closeModal(); state.lastScreen = "home"; setScreen("premium"); });
    modalRoot.querySelector(".modal-backdrop").addEventListener("click", event => { if (event.target.classList.contains("modal-backdrop")) closeModal(); });
  }
  function closeModal() { modalRoot.innerHTML = ""; }
  function showResetConfirmation() {
    modalRoot.innerHTML = `<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resetTitle"><div class="modal"><button class="modal-close" id="modalClose" aria-label="${t("close")}">×</button><h2 id="resetTitle">${t("resetTitle")}</h2><p>${t("resetInfo")}</p><button class="button" id="confirmReset">${t("resetConfirm")}</button><button class="text-button" id="cancelReset">${t("later")}</button></div></div>`;
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("cancelReset").addEventListener("click", closeModal);
    document.getElementById("confirmReset").addEventListener("click", resetEverything);
    modalRoot.querySelector(".modal-backdrop").addEventListener("click", event => { if (event.target.classList.contains("modal-backdrop")) closeModal(); });
  }
  function resetEverything() {
    state = { ...defaultState };
    try { localStorage.removeItem("slovo-state"); }
    catch (error) { console.warn("Could not clear saved progress.", error); }
    closeModal();
    render();
  }
  function activatePremium() {
    if (state.premium) { setScreen(state.lastScreen || "home"); return; }
    state.premium = true;
    save();
    closeModal();
    setScreen("home");
    showToast(t("subscribed"));
  }
  let toastTimeout;
  function showToast(message) {
    document.querySelector(".toast")?.remove();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.remove(), 3000);
  }
  backButton.addEventListener("click", () => {
    if (state.screen === "premium") setScreen(state.lastScreen || "home");
    else if (state.screen === "scope") setScreen("home");
    else setScreen("home");
  });
  forwardButton.addEventListener("click", () => setScreen("home"));
  languageSwitch.querySelectorAll("button[data-ui-lang]").forEach(button => {
    button.addEventListener("click", () => {
      if (state.ui === button.dataset.uiLang) return;
      state.ui = button.dataset.uiLang;
      render();
      showToast(t("uiLanguage"));
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modalRoot.firstElementChild) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
    if (state.screen !== "lesson") return;

    if (state.quizAnswered && (event.key === "Enter" || event.code === "Space")) {
      event.preventDefault();
      advanceQuestion();
      return;
    }
    if (state.quizAnswered) return;

    const question = state.questionList[state.lessonIndex];
    if (!question || question.type !== "translation") return;
    const answerIndex = /^[1-4]$/.test(event.key)
      ? Number(event.key) - 1
      : /^[a-d]$/i.test(event.key)
        ? event.key.toLowerCase().charCodeAt(0) - 97
        : -1;
    if (answerIndex >= 0 && answerIndex < question.options.length) {
      event.preventDefault();
      answerQuestion(answerIndex);
    }
  });
  courseChip.addEventListener("click", () => {
    state.lastScreen = state.screen;
    showCourseModal();
  });
  function showCourseModal() {
    modalRoot.innerHTML = `<div class="modal-backdrop" role="dialog" aria-modal="true"><div class="modal"><button class="modal-close" id="modalClose" aria-label="${t("close")}">×</button><div class="result-icon">📚</div><h2>${t("chooseCourse")}</h2><button class="button full" id="switchEnglish" style="margin-bottom:10px">🇬🇧 ${t("english")}</button><button class="button secondary full" id="switchUkrainian" style="margin-bottom:10px">🇺🇦 ${t("ukrainian")}</button><button class="button full" id="switchGerman">🇩🇪 ${t("german")}</button></div></div>`;
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("switchEnglish").addEventListener("click", () => switchCourse("en"));
    document.getElementById("switchUkrainian").addEventListener("click", () => switchCourse("uk"));
    document.getElementById("switchGerman").addEventListener("click", () => switchCourse("de"));
    modalRoot.querySelector(".modal-backdrop").addEventListener("click", event => { if (event.target.classList.contains("modal-backdrop")) closeModal(); });
  }
  function switchCourse(course) {
    closeModal();
    if (state.course !== course) {
      state.course = course;
      state.level = 0;
      state.lessonIndex = 0;
      state.lessonScore = 0;
      state.questionList = [];
      state.quizAnswered = false;
      setScreen("home");
    }
  }
  document.getElementById("adAction").addEventListener("click", () => { state.lastScreen = state.screen; setScreen("premium"); });
  document.getElementById("brandButton").addEventListener("click", event => {
    event.preventDefault();
    if (state.course) setScreen("home");
    else setScreen("choose");
  });
  render();
})();